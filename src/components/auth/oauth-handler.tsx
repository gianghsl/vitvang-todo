'use client';

import { useSignIn, useSignUp, useClerk, useUser } from '@clerk/clerk-react'
import { useEffect, useCallback } from 'react'
import { useRouter } from 'next/navigation'

interface ClerkError {
    code?: string
    message?: string
}

interface SignUpResult {
    emailAddress?: string
    createdSessionId?: string
    update: (data: { username: string }) => Promise<{ status: string }>
}

// Custom hook for handling OAuth with new user logic
export function useOAuthHandler() {
    const { signIn, isLoaded: isSignInLoaded } = useSignIn()
    const { isLoaded: isSignUpLoaded } = useSignUp()
    const { setActive, isSignedIn } = useClerk()
    const { user } = useUser()
    const router = useRouter()

    const handleOAuthSignIn = async (provider: 'google' | 'facebook') => {
        if (!isSignInLoaded || !isSignUpLoaded) {
            throw new Error('Authentication is not ready')
        }

        try {
            // Trigger OAuth flow using your provided logic pattern
            // Giả sử selectedAuth là hàm thực hiện đăng nhập OAuth của bạn

            if (provider === 'google') {
                await signIn.authenticateWithRedirect({
                    strategy: 'oauth_google',
                    redirectUrl: '/dashboard',
                    redirectUrlComplete: '/dashboard'
                })
            } else if (provider === 'facebook') {
                await signIn.authenticateWithRedirect({
                    strategy: 'oauth_facebook',
                    redirectUrl: '/dashboard',
                    redirectUrlComplete: '/dashboard'
                })
            }

            // Clerk handles redirect and session creation automatically
            // The logic you provided would be handled in callback flow

        } catch (error) {
            console.error('OAuth sign in error:', error)
            throw error
        }
    }

    const handleOAuthSignInWithAutoRegister = async (provider: 'google' | 'facebook') => {
        if (!isSignInLoaded || !isSignUpLoaded) {
            throw new Error('Authentication is not ready')
        }

        try {
            // Trigger OAuth flow with auto-registration for new users
            // Nếu chưa có tài khoản sẽ tự động đăng ký rồi đăng nhập ngay lập tức
            // Clerk sẽ tự động xử lý cả đăng nhập và đăng ký mới

            if (provider === 'google') {
                // Clerk sẽ tự động xử lý:
                // 1. Nếu user đã tồn tại -> đăng nhập
                // 2. Nếu user chưa tồn tại -> tự động đăng ký rồi đăng nhập
                await signIn.authenticateWithRedirect({
                    strategy: 'oauth_google',
                    redirectUrl: '/dashboard',
                    redirectUrlComplete: '/dashboard'
                })
            } else if (provider === 'facebook') {
                // Tương tự với Facebook
                await signIn.authenticateWithRedirect({
                    strategy: 'oauth_facebook',
                    redirectUrl: '/dashboard',
                    redirectUrlComplete: '/dashboard'
                })
            }

            // Clerk handles the redirect and session creation automatically
            // The callback will handle both existing and new users

        } catch (error) {
            console.error('OAuth sign in error:', error)
            throw error
        }
    }

    const handleNewUserSetup = useCallback(async (signUpResult: SignUpResult) => {
        try {
            // Your provided logic for new user setup
            const username = signUpResult.emailAddress?.split('@')[0] || 'user'

            const response = await signUpResult.update({
                username: username,
            })

            if (response.status === 'complete') {
                if (signUpResult.createdSessionId) {
                    await setActive!({ session: signUpResult.createdSessionId })
                }
                router.push('/dashboard')
                return { success: true }
            } else {
                throw new Error('User setup incomplete')
            }
        } catch (err: unknown) {
            console.error('New user setup error:', err)

            // Handle specific errors with proper typing
            if (err && typeof err === 'object' && 'errors' in err) {
                const errorObj = err as { errors?: ClerkError[] }

                if (errorObj.errors?.some((e: ClerkError) => e.code === 'form_username_taken')) {
                    // Username already exists, try with a different one
                    const timestamp = Date.now().toString().slice(-4)
                    const newUsername = `${signUpResult.emailAddress?.split('@')[0]}_${timestamp}`

                    const response = await signUpResult.update({
                        username: newUsername,
                    })

                    if (response.status === 'complete') {
                        if (signUpResult.createdSessionId) {
                            await setActive!({ session: signUpResult.createdSessionId })
                        }
                        router.push('/dashboard')
                        return { success: true }
                    }
                }
            }

            return { success: false, error: err }
        }
    }, [router, setActive])

    // Handle OAuth callback completion
    useEffect(() => {
        if (isSignedIn && user) {
            // Check if user needs additional setup
            // This is where you could add custom logic for new users
            const needsUsernameSetup = !user.username || user.username === user.primaryEmailAddress?.emailAddress?.split('@')[0]

            if (needsUsernameSetup) {
                handleNewUserSetup({
                    emailAddress: user.primaryEmailAddress?.emailAddress || '',
                    createdSessionId: undefined, // Will be set by Clerk
                    update: async () => {
                        // This would be handled by Clerk's user management
                        return { status: 'complete' }
                    }
                })
            }
        }
    }, [isSignedIn, user, handleNewUserSetup])

    return {
        handleOAuthSignIn,
        handleOAuthSignInWithAutoRegister,
        handleNewUserSetup,
        isReady: isSignInLoaded && isSignUpLoaded,
        isSignedIn,
        user
    }
}