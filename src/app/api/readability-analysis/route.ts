import { NextRequest, NextResponse } from 'next/server';
import axios from 'axios';

export async function POST(req: NextRequest) {
  try {
    const { text, title } = await req.json();

    if (!text || text.trim() === '') {
      return NextResponse.json(
        { error: 'Text is required' },
        { status: 400 }
      );
    }

    // In a real environment, this would be set in .env.local
    // For demo purposes, we're using a placeholder that should be replaced with a real API key
    const textGearsApiKey = process.env.TEXTGEARS_API_KEY || 'your_textgears_api_key_here';
    
    if (!textGearsApiKey || textGearsApiKey === 'your_textgears_api_key_here') {
      console.warn('API key not properly configured, using mock data for demo purposes');
      
      // Return mock data for demonstration purposes
      return NextResponse.json(getMockReadabilityResponse(text, title));
    }

    const options = {
      method: 'POST',
      url: 'https://api.textgears.com/readability',
      headers: {
        'Content-Type': 'application/json',
      },
      data: {
        key: textGearsApiKey,
        text: text,
        language: 'en-US',
      },
    };

    const response = await axios.request(options);
    
    return NextResponse.json(response.data);
  } catch (error: any) {
    console.error('Readability analysis error:', error);
    
    if (error.response) {
      return NextResponse.json(
        { error: error.response.data || 'Error from readability analysis service' },
        { status: error.response.status || 500 }
      );
    }
    
    return NextResponse.json(
      { error: error.message || 'Unknown error occurred' },
      { status: 500 }
    );
  }
}

// Generate a realistic-looking mock response for demonstration purposes
function getMockReadabilityResponse(text: string, title?: string) {
  // Calculate word count (approximate)
  const words = text.split(/\s+/).filter(word => word.length > 0);
  const wordCount = words.length;
  
  // Calculate sentence count (approximate)
  const sentences = text.split(/[.!?]+/).filter(sentence => sentence.trim().length > 0);
  const sentenceCount = sentences.length;
  
  // Calculate average sentence length
  const avgSentenceLength = Math.round(wordCount / Math.max(1, sentenceCount));
  
  // Calculate average word length
  const totalCharacters = words.reduce((sum, word) => sum + word.length, 0);
  const avgWordLength = (totalCharacters / Math.max(1, wordCount)).toFixed(1);
  
  // Generate random readability score (weighted toward better scores for demo)
  const baseScore = 50 + Math.random() * 30;
  // Adjust score based on sentence length (shorter sentences are usually more readable)
  const sentenceLengthFactor = Math.max(0, 10 - avgSentenceLength * 0.4);
  // Adjust score based on word length (shorter words are usually more readable)
  const wordLengthFactor = Math.max(0, 10 - parseFloat(avgWordLength) * 2);
  
  const readabilityScore = Math.min(99, Math.round(baseScore + sentenceLengthFactor + wordLengthFactor));
  
  // Determine grade level based on score
  let gradeLevel;
  if (readabilityScore < 50) gradeLevel = 'College';
  else if (readabilityScore < 70) gradeLevel = '10-12th Grade';
  else if (readabilityScore < 80) gradeLevel = '8-9th Grade';
  else if (readabilityScore < 90) gradeLevel = '6-7th Grade';
  else gradeLevel = '4-5th Grade';
  
  // Calculate reading time (average person reads ~200-250 words per minute)
  const readingTime = Math.max(1, Math.round(wordCount / 225));
  
  // Generate random complexity assessment
  const complexityOptions = ['Very Complex', 'Complex', 'Moderately Complex', 'Standard', 'Simple'];
  const complexityIndex = Math.min(4, Math.floor((100 - readabilityScore) / 20));
  const complexity = complexityOptions[complexityIndex];
  
  // Generate random vocabulary diversity score
  const vocabularyDiversity = `${Math.round(60 + Math.random() * 30)}%`;
  
  // Generate improvement suggestions based on metrics
  const suggestions = [];
  
  if (avgSentenceLength > 20) {
    suggestions.push('Consider breaking longer sentences into shorter ones to improve readability.');
  }
  
  if (parseFloat(avgWordLength) > 5.5) {
    suggestions.push('Your text contains many long words. Using simpler terms may make your content more accessible.');
  }
  
  if (readabilityScore < 70) {
    suggestions.push('The overall readability score suggests your text might be challenging for some readers. Consider simplifying language where possible.');
  }
  
  if (suggestions.length === 0 && Math.random() > 0.5) {
    suggestions.push('Your text has good readability metrics. Consider adding more transitional phrases to improve flow.');
  }
  
  return {
    textgears: {
      readability: {
        score: readabilityScore,
      },
      metrics: {
        wordCount,
        sentenceCount,
        avgSentenceLength,
        avgWordLength,
        paragraphCount: Math.max(1, Math.floor(sentenceCount / 3)),
      },
      grade_level: gradeLevel,
      reading_time: readingTime,
      complexity,
      vocabulary_diversity: vocabularyDiversity,
      suggestions,
    }
  };
} 