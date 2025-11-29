// Define Clerk user type based on Clerk's structure
export interface ClerkUser {
    id: string
    firstName?: string
    lastName?: string
    imageUrl?: string
    emailAddresses: Array<{
        id: string
        emailAddress: string
    }>
    primaryEmailAddressId?: string
    createdAt?: string
    updatedAt?: string
    publicMetadata?: {
        role?: 'admin' | 'user' | 'moderator'
    }
}

export interface User {
    id: string
    email: string
    name: string
    role: 'admin' | 'user' | 'moderator'
    avatar?: string
    createdAt: string
    updatedAt: string
}

// Clerk user interface for compatibility
export interface ClerkCompatibleUser extends Omit<User, 'id' | 'email' | 'name' | 'avatar'> {
    id: string
    email: string
    name: string
    avatar?: string
    clerkId?: string
}

// Helper function to convert Clerk user to our User interface
export const clerkUserToUser = (clerkUser: ClerkUser): User => {
    const primaryEmail = clerkUser.emailAddresses.find(
        (email) => email.id === clerkUser.primaryEmailAddressId
    )?.emailAddress || ''

    const role = clerkUser.publicMetadata?.role || 'user'

    return {
        id: clerkUser.id,
        email: primaryEmail,
        name: `${clerkUser.firstName || ''} ${clerkUser.lastName || ''}`.trim() || primaryEmail,
        role,
        avatar: clerkUser.imageUrl || undefined,
        createdAt: clerkUser.createdAt || new Date().toISOString(),
        updatedAt: clerkUser.updatedAt || new Date().toISOString()
    }
}

export interface LoginCredentials {
    email: string
    password: string
}

export interface RegisterCredentials {
    email: string
    password: string
    name: string
    confirmPassword?: string
}

export interface AuthResponse {
    user: User
    token: string
    refreshToken: string
}

export interface ResetPasswordRequest {
    email: string
}

export interface ResetPasswordConfirm {
    token: string
    password: string
    confirmPassword: string
}

export interface ChangePasswordRequest {
    currentPassword: string
    newPassword: string
    confirmPassword: string
}