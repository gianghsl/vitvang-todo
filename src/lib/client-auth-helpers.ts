'use client'

import React from 'react'

// Environment configuration
const DISABLE_CLERK = process.env.NEXT_PUBLIC_DISABLE_CLERK === 'true'
const MOCK_USER_ID = process.env.NEXT_PUBLIC_MOCK_USER_ID || 'user_1'

/**
 * Get mock user ID for client components
 */
export function getClientMockUserId(): string {
    return MOCK_USER_ID
}

/**
 * Check if Clerk authentication is disabled
 */
export function isClientClerkDisabled(): boolean {
    return DISABLE_CLERK
}

/**
 * Development warning for authentication status
 */
export function logClientAuthStatus() {
    if (DISABLE_CLERK) {
        console.log(`
🔓 CLIENT AUTH: DISABLED (Mock Mode)
├── Mock User ID: ${MOCK_USER_ID}
├── Environment: ${process.env.NODE_ENV}
└── To enable: Remove NEXT_PUBLIC_DISABLE_CLERK=true from .env.local
        `)
    } else {
        console.log(`
🔐 CLIENT AUTH: ENABLED (Clerk)
├── Environment: ${process.env.NODE_ENV}
└── To disable: Add NEXT_PUBLIC_DISABLE_CLERK=true to .env.local
        `)
    }
}

/**
 * Hook for logging auth status on mount
 */
export function useClientAuthLogger() {
    React.useEffect(() => {
        logClientAuthStatus()
    }, [])
}