# Authentication Setup for TextDetective

This application uses [Clerk](https://clerk.com/) for authentication. Follow these steps to set up authentication properly:

## 1. Create a Clerk Account

1. Go to [https://clerk.com/](https://clerk.com/) and sign up for an account
2. Create a new application in the Clerk dashboard

## 2. Set Environment Variables

Create a `.env.local` file in the root of the project with the following variables:

```
# Clerk Authentication
NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY=pk_test_your-publishable-key
CLERK_SECRET_KEY=sk_test_your-secret-key

# Clerk Auth URLs
NEXT_PUBLIC_CLERK_SIGN_IN_URL=/sign-in
NEXT_PUBLIC_CLERK_SIGN_UP_URL=/sign-up
NEXT_PUBLIC_CLERK_AFTER_SIGN_IN_URL=/dashboard
NEXT_PUBLIC_CLERK_AFTER_SIGN_UP_URL=/dashboard

# Eden AI (for other app features)
EDEN_AI_API_KEY=your-eden-ai-key
ENABLE_AI_DETECTION=true
```

Replace `your-publishable-key` and `your-secret-key` with the actual keys from your Clerk dashboard.

## 3. Authentication Features

The app now has the following authentication features:

- Sign in/sign up functionality
- Protected routes (dashboard, profile)
- User profile management
- Authentication state in the header (login/signup buttons when logged out, user menu when logged in)

## 4. Protected Routes

The following routes are protected and require authentication:
- `/dashboard/*` - User dashboard
- `/profile/*` - User profile settings

## 5. Authentication Components

The app uses Clerk components for authentication:
- `SignInButton`/`SignUpButton` - For login/signup modals
- `UserButton` - For user menu and sign out
- `SignedIn`/`SignedOut` - For conditional rendering based on auth state
- `currentUser()` - For getting the current user in server components

## 6. Troubleshooting

If authentication isn't working:

1. Check that your environment variables are set correctly
2. Make sure Clerk is properly initialized in your app
3. Verify that your middleware is configured correctly
4. Check browser console for any errors related to Clerk

## 7. Development

To run the app in development mode with authentication:

```bash
npm run dev
```

Visit http://localhost:3000 to see the application. 