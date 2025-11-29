import { useMutation, useQuery } from '@tanstack/react-query'
import { useAuthStore } from '@/stores/auth-store'
import { useUIStore } from '@/stores/ui-store'
import { useUser, useClerk } from '@/components/auth/mock-clerk'
// Mock useSignIn and useSignUp since they are not in the simple mock yet, or add them
const useSignIn = () => ({ signIn: { create: async (_args: unknown) => ({ status: 'complete' }) }, isLoaded: true })
const useSignUp = () => ({ signUp: { create: async (_args: unknown) => ({ status: 'complete', createdUserId: 'mock-id' }) }, isLoaded: true })
import type {
    LoginCredentials,
    RegisterCredentials,
    AuthResponse
} from '@/types/auth'

export const useLogin = () => {
    const { addNotification } = useUIStore()
    const { signIn, isLoaded: isSignInLoaded } = useSignIn()

    return useMutation({
        mutationFn: async (credentials: LoginCredentials): Promise<AuthResponse> => {
            if (!isSignInLoaded) {
                throw new Error('Sign in is not ready')
            }

            const result = await signIn.create({
                identifier: credentials.email,
                password: credentials.password,
            })

            if (result.status === 'complete') {
                // Return a mock response for compatibility
                return {
                    user: {
                        id: 'clerk-user-id', // Clerk will provide the actual user ID
                        email: credentials.email,
                        name: 'User', // Will be updated by Clerk sync
                        role: 'user',
                        createdAt: new Date().toISOString(),
                        updatedAt: new Date().toISOString()
                    },
                    token: 'clerk-session',
                    refreshToken: 'clerk-refresh'
                }
            } else {
                throw new Error('Login failed')
            }
        },
        onSuccess: () => {
            addNotification({
                type: 'success',
                title: 'Login successful',
                message: `Welcome back!`
            })
        },
        onError: (error: Error) => {
            addNotification({
                type: 'error',
                title: 'Login failed',
                message: error.message || 'Invalid credentials'
            })
        }
    })
}

export const useRegister = () => {
    const { addNotification } = useUIStore()
    const { signUp, isLoaded: isSignUpLoaded } = useSignUp()

    return useMutation({
        mutationFn: async (credentials: RegisterCredentials): Promise<AuthResponse> => {
            if (!isSignUpLoaded) {
                throw new Error('Sign up is not ready')
            }

            const result = await signUp.create({
                emailAddress: credentials.email,
                password: credentials.password,
                firstName: credentials.name.split(' ')[0],
                lastName: credentials.name.split(' ').slice(1).join(' '),
            })

            if (result.status === 'complete') {
                // Return a mock response for compatibility
                return {
                    user: {
                        id: result.createdUserId || '',
                        email: credentials.email,
                        name: credentials.name,
                        role: 'user',
                        createdAt: new Date().toISOString(),
                        updatedAt: new Date().toISOString()
                    },
                    token: 'clerk-session',
                    refreshToken: 'clerk-refresh'
                }
            } else if (result.status === 'missing_requirements') {
                // Email verification required
                throw new Error('Please check your email to verify your account')
            } else {
                throw new Error('Registration failed')
            }
        },
        onSuccess: () => {
            addNotification({
                type: 'success',
                title: 'Registration successful',
                message: `Please check your email to verify your account.`
            })
        },
        onError: (error: Error) => {
            addNotification({
                type: 'error',
                title: 'Registration failed',
                message: error.message || 'Registration failed'
            })
        }
    })
}

export const useLogout = () => {
    const { clearAuth } = useAuthStore()
    const { addNotification } = useUIStore()
    const { signOut } = useClerk()

    return useMutation({
        mutationFn: async () => {
            await signOut()
        },
        onSuccess: () => {
            clearAuth()
            addNotification({
                type: 'success',
                title: 'Logged out',
                message: 'You have been successfully logged out.'
            })
        },
        onError: () => {
            clearAuth() // Still logout even if API call fails
            addNotification({
                type: 'warning',
                title: 'Logout warning',
                message: 'You were logged out, but there was an issue with the server.'
            })
        }
    })
}

export const useResetPassword = () => {
    const { addNotification } = useUIStore()

    return useMutation({
        mutationFn: async () => {
            // Mock implementation - Clerk handles password reset through email
            await new Promise(resolve => setTimeout(resolve, 1000))
            return { success: true }
        },
        onSuccess: () => {
            addNotification({
                type: 'success',
                title: 'Reset email sent',
                message: 'Please check your email for password reset instructions.'
            })
        },
        onError: (error: Error) => {
            addNotification({
                type: 'error',
                title: 'Reset failed',
                message: error.message || 'Failed to send reset email'
            })
        }
    })
}

export const useConfirmResetPassword = () => {
    const { addNotification } = useUIStore()

    return useMutation({
        mutationFn: async () => {
            // Mock implementation - Clerk handles password reset confirmation
            await new Promise(resolve => setTimeout(resolve, 1000))
            return { success: true }
        },
        onSuccess: () => {
            addNotification({
                type: 'success',
                title: 'Password reset successful',
                message: 'Your password has been reset. You can now login with your new password.'
            })
        },
        onError: (error: Error) => {
            addNotification({
                type: 'error',
                title: 'Reset failed',
                message: error.message || 'Failed to reset password'
            })
        }
    })
}

export const useChangePassword = () => {
    const { addNotification } = useUIStore()

    return useMutation({
        mutationFn: async () => {
            // Mock implementation - Clerk handles password change through user management
            await new Promise(resolve => setTimeout(resolve, 1000))
            return { success: true }
        },
        onSuccess: () => {
            addNotification({
                type: 'success',
                title: 'Password changed',
                message: 'Your password has been successfully changed.'
            })
        },
        onError: (error: Error) => {
            addNotification({
                type: 'error',
                title: 'Change failed',
                message: error.message || 'Failed to change password'
            })
        }
    })
}

export const useCurrentUser = () => {
    const { isAuthenticated } = useAuthStore()
    const { user: clerkUser, isLoaded: isUserLoaded } = useUser()

    return useQuery({
        queryKey: ['currentUser'],
        queryFn: async () => {
            if (!isUserLoaded || !clerkUser) {
                throw new Error('User not loaded')
            }

            // Return user data from Clerk
            return {
                id: clerkUser.id,
                email: clerkUser.primaryEmailAddress?.emailAddress || '',
                name: `${clerkUser.firstName || ''} ${clerkUser.lastName || ''}`.trim() || clerkUser.primaryEmailAddress?.emailAddress || '',
                role: 'user', // Default role, can be updated based on metadata
                avatar: clerkUser.imageUrl || undefined,
                createdAt: clerkUser.createdAt || new Date().toISOString(),
                updatedAt: clerkUser.updatedAt || new Date().toISOString()
            }
        },
        enabled: isAuthenticated && isUserLoaded,
        retry: false,
        staleTime: 5 * 60 * 1000, // 5 minutes
    })
}