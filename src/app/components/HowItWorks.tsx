export default function HowItWorks() {
  const steps = [
    {
      number: "01",
      title: "Paste Your Text",
      description: "Simply paste any text you want to analyze into our secure interface."
    },
    {
      number: "02",
      title: "Choose Analysis Type",
      description: "Select whether you want to check for plagiarism, AI-generated content, or both."
    },
    {
      number: "03",
      title: "Instant Processing",
      description: "Our advanced algorithms analyze your text against billions of sources in seconds."
    },
    {
      number: "04",
      title: "Review Results",
      description: "Get a detailed report showing similarity matches, AI probability scores, and sources."
    }
  ];

  return (
    <section id="how-it-works" className="py-16">
      <div className="container mx-auto px-4 md:px-6">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold">
            How TextDetective Works
          </h2>
          <p className="mt-4 text-lg text-gray-600 dark:text-gray-300 max-w-3xl mx-auto">
            Our platform makes it simple to analyze any text for plagiarism or AI-generated content in just a few steps.
          </p>
        </div>
        
        <div className="max-w-5xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {steps.map((step, index) => (
              <div 
                key={index} 
                className="relative flex flex-col p-6 rounded-xl bg-white dark:bg-gray-800 shadow-sm border border-gray-100 dark:border-gray-700"
              >
                <div className="absolute -top-4 -left-4 w-14 h-14 rounded-full bg-blue-600 text-white flex items-center justify-center text-xl font-bold">
                  {step.number}
                </div>
                <h3 className="text-xl font-semibold mt-6 mb-3">{step.title}</h3>
                <p className="text-gray-600 dark:text-gray-300">
                  {step.description}
                </p>
              </div>
            ))}
          </div>
          
          <div className="mt-12 p-6 bg-blue-50 dark:bg-blue-900/20 rounded-xl border border-blue-100 dark:border-blue-800">
            <div className="flex flex-col md:flex-row items-center justify-between gap-6">
              <div>
                <h3 className="text-xl font-semibold">Ready to try it yourself?</h3>
                <p className="mt-2 text-gray-600 dark:text-gray-300">
                  Start analyzing your content today and get instant results.
                </p>
              </div>
              <a 
                href="/signup" 
                className="w-full md:w-auto bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-md text-base font-medium transition-colors text-center"
              >
                Start Free Trial
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
} 