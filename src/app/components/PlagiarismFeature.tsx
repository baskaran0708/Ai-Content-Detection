import Link from 'next/link';

export default function PlagiarismFeature() {
  return (
    <section className="py-16">
      <div className="container mx-auto px-4 md:px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div className="relative order-2 lg:order-1">
            <div className="bg-white dark:bg-gray-800 p-6 rounded-xl shadow-lg border border-gray-100 dark:border-gray-700">
              <h3 className="text-xl font-semibold mb-4">Plagiarism Report</h3>
              
              <div className="mb-6">
                <div className="flex items-center justify-between mb-2">
                  <div className="text-sm font-medium">Overall Similarity</div>
                  <div className="text-sm font-semibold text-red-600 dark:text-red-400">37% Match</div>
                </div>
                <div className="w-full h-3 bg-gray-200 dark:bg-gray-700 rounded-full">
                  <div className="h-3 bg-red-600 rounded-full" style={{ width: '37%' }}></div>
                </div>
              </div>
              
              <div className="mb-6">
                <div className="text-sm text-gray-500 dark:text-gray-400 mb-2">Sample paragraph with matches:</div>
                <div className="text-sm text-gray-700 dark:text-gray-300 p-3 bg-gray-50 dark:bg-gray-900 rounded border border-gray-200 dark:border-gray-700">
                  The study found that <span className="bg-red-200 dark:bg-red-900/30 text-red-800 dark:text-red-400">climate change has accelerated dramatically in the last decade, with global temperatures rising at an unprecedented rate</span>. This has led to significant changes in weather patterns worldwide.
                </div>
              </div>
              
              <div className="mb-4 text-sm">
                <div className="font-medium mb-2">Matched Sources:</div>
                <ul className="space-y-2">
                  <li className="flex items-start">
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 text-gray-400 mr-2 flex-shrink-0 mt-0.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13.828 10.172a4 4 0 00-5.656 0l-4 4a4 4 0 105.656 5.656l1.102-1.101m-.758-4.899a4 4 0 005.656 0l4-4a4 4 0 00-5.656-5.656l-1.1 1.1" />
                    </svg>
                    <span className="text-blue-600 dark:text-blue-400">
                      International Journal of Climate Research (87% match)
                    </span>
                  </li>
                  <li className="flex items-start">
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 text-gray-400 mr-2 flex-shrink-0 mt-0.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13.828 10.172a4 4 0 00-5.656 0l-4 4a4 4 0 105.656 5.656l1.102-1.101m-.758-4.899a4 4 0 005.656 0l4-4a4 4 0 00-5.656-5.656l-1.1 1.1" />
                    </svg>
                    <span className="text-blue-600 dark:text-blue-400">
                      Environmental Science Database (64% match)
                    </span>
                  </li>
                </ul>
              </div>
              
              <div className="flex justify-between text-xs text-gray-500 dark:text-gray-400 border-t border-gray-100 dark:border-gray-700 pt-3">
                <span>3 matched sources</span>
                <span>8 potential instances of plagiarism</span>
              </div>
            </div>
          </div>
          
          <div className="order-1 lg:order-2">
            <span className="inline-block mb-4 px-3 py-1 bg-indigo-100 dark:bg-indigo-900/40 text-indigo-600 dark:text-indigo-400 rounded-full text-sm font-medium">
              Academic Integrity
            </span>
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Advanced Plagiarism Detection
            </h2>
            <p className="text-lg text-gray-600 dark:text-gray-300 mb-6">
              Our powerful plagiarism checker compares your text against billions of web pages, academic papers, and published works to ensure content originality.
            </p>
            <ul className="space-y-3 mb-8">
              {[
                'Compare against academic journals and publications',
                'Highlight exact matches with source attribution',
                'Get detailed paragraph-level analysis',
                'Automatically generate properly formatted citations'
              ].map((item, index) => (
                <li key={index} className="flex items-start">
                  <svg className="h-5 w-5 text-green-500 mr-2 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
            <Link 
              href="/plagiarism-detection" 
              className="inline-block bg-indigo-600 hover:bg-indigo-700 text-white px-6 py-3 rounded-md text-base font-medium transition-colors"
            >
              Check for Plagiarism
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
} 