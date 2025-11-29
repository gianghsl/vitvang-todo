import { auth } from '@clerk/nextjs/server'

// Environment configuration
const DISABLE_CLERK = process.env.NEXT_PUBLIC_DISABLE_CLERK === 'true'
const MOCK_USER_ID = process.env.NEXT_PUBLIC_MOCK_USER_ID || 'user_1'

/**
 * Get authenticated user ID with fallback for development
 */
export async function getAuthUserId(): Promise<string> {
    // If Clerk is disabled, return mock user ID
    if (DISABLE_CLERK) {
        console.log(`🔓 Clerk Disabled - Using mock user: ${MOCK_USER_ID}`)
        return MOCK_USER_ID
    }

    // Try to get real Clerk user ID
    try {
        const { userId } = await auth()
        if (userId) {
            return userId
        }

        // If no userId but Clerk is enabled, throw error
        throw new Error('User not authenticated')
    } catch (error) {
        console.error('Authentication error:', error)

        // In development with Clerk disabled, fallback to mock user
        if (process.env.NODE_ENV === 'development' && DISABLE_CLERK) {
            console.log('🔄 Auth failed, falling back to mock user')
            return MOCK_USER_ID
        }

        throw error
    }
}

/**
 * Check if Clerk authentication is disabled
 */
export function isClerkDisabled(): boolean {
    return DISABLE_CLERK
}

/**
 * Get mock user ID
 */
export function getMockUserId(): string {
    return MOCK_USER_ID
}

/**
 * Development warning for authentication status
 */
export function logAuthStatus() {
    if (DISABLE_CLERK) {
        console.log(`
🔓 AUTHENTICATION STATUS: DISABLED
├── Mock User ID: ${MOCK_USER_ID}
├── Environment: ${process.env.NODE_ENV}
└── To enable: Remove NEXT_PUBLIC_DISABLE_CLERK=true from .env.local
        `)
    } else {
        console.log(`
🔐 AUTHENTICATION STATUS: ENABLED (Clerk)
├── Environment: ${process.env.NODE_ENV}
└── To disable: Add NEXT_PUBLIC_DISABLE_CLERK=true to .env.local
        `)
    }
}