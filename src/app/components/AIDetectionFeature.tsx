import Link from 'next/link';

export default function AIDetectionFeature() {
  return (
    <section className="py-16 bg-gradient-to-br from-blue-50 to-purple-50 dark:from-gray-900 dark:to-blue-900/30">
      <div className="container mx-auto px-4 md:px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div>
            <span className="inline-block mb-4 px-3 py-1 bg-blue-100 dark:bg-blue-900/40 text-blue-600 dark:text-blue-400 rounded-full text-sm font-medium">
              New Feature
            </span>
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Detect AI-Generated Content with Confidence
            </h2>
            <p className="text-lg text-gray-600 dark:text-gray-300 mb-6">
              Our advanced AI detection technology can identify content created by ChatGPT, Claude, and other large language models with high accuracy.
            </p>
            <ul className="space-y-3 mb-8">
              {[
                'Identify AI-written essays and assignments',
                'Ensure content originality for publications',
                'Protect your brand with authentic human content',
                'Detailed paragraph-by-paragraph analysis'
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
              href="/ai-detection" 
              className="inline-block bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-md text-base font-medium transition-colors"
            >
              Try AI Detection
            </Link>
          </div>
          
          <div className="relative">
            <div className="bg-white dark:bg-gray-800 p-6 rounded-xl shadow-lg border border-gray-100 dark:border-gray-700">
              <div className="mb-4 flex items-center justify-between">
                <h3 className="text-xl font-semibold">AI Content Detection</h3>
                <span className="px-3 py-1 bg-red-100 dark:bg-red-900/30 text-red-800 dark:text-red-400 rounded-full text-sm font-medium">
                  98.7% AI
                </span>
              </div>
              
              <div className="w-full h-3 bg-gray-200 dark:bg-gray-700 rounded-full mb-6">
                <div className="h-3 bg-red-600 rounded-full" style={{ width: '98.7%' }}></div>
              </div>
              
              <div className="mb-6">
                <div className="text-sm text-gray-500 dark:text-gray-400 mb-1">Sample text analysis:</div>
                <p className="text-sm text-gray-700 dark:text-gray-300 p-3 bg-gray-50 dark:bg-gray-900 rounded border border-gray-200 dark:border-gray-700">
                  The advancements in artificial intelligence have revolutionized numerous industries, from healthcare to finance. Machine learning algorithms now possess the capability to analyze vast datasets and extract meaningful patterns, enabling businesses to make more informed decisions.
                </p>
              </div>
              
              <div className="grid grid-cols-3 gap-2 mb-4">
                {[
                  { label: 'Coherence', value: 'High' },
                  { label: 'Diversity', value: 'Low' },
                  { label: 'Perplexity', value: 'Low' }
                ].map((stat, index) => (
                  <div key={index} className="bg-gray-50 dark:bg-gray-900 p-2 rounded text-center">
                    <div className="text-xs text-gray-500 dark:text-gray-400">{stat.label}</div>
                    <div className="font-medium">{stat.value}</div>
                  </div>
                ))}
              </div>
              
              <div className="text-xs text-gray-500 dark:text-gray-400 mb-1">AI Detection Confidence:</div>
              <div className="text-sm">
                This text shows strong indicators of AI generation, including predictable sentence structure and limited linguistic variation.
              </div>
            </div>
            
            <div className="absolute -bottom-4 -right-4 w-24 h-24 bg-blue-600 rounded-full flex items-center justify-center text-white opacity-90 shadow-lg">
              <div className="text-center">
                <div className="text-xs font-medium">Powered by</div>
                <div className="text-sm font-bold">EdenAI</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
} 