'use client';

import { useState } from 'react';
import Header from '../components/Header';
import Footer from '../components/Footer';

export default function PlagiarismDetectionPage() {
  const [text, setText] = useState('');
  const [title, setTitle] = useState('');
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [result, setResult] = useState<any>(null);
  const [error, setError] = useState<string | null>(null);
  const [characterCount, setCharacterCount] = useState(0);

  const handleTextChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    const newText = e.target.value;
    setText(newText);
    setCharacterCount(newText.length);
  };

  const handleTitleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setTitle(e.target.value);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!text.trim()) {
      setError('Please enter some text to analyze');
      return;
    }

    setIsAnalyzing(true);
    setError(null);
    setResult(null);

    try {
      const response = await fetch('/api/plagiarism-detection', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ text, title }),
      });

      const data = await response.json();
      
      if (!response.ok) {
        throw new Error(data.error || 'Failed to analyze text');
      }

      setResult(data);
    } catch (err: any) {
      setError(err.message || 'An error occurred while analyzing the text');
    } finally {
      setIsAnalyzing(false);
    }
  };

  // Helper function to highlight plagiarized text
  const highlightPlagiarizedText = (text: string, plagiarizedTexts: string[]) => {
    if (!plagiarizedTexts || plagiarizedTexts.length === 0) {
      return text;
    }

    // Create a div element to hold the HTML content
    const div = document.createElement('div');
    
    // Regular text node
    let currentText = text;
    
    // For each plagiarized text segment, split and highlight
    plagiarizedTexts.forEach((plagText) => {
      // Find the index of the plagiarized text in the current text
      const index = currentText.indexOf(plagText);
      
      // If not found, skip
      if (index === -1) return;
      
      // Add the text before the match
      div.appendChild(document.createTextNode(currentText.substring(0, index)));
      
      // Create a span for the highlighted text
      const span = document.createElement('span');
      span.className = 'bg-red-200 dark:bg-red-900/30 text-red-800 dark:text-red-400';
      span.textContent = plagText;
      div.appendChild(span);
      
      // Update the current text to what remains
      currentText = currentText.substring(index + plagText.length);
    });
    
    // Add any remaining text
    if (currentText) {
      div.appendChild(document.createTextNode(currentText));
    }
    
    return div.innerHTML;
  };

  // Helper function to get all plagiarized text segments for a paragraph
  const getPlagiarizedSegments = (paragraph: string, items: any[]) => {
    const segments: string[] = [];
    
    items.forEach(item => {
      if (item.candidates && item.candidates.length > 0) {
        item.candidates.forEach((candidate: any) => {
          if (candidate.plagiarized_text && paragraph.includes(candidate.plagiarized_text)) {
            segments.push(candidate.plagiarized_text);
          }
        });
      }
    });
    
    return segments;
  };

  // Helper function to calculate overall plagiarism rate
  const calculatePlagiarismRate = (items: any[]) => {
    if (!items || items.length === 0) return 0;
    
    const plagiarizedItems = items.filter(item => item.candidates && item.candidates.length > 0);
    return (plagiarizedItems.length / items.length) * 100;
  };

  // Get all unique sources from the results
  const getUniqueSources = (items: any[]) => {
    if (!items) return [];
    
    const sources = new Set<string>();
    
    items.forEach(item => {
      if (item.candidates && item.candidates.length > 0) {
        item.candidates.forEach((candidate: any) => {
          if (candidate.url) {
            sources.add(candidate.url);
          }
        });
      }
    });
    
    return Array.from(sources);
  };

  return (
    <div className="min-h-screen flex flex-col font-[family-name:var(--font-geist-sans)]">
      <Header />
      <main className="flex-grow pt-24 pb-16">
        <div className="container mx-auto px-4 md:px-6">
          <div className="max-w-4xl mx-auto">
            <div className="text-center mb-10">
              <h1 className="text-3xl md:text-4xl font-bold mb-4">
                Plagiarism Detection
              </h1>
              <p className="text-lg text-gray-600 dark:text-gray-300">
                Check your text against billions of web pages, academic papers, and published content to detect potential plagiarism.
              </p>
            </div>

            <form onSubmit={handleSubmit} className="mb-8">
              <div className="mb-4">
                <label htmlFor="title-input" className="block text-sm font-medium mb-2">
                  Document Title (Optional)
                </label>
                <input
                  id="title-input"
                  type="text"
                  value={title}
                  onChange={handleTitleChange}
                  className="w-full p-3 border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  placeholder="Enter a title for your document..."
                />
              </div>
              
              <div className="mb-4">
                <label htmlFor="text-input" className="block text-sm font-medium mb-2">
                  Paste your text below
                </label>
                <textarea
                  id="text-input"
                  value={text}
                  onChange={handleTextChange}
                  className="w-full h-64 p-4 border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent resize-none"
                  placeholder="Paste or type the text you want to check for plagiarism..."
                />
                <div className="mt-2 flex justify-between text-sm text-gray-500">
                  <span>{characterCount} characters</span>
                  <span>Min. 100 characters recommended for accurate results</span>
                </div>
              </div>

              <button
                type="submit"
                disabled={isAnalyzing || text.length < 30}
                className={`w-full py-3 rounded-md text-white font-medium transition-colors ${
                  isAnalyzing || text.length < 30
                    ? 'bg-blue-400 cursor-not-allowed'
                    : 'bg-blue-600 hover:bg-blue-700'
                }`}
              >
                {isAnalyzing ? 'Analyzing...' : 'Check for Plagiarism'}
              </button>
            </form>

            {error && (
              <div className="p-4 mb-6 bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 rounded-md text-red-600 dark:text-red-400">
                {error}
              </div>
            )}

            {result && result.winstonai && (
              <div className="bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-xl p-6 shadow-sm">
                <h2 className="text-xl font-semibold mb-4">Plagiarism Analysis Results</h2>
                
                <div className="mb-6">
                  <div className="flex items-center justify-between mb-4">
                    <h3 className="font-medium">Overall Plagiarism Score</h3>
                    <div className="flex items-center">
                      <div className="text-2xl font-bold mr-2">
                        {result.winstonai.plagia_score}%
                      </div>
                      <div 
                        className={`px-3 py-1 rounded-full text-sm font-medium ${
                          result.winstonai.plagia_score > 30 
                            ? 'bg-red-100 text-red-800 dark:bg-red-900/30 dark:text-red-400'
                            : result.winstonai.plagia_score > 10
                              ? 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900/30 dark:text-yellow-400'
                              : 'bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-400'
                        }`}
                      >
                        {result.winstonai.plagia_score > 30 
                          ? 'High Plagiarism' 
                          : result.winstonai.plagia_score > 10
                            ? 'Moderate Plagiarism'
                            : 'Low Plagiarism'}
                      </div>
                    </div>
                  </div>

                  <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-4 mb-6">
                    <div 
                      className={`h-4 rounded-full ${
                        result.winstonai.plagia_score > 30 
                          ? 'bg-red-600' 
                          : result.winstonai.plagia_score > 10
                            ? 'bg-yellow-500'
                            : 'bg-green-500'
                      }`}
                      style={{ width: `${result.winstonai.plagia_score}%` }}
                    />
                  </div>

                  {/* Sources */}
                  {getUniqueSources(result.winstonai.items).length > 0 && (
                    <div className="mb-6">
                      <h4 className="font-medium mb-2">Potential Sources</h4>
                      <ul className="space-y-2 text-sm">
                        {getUniqueSources(result.winstonai.items).map((source, index) => (
                          <li key={index} className="flex items-start">
                            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-gray-400 mr-2 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13.828 10.172a4 4 0 00-5.656 0l-4 4a4 4 0 105.656 5.656l1.102-1.101m-.758-4.899a4 4 0 005.656 0l4-4a4 4 0 00-5.656-5.656l-1.1 1.1" />
                            </svg>
                            <a href={source} target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline break-all">
                              {source}
                            </a>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}

                  {/* Matched Content */}
                  <div className="mt-6">
                    <h4 className="font-medium mb-2">Paragraph Analysis</h4>
                    
                    <div className="space-y-4">
                      {text.split(/\n\n+/).filter(p => p.trim().length > 0).map((paragraph, index) => {
                        const plagiarizedSegments = getPlagiarizedSegments(paragraph, result.winstonai.items);
                        const hasPlagiarism = plagiarizedSegments.length > 0;
                        
                        return (
                          <div key={index} className={`border rounded-md p-4 ${
                            hasPlagiarism 
                              ? 'border-red-200 dark:border-red-800' 
                              : 'border-gray-200 dark:border-gray-700'
                          }`}>
                            <div className="flex justify-between items-center mb-2">
                              <div className="text-sm font-medium">Paragraph {index + 1}</div>
                              <div 
                                className={`px-2 py-1 rounded-full text-xs font-medium ${
                                  hasPlagiarism
                                    ? 'bg-red-100 text-red-800 dark:bg-red-900/30 dark:text-red-400'
                                    : 'bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-400'
                                }`}
                              >
                                {hasPlagiarism ? 'Potential Plagiarism' : 'Original Content'}
                              </div>
                            </div>
                            
                            {/* Paragraph text with highlighted plagiarized sections */}
                            <div 
                              className="text-gray-700 dark:text-gray-300 text-sm"
                              dangerouslySetInnerHTML={{ 
                                __html: highlightPlagiarizedText(paragraph, plagiarizedSegments)
                              }}
                            />
                            
                            {/* Sources for this paragraph */}
                            {hasPlagiarism && (
                              <div className="mt-3 border-t border-gray-100 dark:border-gray-700 pt-3">
                                <div className="text-xs font-medium text-gray-500 dark:text-gray-400 mb-2">Sources:</div>
                                <ul className="space-y-2 text-xs">
                                  {result.winstonai.items.map((item: any, itemIndex: number) => {
                                    if (!item.candidates || item.candidates.length === 0) return null;
                                    
                                    return item.candidates.map((candidate: any, candidateIndex: number) => {
                                      if (!paragraph.includes(candidate.plagiarized_text)) return null;
                                      
                                      return (
                                        <li key={`${itemIndex}-${candidateIndex}`} className="flex items-start">
                                          <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 text-gray-400 mr-1 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13.828 10.172a4 4 0 00-5.656 0l-4 4a4 4 0 105.656 5.656l1.102-1.101m-.758-4.899a4 4 0 005.656 0l4-4a4 4 0 00-5.656-5.656l-1.1 1.1" />
                                          </svg>
                                          <a href={candidate.url} target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline break-all">
                                            {item.text} ({Math.round(candidate.plagia_score * 100)}% match)
                                          </a>
                                        </li>
                                      );
                                    }).filter(Boolean);
                                  }).filter(Boolean)}
                                </ul>
                              </div>
                            )}
                          </div>
                        );
                      })}
                    </div>
                  </div>
                </div>

                <div className="mt-8 p-4 bg-blue-50 dark:bg-blue-900/20 border border-blue-100 dark:border-blue-800 rounded-md">
                  <h4 className="font-medium mb-2">About This Analysis</h4>
                  <p className="text-sm text-gray-600 dark:text-gray-300">
                    This analysis checks your content against a vast database of published material, websites, and academic papers. Highlighted text indicates potential matches with existing content. Note that not all matches necessarily indicate plagiarism - common phrases, quotations, and coincidental matches may be flagged.
                  </p>
                </div>
              </div>
            )}

            {!result && !error && !isAnalyzing && (
              <div className="bg-gray-50 dark:bg-gray-800/50 border border-gray-200 dark:border-gray-700 rounded-xl p-6">
                <h3 className="text-lg font-medium mb-4">How it works</h3>
                <div className="space-y-4">
                  <div className="flex items-start">
                    <div className="bg-blue-100 dark:bg-blue-900/40 rounded-full p-2 mr-4">
                      <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-blue-600 dark:text-blue-400" viewBox="0 0 20 20" fill="currentColor">
                        <path d="M9 4.804A7.968 7.968 0 005.5 4c-1.255 0-2.443.29-3.5.804v10A7.969 7.969 0 015.5 14c1.669 0 3.218.51 4.5 1.385A7.962 7.962 0 0114.5 14c1.255 0 2.443.29 3.5.804v-10A7.968 7.968 0 0014.5 4c-1.255 0-2.443.29-3.5.804V12a1 1 0 11-2 0V4.804z" />
                      </svg>
                    </div>
                    <div>
                      <h4 className="font-medium">Extensive Database</h4>
                      <p className="text-sm text-gray-600 dark:text-gray-300">
                        Your text is compared against billions of web pages, academic papers, books, and journals to identify matching content.
                      </p>
                    </div>
                  </div>
                  
                  <div className="flex items-start">
                    <div className="bg-blue-100 dark:bg-blue-900/40 rounded-full p-2 mr-4">
                      <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-blue-600 dark:text-blue-400" viewBox="0 0 20 20" fill="currentColor">
                        <path fillRule="evenodd" d="M3 4a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zm0 4a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zm0 4a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zm0 4a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1z" clipRule="evenodd" />
                      </svg>
                    </div>
                    <div>
                      <h4 className="font-medium">Paragraph-Level Analysis</h4>
                      <p className="text-sm text-gray-600 dark:text-gray-300">
                        Each paragraph is analyzed separately, allowing you to identify specific sections that may need revision or citation.
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start">
                    <div className="bg-blue-100 dark:bg-blue-900/40 rounded-full p-2 mr-4">
                      <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-blue-600 dark:text-blue-400" viewBox="0 0 20 20" fill="currentColor">
                        <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1H9z" clipRule="evenodd" />
                      </svg>
                    </div>
                    <div>
                      <h4 className="font-medium">Source Attribution</h4>
                      <p className="text-sm text-gray-600 dark:text-gray-300">
                        For any detected matches, we provide links to the original sources so you can review and properly cite them if needed.
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
} 