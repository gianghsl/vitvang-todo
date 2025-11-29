// For client-side usage with @clerk/clerk-react
export const clerkPublishableKey = process.env.NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY || ''

// Clerk configuration options
export const clerkConfig = {
    publishableKey: clerkPublishableKey,
    // Add any additional Clerk configuration here
    afterSignInUrl: '/dashboard',
    afterSignUpUrl: '/dashboard',
    signInUrl: '/login',
    signUpUrl: '/register',
    // Handle SSO callback - use fallback redirect URLs instead of force redirect
    signInFallbackRedirectUrl: '/dashboard',
    signUpFallbackRedirectUrl: '/dashboard',
    // Ensure proper handling of the callback
    // Update to match Vite's default port (5173) and allow both HTTP and HTTPS
    allowedRedirectOrigins: [
        'http://localhost:5173',
        'https://localhost:5173',
        'http://localhost:5174',
        'https://localhost:5174',
        'http://localhost:5175',
        'https://localhost:5175'
    ],
}