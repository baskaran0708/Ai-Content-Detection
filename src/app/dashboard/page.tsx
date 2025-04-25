import { currentUser } from "@clerk/nextjs";
import { redirect } from "next/navigation";
import Link from "next/link";

export default async function DashboardPage() {
  const user = await currentUser();
  
  if (!user) {
    redirect("/sign-in");
  }

  return (
    <div className="container mx-auto px-4 py-8 mt-16">
      <h1 className="text-3xl font-bold mb-6">Welcome, {user.firstName || 'User'}!</h1>
      
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white p-6 rounded-lg shadow-md">
          <h2 className="text-xl font-semibold mb-4">AI Detection</h2>
          <p className="text-gray-600 mb-4">Analyze text to detect AI-generated content</p>
          <Link href="/ai-detection" className="text-primary hover:underline font-medium">
            Start Analysis →
          </Link>
        </div>
        
        <div className="bg-white p-6 rounded-lg shadow-md">
          <h2 className="text-xl font-semibold mb-4">Plagiarism Detection</h2>
          <p className="text-gray-600 mb-4">Check text for potential plagiarism</p>
          <Link href="/plagiarism-detection" className="text-primary hover:underline font-medium">
            Start Analysis →
          </Link>
        </div>
        
        <div className="bg-white p-6 rounded-lg shadow-md">
          <h2 className="text-xl font-semibold mb-4">Readability Analysis</h2>
          <p className="text-gray-600 mb-4">Analyze text for readability and comprehension</p>
          <Link href="/readability-analysis" className="text-primary hover:underline font-medium">
            Start Analysis →
          </Link>
        </div>
      </div>
    </div>
  );
} 