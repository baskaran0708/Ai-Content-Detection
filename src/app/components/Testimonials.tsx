export default function Testimonials() {
  const testimonials = [
    {
      quote: "TextDetective has completely transformed how I verify student submissions. The AI detection is incredibly accurate and saves me hours each week.",
      author: "Dr. Sarah Johnson",
      title: "Professor of English Literature",
      avatar: "https://randomuser.me/api/portraits/women/32.jpg"
    },
    {
      quote: "As a content marketing agency, ensuring originality is critical. This tool helps us maintain our reputation by catching both plagiarism and AI-generated content before publication.",
      author: "Michael Chen",
      title: "Content Director, MarketBoost",
      avatar: "https://randomuser.me/api/portraits/men/45.jpg"
    },
    {
      quote: "The detailed reports and source attribution make it easy to understand where content overlaps with existing materials. Best plagiarism detector I've used in my 15 years of teaching.",
      author: "Jennifer Ramirez",
      title: "High School Teacher",
      avatar: "https://randomuser.me/api/portraits/women/68.jpg"
    }
  ];

  return (
    <section className="py-16">
      <div className="container mx-auto px-4 md:px-6">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold">
            Trusted by Educators and Content Creators
          </h2>
          <p className="mt-4 text-lg text-gray-600 dark:text-gray-300 max-w-3xl mx-auto">
            See what our users have to say about how TextDetective helps them ensure content originality.
          </p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <div 
              key={index} 
              className="bg-white dark:bg-gray-800 p-6 rounded-xl shadow-sm border border-gray-100 dark:border-gray-700"
            >
              <div className="flex items-center mb-4">
                <svg width="24" height="18" viewBox="0 0 24 18" fill="none" xmlns="http://www.w3.org/2000/svg" className="text-blue-500">
                  <path d="M11.2 0C11.9333 0 12.4889 0.222222 12.8667 0.666667C13.2444 1.11111 13.4333 1.73333 13.4333 2.53333C13.4333 3.46667 13.1111 4.26667 12.4667 4.93333C11.8222 5.6 11.0222 5.93333 10.0667 5.93333H9.86667C9.93333 7.4 10.5556 8.57778 11.7333 9.46667C12.2 9.8 12.4444 10.2222 12.4667 10.7333C12.4889 11.2444 12.3111 11.6889 11.9333 12.0667C11.5556 12.4444 11.0667 12.6444 10.4667 12.6667C9.86667 12.6889 9.33333 12.5111 8.86667 12.1333C6.95556 10.6222 5.77778 8.84444 5.33333 6.8C4.88889 4.75556 5.13333 2.73333 6.06667 0.733333C6.33333 0.244444 6.8 0 7.46667 0H11.2ZM23.1333 0C23.8667 0 24.4222 0.222222 24.8 0.666667C25.1778 1.11111 25.3667 1.73333 25.3667 2.53333C25.3667 3.46667 25.0444 4.26667 24.4 4.93333C23.7556 5.6 22.9556 5.93333 22 5.93333H21.8C21.8667 7.4 22.4889 8.57778 23.6667 9.46667C24.1333 9.8 24.3778 10.2222 24.4 10.7333C24.4222 11.2444 24.2444 11.6889 23.8667 12.0667C23.4889 12.4444 23 12.6444 22.4 12.6667C21.8 12.6889 21.2667 12.5111 20.8 12.1333C18.8889 10.6222 17.7111 8.84444 17.2667 6.8C16.8222 4.75556 17.0667 2.73333 18 0.733333C18.2667 0.244444 18.7333 0 19.4 0H23.1333Z" fill="currentColor" />
                </svg>
              </div>
              
              <p className="text-gray-700 dark:text-gray-300 mb-6 italic">
                "{testimonial.quote}"
              </p>
              
              <div className="flex items-center">
                <img 
                  src={testimonial.avatar} 
                  alt={testimonial.author} 
                  className="w-12 h-12 rounded-full mr-4"
                />
                <div>
                  <h4 className="font-semibold">{testimonial.author}</h4>
                  <p className="text-sm text-gray-500 dark:text-gray-400">{testimonial.title}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
        
        <div className="mt-16 text-center">
          <div className="inline-flex items-center justify-center gap-1">
            <span className="text-yellow-400">★</span>
            <span className="text-yellow-400">★</span>
            <span className="text-yellow-400">★</span>
            <span className="text-yellow-400">★</span>
            <span className="text-yellow-400">★</span>
          </div>
          <p className="mt-2 text-lg font-medium">
            4.9 out of 5 stars from over 500 reviews
          </p>
        </div>
      </div>
    </section>
  );
} 