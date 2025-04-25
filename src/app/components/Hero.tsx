import Link from 'next/link';

export default function Hero() {
  return (
    <section className="pt-28 pb-16">
      <div className="container mx-auto px-4 md:px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div className="flex flex-col space-y-8">
            <div className="space-y-4">
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight">
                <span className="bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">Text Detection</span> Made Simple
              </h1>
              <p className="text-lg text-gray-600 dark:text-gray-300 max-w-xl">
                Instantly detect plagiarism and AI-generated content with our powerful text analysis platform. Perfect for educators, writers, and content creators.
              </p>
            </div>
            <div className="flex flex-col sm:flex-row gap-4">
              <Link 
                href="/signup" 
                className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-md text-base font-medium transition-colors text-center"
              >
                Start Free Trial
              </Link>
              <Link 
                href="/ai-detection" 
                className="bg-transparent border border-gray-300 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-800 px-6 py-3 rounded-md text-base font-medium transition-colors text-center"
              >
                Try AI Detection
              </Link>
            </div>
            <div className="flex items-center space-x-2 text-sm text-gray-500 dark:text-gray-400">
              <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" viewBox="0 0 16 16" className="text-green-500">
                <path d="M16 8A8 8 0 1 1 0 8a8 8 0 0 1 16 0zm-3.97-3.03a.75.75 0 0 0-1.08.022L7.477 9.417 5.384 7.323a.75.75 0 0 0-1.06 1.06L6.97 11.03a.75.75 0 0 0 1.079-.02l3.992-4.99a.75.75 0 0 0-.01-1.05z"/>
              </svg>
              <span>No credit card required</span>
              <span className="mx-2">•</span>
              <span>Cancel anytime</span>
            </div>
          </div>
          <div className="relative p-6 bg-white dark:bg-gray-800 rounded-xl shadow-lg border border-gray-100 dark:border-gray-700">
            <h3 className="text-xl font-semibold mb-4">Try it out</h3>
            <textarea 
              className="w-full h-40 p-4 mb-4 border border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-900 rounded-md text-sm focus:ring-2 focus:ring-blue-500 focus:border-transparent resize-none" 
              placeholder="Paste your text here to check for plagiarism or AI detection..."
            ></textarea>
            <div className="grid grid-cols-2 gap-4">
              <Link
                href="/plagiarism-detection" 
                className="w-full bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-md text-sm font-medium transition-colors text-center"
              >
                Check Plagiarism
              </Link>
              <Link 
                href="/ai-detection" 
                className="w-full bg-purple-600 hover:bg-purple-700 text-white px-4 py-2 rounded-md text-sm font-medium transition-colors text-center"
              >
                AI Detection
              </Link>
            </div>
            <p className="mt-2 text-xs text-gray-500 dark:text-gray-400 text-center">
              Limited to 500 characters in demo mode
            </p>
          </div>
        </div>
      </div>
    </section>
  );
} 