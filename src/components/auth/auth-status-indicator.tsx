'use client'

import { isClientClerkDisabled } from '@/lib/client-auth-helpers'
import { Badge } from '@/components/ui/badge'
import { AlertCircle, CheckCircle } from 'lucide-react'

export function AuthStatusIndicator() {
    const isDisabled = isClientClerkDisabled()

    if (isDisabled) {
        return (
            <div className="fixed top-4 right-4 z-50">
                <Badge variant="secondary" className="bg-yellow-100 text-yellow-800 border-yellow-300">
                    <AlertCircle className="w-3 h-3 mr-1" />
                    Mock Mode
                </Badge>
            </div>
        )
    }

    return (
        <div className="fixed top-4 right-4 z-50">
            <Badge variant="secondary" className="bg-green-100 text-green-800 border-green-300">
                <CheckCircle className="w-3 h-3 mr-1" />
                Auth Enabled
            </Badge>
        </div>
    )
}