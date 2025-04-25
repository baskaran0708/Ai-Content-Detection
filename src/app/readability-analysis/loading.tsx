import Header from '../components/Header';
import Footer from '../components/Footer';

export default function Loading() {
  return (
    <div className="min-h-screen flex flex-col bg-white">
      <Header />
      
      <main className="flex-grow container mx-auto px-4 py-20">
        <section className="max-w-4xl mx-auto mt-12">
          {/* Title skeleton */}
          <div className="text-center mb-8">
            <div className="h-10 w-3/4 mx-auto bg-gray-100 rounded-lg animate-pulse mb-4"></div>
            <div className="h-4 w-full mx-auto bg-gray-100 rounded animate-pulse mb-2"></div>
            <div className="h-4 w-5/6 mx-auto bg-gray-100 rounded animate-pulse"></div>
          </div>
          
          {/* Form skeleton */}
          <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-100 mb-8 animate-pulse">
            <div className="mb-4">
              <div className="h-4 w-1/4 bg-gray-100 rounded mb-2"></div>
              <div className="h-10 w-full bg-gray-100 rounded"></div>
            </div>
            
            <div className="mb-6">
              <div className="h-4 w-1/4 bg-gray-100 rounded mb-2"></div>
              <div className="h-40 w-full bg-gray-100 rounded mb-2"></div>
              <div className="flex justify-between mt-2">
                <div className="h-3 w-1/4 bg-gray-100 rounded"></div>
                <div className="h-3 w-1/6 bg-gray-100 rounded"></div>
              </div>
            </div>
            
            {/* Button skeleton */}
            <div className="h-12 w-full bg-gray-200 rounded-md"></div>
          </div>
          
          {/* Results skeleton (shown as loading) */}
          <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-100 animate-pulse">
            <div className="h-8 w-1/3 bg-gray-100 rounded mb-6"></div>
            
            {/* Score bar skeleton */}
            <div className="mb-8">
              <div className="flex justify-between items-center mb-2">
                <div className="h-6 w-1/3 bg-gray-100 rounded"></div>
                <div className="h-6 w-16 bg-gray-100 rounded"></div>
              </div>
              <div className="w-full h-3 bg-gray-100 rounded-full mb-2"></div>
              <div className="h-4 w-1/3 bg-gray-100 rounded"></div>
            </div>
            
            {/* Analysis grid skeleton */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
              <div className="bg-gray-50 p-4 rounded-md">
                <div className="h-6 w-1/3 bg-gray-100 rounded mb-4"></div>
                <div className="space-y-3">
                  {[1, 2, 3, 4].map((i) => (
                    <div key={i} className="flex justify-between">
                      <div className="h-4 w-1/3 bg-gray-100 rounded"></div>
                      <div className="h-4 w-16 bg-gray-100 rounded"></div>
                    </div>
                  ))}
                </div>
              </div>
              
              <div className="bg-gray-50 p-4 rounded-md">
                <div className="h-6 w-1/3 bg-gray-100 rounded mb-4"></div>
                <div className="space-y-3">
                  {[1, 2, 3, 4].map((i) => (
                    <div key={i} className="flex justify-between">
                      <div className="h-4 w-1/3 bg-gray-100 rounded"></div>
                      <div className="h-4 w-16 bg-gray-100 rounded"></div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
            
            {/* Suggestions skeleton */}
            <div className="bg-gray-50 p-4 rounded-md mb-6">
              <div className="h-6 w-1/2 bg-gray-100 rounded mb-3"></div>
              <div className="space-y-2">
                {[1, 2, 3].map((i) => (
                  <div key={i} className="flex items-start">
                    <div className="h-5 w-5 bg-gray-100 rounded-full mr-2 flex-shrink-0"></div>
                    <div className="h-4 w-full bg-gray-100 rounded"></div>
                  </div>
                ))}
              </div>
            </div>
            
            <div className="h-3 w-3/4 bg-gray-100 rounded"></div>
          </div>
        </section>
      </main>
      
      <Footer />
    </div>
  );
} 