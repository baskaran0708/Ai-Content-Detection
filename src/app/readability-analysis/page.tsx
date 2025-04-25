"use client";

import { FormEvent, useState, useEffect } from 'react';
import Header from '../components/Header';
import Footer from '../components/Footer';

export default function ReadabilityAnalysisPage() {
  const [text, setText] = useState<string>('');
  const [title, setTitle] = useState<string>('');
  const [isAnalyzing, setIsAnalyzing] = useState<boolean>(false);
  const [results, setResults] = useState<any>(null);
  const [error, setError] = useState<string | null>(null);
  const [characterCount, setCharacterCount] = useState<number>(0);

  const minChars = 100;

  // Handle text input changes
  const handleTextChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    const newText = e.target.value;
    setText(newText);
    setCharacterCount(newText.length);
  };

  // Handle title input changes
  const handleTitleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setTitle(e.target.value);
  };

  // Submit text for readability analysis
  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();

    if (text.length < minChars) {
      setError(`Please enter at least ${minChars} characters.`);
      return;
    }

    setIsAnalyzing(true);
    setError(null);

    try {
      const response = await fetch('/api/readability-analysis', {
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

      setResults(data);
    } catch (err) {
      setError((err as Error).message);
    } finally {
      setIsAnalyzing(false);
    }
  };

  // Format readability scores into human-readable text
  const getReadabilityGrade = (score: number): string => {
    if (score < 30) return 'Very Difficult';
    if (score < 50) return 'Difficult';
    if (score < 60) return 'Fairly Difficult';
    if (score < 70) return 'Standard';
    if (score < 80) return 'Fairly Easy';
    if (score < 90) return 'Easy';
    return 'Very Easy';
  };

  // Get color based on readability score
  const getScoreColor = (score: number): string => {
    if (score < 50) return 'text-red-600';
    if (score < 70) return 'text-amber-600';
    return 'text-emerald-600';
  };

  return (
    <div className="min-h-screen flex flex-col bg-white">
      <Header />
      
      <main className="flex-grow container mx-auto px-4 py-20">
        <section className="max-w-4xl mx-auto mt-12">
          <div className="text-center mb-8">
            <h1 className="text-3xl md:text-4xl font-bold mb-4 text-gray-900">Readability Analysis</h1>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Analyze your text to ensure it matches the right reading level for your audience. Get detailed metrics on readability, complexity, and suggestions for improvement.
            </p>
          </div>
          
          <form onSubmit={handleSubmit} className="bg-white p-6 rounded-lg shadow-sm border border-gray-100 mb-8">
            <div className="mb-4">
              <label htmlFor="title" className="block text-sm font-medium text-gray-700 mb-1">
                Title (Optional)
              </label>
              <input
                type="text"
                id="title"
                placeholder="Enter document title"
                value={title}
                onChange={handleTitleChange}
                className="w-full p-3 border rounded-md bg-white border-gray-200 focus:ring-2 focus:ring-primary focus:border-transparent"
              />
            </div>
            
            <div className="mb-4">
              <label htmlFor="content" className="block text-sm font-medium text-gray-700 mb-1">
                Text Content <span className="text-red-500">*</span>
              </label>
              <textarea
                id="content"
                rows={10}
                placeholder="Paste or type your text here (minimum 100 characters)"
                value={text}
                onChange={handleTextChange}
                className="w-full p-3 border rounded-md bg-white border-gray-200 focus:ring-2 focus:ring-primary focus:border-transparent"
              ></textarea>
              <div className="mt-2 flex justify-between text-sm">
                <span className={characterCount < minChars ? "text-red-500" : "text-gray-500"}>
                  {characterCount} / {minChars} characters minimum
                </span>
                <span className="text-gray-500">
                  {Math.ceil(characterCount / 5)} words (approx.)
                </span>
              </div>
            </div>
            
            {error && (
              <div className="mb-4 p-3 bg-red-50 text-red-700 rounded-md">
                {error}
              </div>
            )}
            
            <button 
              type="submit" 
              disabled={isAnalyzing || text.length < minChars}
              className={`w-full py-3 px-4 rounded-md text-white font-medium transition
                ${isAnalyzing || text.length < minChars
                  ? 'bg-gray-300 cursor-not-allowed'
                  : 'bg-primary hover:bg-primary-hover'}`}
            >
              {isAnalyzing ? 'Analyzing...' : 'Analyze Readability'}
            </button>
          </form>
          
          {results && (
            <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-100">
              <h2 className="text-2xl font-bold mb-6 text-gray-900">Analysis Results</h2>
              
              <div className="mb-8">
                <div className="flex justify-between items-center mb-2">
                  <h3 className="text-lg font-semibold text-gray-900">Overall Readability Score</h3>
                  <span className={`text-xl font-bold ${getScoreColor(results.textgears.readability.score)}`}>
                    {results.textgears.readability.score}
                  </span>
                </div>
                <div className="w-full h-3 bg-gray-100 rounded-full mb-2">
                  <div 
                    className={`h-3 rounded-full ${
                      results.textgears.readability.score < 50 ? 'bg-red-500' :
                      results.textgears.readability.score < 70 ? 'bg-amber-500' : 'bg-emerald-500'
                    }`} 
                    style={{ width: `${results.textgears.readability.score}%` }}
                  ></div>
                </div>
                <p className="text-sm text-gray-600">
                  Readability level: <span className="font-medium">{getReadabilityGrade(results.textgears.readability.score)}</span>
                </p>
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
                <div className="bg-gray-50 p-4 rounded-md">
                  <h4 className="font-semibold mb-4 text-gray-800">Reading Metrics</h4>
                  <ul className="space-y-3">
                    {Object.entries(results.textgears.metrics).map(([key, value]: [string, any]) => (
                      <li key={key} className="flex justify-between">
                        <span className="text-gray-600">
                          {key.charAt(0).toUpperCase() + key.slice(1).replace(/([A-Z])/g, ' $1')}
                        </span>
                        <span className="font-medium text-gray-800">{value}</span>
                      </li>
                    ))}
                  </ul>
                </div>
                
                <div className="bg-gray-50 p-4 rounded-md">
                  <h4 className="font-semibold mb-4 text-gray-800">Content Analysis</h4>
                  <ul className="space-y-3">
                    {[
                      { label: 'Reading Time', value: `${results.textgears.reading_time} minutes` },
                      { label: 'Grade Level', value: results.textgears.grade_level },
                      { label: 'Complexity', value: results.textgears.complexity },
                      { label: 'Vocabulary Diversity', value: results.textgears.vocabulary_diversity }
                    ].map((item, index) => (
                      <li key={index} className="flex justify-between">
                        <span className="text-gray-600">{item.label}</span>
                        <span className="font-medium text-gray-800">{item.value}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
              
              {results.textgears.suggestions && results.textgears.suggestions.length > 0 && (
                <div className="bg-blue-50 p-4 rounded-md mb-6">
                  <h4 className="font-semibold mb-3 text-gray-800">Improvement Suggestions</h4>
                  <ul className="space-y-2">
                    {results.textgears.suggestions.map((suggestion: string, index: number) => (
                      <li key={index} className="flex items-start">
                        <svg className="h-5 w-5 text-primary mr-2 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                        </svg>
                        <span className="text-gray-700">{suggestion}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
              
              <div className="text-sm text-gray-400 italic">
                Analysis performed using advanced readability algorithms including Flesch-Kincaid, Coleman-Liau, and SMOG indices.
              </div>
            </div>
          )}
        </section>
      </main>
      
      <Footer />
    </div>
  );
} 