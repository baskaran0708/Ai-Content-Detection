import { UserProfile } from "@clerk/nextjs";

export default function ProfilePage() {
  return (
    <div className="container mx-auto px-4 py-8 mt-16">
      <h1 className="text-3xl font-bold mb-6">Your Profile</h1>
      <div className="bg-white p-6 rounded-lg shadow-md">
        <UserProfile appearance={{
          elements: {
            card: 'shadow-none',
            navbar: 'hidden',
            rootBox: 'w-full max-w-none',
            formButtonPrimary: 'bg-primary hover:bg-primary-hover text-primary-foreground'
          }
        }} />
      </div>
    </div>
  );
} 