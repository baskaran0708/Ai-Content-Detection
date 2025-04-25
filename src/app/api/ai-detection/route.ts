import { NextRequest, NextResponse } from 'next/server';
import axios from 'axios';

export async function POST(req: NextRequest) {
  try {
    const { text } = await req.json();

    if (!text || text.trim() === '') {
      return NextResponse.json(
        { error: 'Text is required' },
        { status: 400 }
      );
    }

    // In a real environment, this would be set in .env.local
    // For demo purposes, we're using a placeholder that should be replaced with a real API key
    const edenApiKey = process.env.EDEN_AI_API_KEY || 'your_eden_ai_api_key_here';
    
    if (!edenApiKey || edenApiKey === 'your_eden_ai_api_key_here') {
      console.warn('API key not properly configured, using mock data for demo purposes');
      
      // Return mock data for demonstration purposes
      return NextResponse.json(getMockAIDetectionResponse(text));
    }

    const options = {
      method: 'POST',
      url: 'https://api.edenai.run/v2/text/ai_detection',
      headers: {
        authorization: `Bearer ${edenApiKey}`,
      },
      data: {
        providers: 'winstonai',
        text: text,
      },
    };

    const response = await axios.request(options);
    
    return NextResponse.json(response.data);
  } catch (error: any) {
    console.error('AI detection error:', error);
    
    if (error.response) {
      return NextResponse.json(
        { error: error.response.data || 'Error from AI detection service' },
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
function getMockAIDetectionResponse(text: string) {
  const paragraphs = text.split(/\n\n+/).filter(p => p.trim().length > 0);
  const aiScoreParagraphs = paragraphs.map(paragraph => {
    // Generate random score between 0.7 and 0.999 for demo purposes
    const score = 0.7 + Math.random() * 0.299;
    return {
      text: paragraph,
      prediction: "ai-generated",
      ai_score: score,
      ai_score_detail: score
    };
  });

  // Calculate average score
  const avgScore = aiScoreParagraphs.reduce((acc, p) => acc + p.ai_score, 0) / Math.max(1, aiScoreParagraphs.length);
  
  return {
    winstonai: {
      ai_score: avgScore,
      items: aiScoreParagraphs,
      cost: 0
    }
  };
} 