'use client'

import { Header } from '@/components/layout/header'
import { useUIStyle } from '@/contexts/ui-style-context'

export default function ProtectedLayout({ children }: { children: React.ReactNode }) {
    const { uiStyle } = useUIStyle()

    return (
        <div className={`min-h-screen ${uiStyle === 'pixel' ? 'pixel-bg' : ''}`}>
            <div className="absolute inset-0 bg-linear-to-br from-blue-50/50 via-background to-purple-50/50"></div>

            {/* Pixel Art Background Elements */}
            {uiStyle === 'pixel' && (
                <div className="hidden lg:block">
                    <div className="absolute top-20 left-20 w-12 h-12 bg-blue-400/20 pixel-corners"></div>
                    <div className="absolute top-40 right-32 w-8 h-8 bg-purple-400/20 pixel-corners"></div>
                    <div className="absolute bottom-32 left-40 w-16 h-16 bg-green-400/20 pixel-corners"></div>
                    <div className="absolute bottom-20 right-20 w-10 h-10 bg-orange-400/20 pixel-corners"></div>
                </div>
            )}

            <div className="relative z-10">
                <Header />
                <main className="container mx-auto p-2 sm:p-6 lg:p-8">
                    <div className={`${uiStyle === 'pixel' ? 'pixel-card pixel-shadow-lg' : 'normal-card normal-shadow-lg'} p-3 sm:p-6 bg-background`}>
                        {children}
                    </div>
                </main>
            </div>
        </div>
    )
}
