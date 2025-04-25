import Link from 'next/link';
import { SignInButton, SignUpButton, UserButton, SignedIn, SignedOut } from '@clerk/nextjs';

export default function Header() {
  return (
    <header className="fixed w-full bg-white/95 shadow-sm z-50 border-b border-gray-100">
      <div className="container mx-auto px-4 md:px-6 flex items-center justify-between h-16">
        <Link href="/" className="flex items-center space-x-2">
          <span className="text-xl font-semibold text-gray-900">Text<span className="text-primary">Detective</span></span>
        </Link>
        
        <nav className="hidden md:flex items-center space-x-8">
          <SignedOut>
            <Link href="#features" className="text-sm font-medium text-gray-600 hover:text-primary transition-colors">
              Features
            </Link>
            <Link href="#pricing" className="text-sm font-medium text-gray-600 hover:text-primary transition-colors">
              Pricing
            </Link>
          </SignedOut>
          <SignedIn>
            <Link href="/dashboard" className="text-sm font-medium text-gray-600 hover:text-primary transition-colors">
              Dashboard
            </Link>
          </SignedIn>
          <Link href="/ai-detection" className="text-sm font-medium text-gray-600 hover:text-primary transition-colors">
            AI Detection
          </Link>
          <Link href="/plagiarism-detection" className="text-sm font-medium text-gray-600 hover:text-primary transition-colors">
            Plagiarism
          </Link>
          <Link href="/readability-analysis" className="text-sm font-medium text-gray-600 hover:text-primary transition-colors">
            Readability
          </Link>
        </nav>
        
        <div className="flex items-center space-x-4">
          <SignedOut>
            <SignInButton mode="modal">
              <button className="text-sm font-medium text-gray-600 hover:text-primary transition-colors">
                Log in
              </button>
            </SignInButton>
            <SignUpButton mode="modal">
              <button className="bg-primary hover:bg-primary-hover text-primary-foreground px-4 py-2 rounded-md text-sm font-medium transition-colors">
                Get Started
              </button>
            </SignUpButton>
          </SignedOut>
          <SignedIn>
            <Link href="/profile" className="text-sm font-medium text-gray-600 hover:text-primary transition-colors mr-2">
              Profile
            </Link>
            <UserButton afterSignOutUrl="/" />
          </SignedIn>
        </div>
      </div>
    </header>
  );
} 