'use client'

import React from 'react'
import { getClientMockUserId, isClientClerkDisabled, useClientAuthLogger } from '@/lib/client-auth-helpers'

// Configuration from environment
const DISABLE_CLERK = process.env.NEXT_PUBLIC_DISABLE_CLERK === 'true'
const MOCK_USER_ID = process.env.NEXT_PUBLIC_MOCK_USER_ID || 'user_1'

export const SignedIn = ({ children }: { children: React.ReactNode }) => <>{children}</>
export const SignedOut = ({ children }: { children: React.ReactNode }) => null
// eslint-disable-next-line @typescript-eslint/no-explicit-any
export const UserButton = (_props: any) => (
    <div
        className="h-8 w-8 rounded-full bg-gray-200 border border-gray-300 flex items-center justify-center"
        title={`Mock User (${MOCK_USER_ID})`}
    >
        <span className="text-xs font-bold">U</span>
    </div>
)
// eslint-disable-next-line @typescript-eslint/no-explicit-any
export const SignIn = (_props: any) => <div>Sign In Mock (Disabled)</div>
// eslint-disable-next-line @typescript-eslint/no-explicit-any
export const SignUp = (_props: any) => <div>Sign Up Mock (Disabled)</div>

export const ClerkProvider = ({ children }: { children: React.ReactNode }) => {
    // Always show mock mode status (since Clerk is disabled)
    console.log('🔓 MOCK MODE: Clerk Authentication Disabled - Using mock user')

    return <>{children}</>
}

export const useUser = () => ({
    user: {
        id: MOCK_USER_ID,
        fullName: 'Mock User',
        firstName: 'Mock',
        lastName: 'User',
        primaryEmailAddress: { emailAddress: 'mock@example.com' },
        imageUrl: '',
        createdAt: new Date(),
        updatedAt: new Date(),
        currency: 'VND' // Thêm currency cho user
    },
    isLoaded: true,
    isSignedIn: true,
})

export const useAuth = () => ({
    isLoaded: true,
    isSignedIn: true,
    userId: MOCK_USER_ID,
    sessionId: `mock-session-${MOCK_USER_ID}`,
    getToken: async () => `mock-token-${MOCK_USER_ID}`,
})

export const useClerk = () => ({
    signOut: async () => {
        console.log(`Mock signOut for user ${MOCK_USER_ID}`)
        window.location.reload() // Simple refresh for development
    },
    openSignIn: () => {
        console.log('Mock signIn - Clerk is disabled')
    },
    openSignUp: () => {
        console.log('Mock signUp - Clerk is disabled')
    },
})
