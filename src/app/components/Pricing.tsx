export default function Pricing() {
  const tiers = [
    {
      name: "Free",
      price: "$0",
      description: "Basic access for occasional use",
      features: [
        "500 characters per analysis",
        "Basic plagiarism detection",
        "Limited AI detection",
        "1 analysis per day",
        "No report exports"
      ],
      cta: "Start Free",
      highlighted: false
    },
    {
      name: "Pro",
      price: "$12",
      period: "/month",
      description: "Perfect for individuals and small teams",
      features: [
        "10,000 characters per analysis",
        "Advanced plagiarism detection",
        "Full AI detection capabilities",
        "Unlimited analyses",
        "Detailed report exports",
        "Source attribution"
      ],
      cta: "Start 14-Day Trial",
      highlighted: true
    },
    {
      name: "Enterprise",
      price: "Custom",
      description: "For organizations with high volume needs",
      features: [
        "Unlimited characters",
        "Priority processing",
        "API access",
        "Custom integration",
        "Dedicated support",
        "Team management",
        "SSO authentication"
      ],
      cta: "Contact Sales",
      highlighted: false
    }
  ];

  return (
    <section id="pricing" className="py-16 bg-gray-50 dark:bg-gray-900">
      <div className="container mx-auto px-4 md:px-6">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold">
            Simple, Transparent Pricing
          </h2>
          <p className="mt-4 text-lg text-gray-600 dark:text-gray-300 max-w-3xl mx-auto">
            Choose the plan that works best for your needs. All plans include both plagiarism and AI content detection.
          </p>
        </div>
        
        <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-8">
          {tiers.map((tier, index) => (
            <div 
              key={index} 
              className={`flex flex-col p-6 rounded-xl shadow-sm border ${
                tier.highlighted 
                ? "bg-white dark:bg-gray-800 border-blue-500 dark:border-blue-500 ring-2 ring-blue-500 relative overflow-hidden" 
                : "bg-white dark:bg-gray-800 border-gray-100 dark:border-gray-700"
              }`}
            >
              {tier.highlighted && (
                <div className="absolute top-0 right-0 bg-blue-500 text-white text-xs font-bold px-3 py-1 rounded-bl-lg">
                  MOST POPULAR
                </div>
              )}
              <div className="mb-6">
                <h3 className="text-xl font-semibold">{tier.name}</h3>
                <div className="mt-2 flex items-baseline">
                  <span className="text-3xl font-bold">{tier.price}</span>
                  {tier.period && <span className="text-sm text-gray-500 dark:text-gray-400">{tier.period}</span>}
                </div>
                <p className="mt-2 text-sm text-gray-600 dark:text-gray-300">
                  {tier.description}
                </p>
              </div>
              
              <ul className="mb-8 space-y-3 flex-1">
                {tier.features.map((feature, featureIndex) => (
                  <li key={featureIndex} className="flex items-center space-x-2">
                    <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="none" viewBox="0 0 24 24" stroke="currentColor" className="w-5 h-5 text-green-500 flex-shrink-0">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                    <span className="text-sm text-gray-700 dark:text-gray-300">{feature}</span>
                  </li>
                ))}
              </ul>
              
              <a 
                href={tier.name === "Enterprise" ? "/contact" : "/signup"}
                className={`w-full py-3 rounded-md text-base font-medium transition-colors text-center ${
                  tier.highlighted 
                  ? "bg-blue-600 hover:bg-blue-700 text-white" 
                  : "bg-transparent border border-gray-300 dark:border-gray-600 hover:bg-gray-50 dark:hover:bg-gray-700"
                }`}
              >
                {tier.cta}
              </a>
            </div>
          ))}
        </div>
        
        <div className="mt-16 text-center">
          <p className="text-gray-600 dark:text-gray-300">
            Have questions about our plans? <a href="/contact" className="text-blue-600 hover:underline">Contact our sales team</a>
          </p>
        </div>
      </div>
    </section>
  );
} 