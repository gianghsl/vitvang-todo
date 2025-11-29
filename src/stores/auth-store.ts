import React from 'react'
import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import { useAuth as useClerkAuth, useUser } from '@clerk/clerk-react'
import { clerkUserToUser, type User, type ClerkUser } from '@/types/auth'

interface AuthState {
    user: User | null
    token: string | null
    isAuthenticated: boolean
    isLoading: boolean
    // Clerk integration methods
    setClerkUser: (clerkUser: ClerkUser | null) => void
    clearAuth: () => void
    // Legacy methods for backward compatibility
    login: (email: string, password: string) => Promise<void>
    logout: () => void
    refreshToken: () => Promise<void>
    updateUser: (user: Partial<User>) => void
}

export const useAuthStore = create<AuthState>()(
    persist(
        (set, get) => ({
            user: null,
            token: null,
            isAuthenticated: false,
            isLoading: false,

            // Clerk integration methods
            setClerkUser: (clerkUser) => {
                if (clerkUser) {
                    const user = clerkUserToUser(clerkUser)
                    set({
                        user,
                        token: 'clerk-session', // Clerk manages sessions internally
                        isAuthenticated: true,
                        isLoading: false
                    })
                } else {
                    set({
                        user: null,
                        token: null,
                        isAuthenticated: false,
                        isLoading: false
                    })
                }
            },

            clearAuth: () => {
                set({
                    user: null,
                    token: null,
                    isAuthenticated: false
                })
            },

            // Legacy methods for backward compatibility
            login: async () => {
                set({ isLoading: true })
                try {
                    // This method is now handled by Clerk's built-in authentication
                    // Keeping for backward compatibility - will be redirected to Clerk's sign-in
                    console.log('Login should be handled by Clerk sign-in flow')
                    set({ isLoading: false })
                } catch (error) {
                    set({ isLoading: false })
                    throw error
                }
            },

            logout: () => {
                // This will be handled by Clerk's signOut
                // Keeping for backward compatibility
                set({
                    user: null,
                    token: null,
                    isAuthenticated: false
                })
            },

            refreshToken: async () => {
                // Clerk handles token refresh automatically
                // Keeping for backward compatibility
                const { token } = get()
                if (!token) return

                try {
                    // Clerk handles session refresh automatically
                    console.log('Token refresh is handled automatically by Clerk')
                } catch (error) {
                    get().clearAuth()
                    throw error
                }
            },

            updateUser: (userData: Partial<User>) => {
                const { user } = get()
                if (user) {
                    set({ user: { ...user, ...userData } })
                }
            }
        }),
        {
            name: 'auth-storage',
            partialize: (state) => ({
                user: state.user,
                token: state.token,
                isAuthenticated: state.isAuthenticated
            })
        }
    )
)

// Hook to sync Clerk auth state with Zustand store
export const useClerkAuthSync = () => {
    const { isSignedIn, isLoaded } = useClerkAuth()
    const { user: clerkUser } = useUser()
    const { setClerkUser, clearAuth } = useAuthStore()

    // Sync Clerk auth state with Zustand store using useEffect to prevent infinite loops
    React.useEffect(() => {
        if (isLoaded) {
            if (isSignedIn && clerkUser) {
                setClerkUser(clerkUser as unknown as ClerkUser)
            } else {
                clearAuth()
            }
        }
    }, [isLoaded, isSignedIn, clerkUser, setClerkUser, clearAuth])

    return { isLoaded, isSignedIn, user: clerkUser }
}