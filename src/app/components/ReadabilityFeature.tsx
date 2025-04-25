import Link from 'next/link';

export default function ReadabilityFeature() {
  return (
    <section className="py-16 bg-white">
      <div className="container mx-auto px-4 md:px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div className="order-2 lg:order-1">
            <span className="inline-block mb-4 px-3 py-1 bg-gray-100 text-primary rounded-full text-sm font-medium">
              Premium Feature
            </span>
            <h2 className="text-3xl md:text-4xl font-bold mb-4 text-gray-900">
              Optimize Your Text's Readability
            </h2>
            <p className="text-lg text-gray-600 mb-6">
              Ensure your content reaches the right audience by analyzing and improving its readability. Get detailed metrics and actionable suggestions.
            </p>
            <ul className="space-y-3 mb-8">
              {[
                'Match content to your target audience\'s reading level',
                'Improve clarity with sentence structure analysis',
                'Get vocabulary complexity assessments',
                'Receive targeted suggestions for improvement'
              ].map((item, index) => (
                <li key={index} className="flex items-start">
                  <svg className="h-5 w-5 text-primary mr-2 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                  <span className="text-gray-600">{item}</span>
                </li>
              ))}
            </ul>
            <Link 
              href="/readability-analysis" 
              className="inline-block bg-primary hover:bg-primary-hover text-primary-foreground px-6 py-3 rounded-md text-base font-medium transition-colors"
            >
              Analyze Readability
            </Link>
          </div>
          
          <div className="relative order-1 lg:order-2">
            <div className="bg-white p-6 rounded-xl shadow-md border border-gray-100">
              <h3 className="text-xl font-semibold mb-4 text-gray-900">Readability Analysis</h3>
              
              <div className="mb-6">
                <div className="flex items-center justify-between mb-2">
                  <div className="text-sm font-medium text-gray-700">Readability Score</div>
                  <div className="text-sm font-semibold text-primary">78/100</div>
                </div>
                <div className="w-full h-3 bg-gray-100 rounded-full">
                  <div className="h-3 bg-primary rounded-full" style={{ width: '78%' }}></div>
                </div>
                <p className="text-xs text-gray-500 mt-1">
                  Fairly Easy - 8th-9th grade reading level
                </p>
              </div>
              
              <div className="grid grid-cols-2 gap-4 mb-6">
                <div className="bg-gray-50 p-3 rounded">
                  <div className="text-xs text-gray-500">Reading Time</div>
                  <div className="font-medium text-gray-800">3 minutes</div>
                </div>
                <div className="bg-gray-50 p-3 rounded">
                  <div className="text-xs text-gray-500">Avg. Sentence</div>
                  <div className="font-medium text-gray-800">14 words</div>
                </div>
                <div className="bg-gray-50 p-3 rounded">
                  <div className="text-xs text-gray-500">Paragraphs</div>
                  <div className="font-medium text-gray-800">7</div>
                </div>
                <div className="bg-gray-50 p-3 rounded">
                  <div className="text-xs text-gray-500">Words</div>
                  <div className="font-medium text-gray-800">423</div>
                </div>
              </div>
              
              <div className="mb-4">
                <div className="text-sm text-gray-500 mb-2">Sample text analysis:</div>
                <p className="text-sm text-gray-700 p-3 bg-gray-50 rounded border border-gray-200">
                  We analyzed your <span className="underline decoration-wavy decoration-amber-400">complex sentence structures</span> and identified opportunities to improve clarity. <span className="underline decoration-wavy decoration-emerald-400">Your vocabulary diversity is excellent</span> but some sections may benefit from simpler terms.
                </p>
              </div>
              
              <div className="bg-blue-50 p-3 rounded mb-3">
                <div className="text-xs font-medium text-primary mb-1">Suggestion:</div>
                <p className="text-sm text-gray-700">Consider breaking longer sentences into shorter ones to improve readability.</p>
              </div>
              
              <div className="flex justify-between text-xs text-gray-400 pt-2 border-t border-gray-100">
                <span>Based on Flesch-Kincaid</span>
                <span>3 improvement suggestions</span>
              </div>
            </div>
            
            <div className="absolute -top-4 -right-4 w-20 h-20 bg-primary rounded-full flex items-center justify-center text-white shadow-md">
              <div className="text-center">
                <div className="text-[10px] font-medium">Powered by</div>
                <div className="text-xs font-bold">TextGears</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
} 