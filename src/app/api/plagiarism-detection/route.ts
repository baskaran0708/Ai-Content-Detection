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
    const edenApiKey = process.env.EDEN_AI_API_KEY || 'your_eden_ai_api_key_here';
    
    if (!edenApiKey || edenApiKey === 'your_eden_ai_api_key_here') {
      console.warn('API key not properly configured, using mock data for demo purposes');
      
      // Return mock data for demonstration purposes
      return NextResponse.json(getMockPlagiarismResponse(text, title));
    }

    const options = {
      method: 'POST',
      url: 'https://api.edenai.run/v2/text/plagia_detection',
      headers: {
        authorization: `Bearer ${edenApiKey}`,
      },
      data: {
        providers: 'originalityai',
        text: text,
        title: title || undefined,
      },
    };

    const response = await axios.request(options);
    
    return NextResponse.json(response.data);
  } catch (error: any) {
    console.error('Plagiarism detection error:', error);
    
    if (error.response) {
      return NextResponse.json(
        { error: error.response.data || 'Error from plagiarism detection service' },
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
function getMockPlagiarismResponse(text: string, title?: string) {
  // Generate paragraphs
  const paragraphs = text.split(/\n\n+/).filter(p => p.trim().length > 0);
  
  // Create mock sources
  const mockSources = [
    {
      name: "Academic Journal of Research",
      url: "https://www.academicjournalofresearch.org/article12345",
    },
    {
      name: "Research Database",
      url: "https://www.researchdatabase.com/studies/text-analysis",
    },
    {
      name: "University Publication",
      url: "https://www.university.edu/publications/literature-review",
    },
    {
      name: "Online Encyclopedia",
      url: "https://www.encyclopedia.org/articles/information-technology",
    },
    {
      name: "Scientific Blog",
      url: "https://www.scientificblog.com/research-findings",
    },
  ];
  
  // Create items with candidates (potential plagiarism matches)
  const items = paragraphs.map((paragraph, index) => {
    // Determine if we'll mark this paragraph as plagiarized (for demo purposes)
    const isPlagiarized = Math.random() > 0.4; // 60% chance of being "plagiarized"
    
    if (!isPlagiarized) {
      return {
        text: `Paragraph ${index + 1}`,
        candidates: [] // No plagiarism detected
      };
    }
    
    // Select a random source for this "plagiarized" paragraph
    const sourceIndex = Math.floor(Math.random() * mockSources.length);
    const source = mockSources[sourceIndex];
    
    // Create 1-3 candidates for this paragraph
    const numCandidates = Math.floor(Math.random() * 3) + 1;
    const candidates = Array(numCandidates).fill(null).map(() => {
      // Extract a portion of the paragraph as the "plagiarized text"
      const words = paragraph.split(' ');
      const startIndex = Math.floor(Math.random() * (words.length / 2));
      const length = Math.floor(Math.random() * (words.length - startIndex - 5)) + 5;
      const plagiarizedText = words.slice(startIndex, startIndex + length).join(' ');
      
      return {
        url: source.url,
        plagia_score: Math.random() * 0.5 + 0.5, // Score between 0.5 and 1.0
        prediction: "plagiarized",
        plagiarized_text: plagiarizedText
      };
    });
    
    return {
      text: source.name,
      candidates
    };
  });
  
  // Calculate overall plagiarism score (percentage of "plagiarized" paragraphs)
  const plagiarizedCount = items.filter(item => item.candidates.length > 0).length;
  const plagiaScore = Math.round((plagiarizedCount / Math.max(1, items.length)) * 100);
  
  return {
    winstonai: {
      plagia_score: plagiaScore,
      items,
      cost: 0
    }
  };
} 