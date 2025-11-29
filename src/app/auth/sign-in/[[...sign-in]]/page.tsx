'use client'

import { SignIn } from '@/components/auth/mock-clerk'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import Link from 'next/link'
import { useUIStyle } from '@/contexts/ui-style-context'

export default function LoginPage() {
    const { uiStyle } = useUIStyle()

    return (
        <div className="min-h-screen pixel-bg flex items-center justify-center px-4 py-12">
            <div className="absolute inset-0 bg-linear-to-br from-blue-400/5 to-purple-400/5"></div>

            {/* Pixel Art Background Elements */}
            <div className="absolute top-10 left-10 w-16 h-16 bg-blue-500/10 pixel-corners"></div>
            <div className="absolute top-20 right-20 w-12 h-12 bg-purple-500/10 pixel-corners"></div>
            <div className="absolute bottom-20 left-20 w-20 h-20 bg-green-500/10 pixel-corners"></div>
            <div className="absolute bottom-10 right-10 w-8 h-8 bg-yellow-500/10 pixel-corners"></div>

            <Card className="w-full max-w-md relative z-10" uiStyle={uiStyle}>
                <CardHeader className="space-y-4 text-center pb-2" uiStyle={uiStyle}>
                    <div className={`mx-auto w-20 h-20 bg-linear-to-r from-blue-500 to-blue-600 flex items-center justify-center mb-4 ${uiStyle === 'pixel' ? 'pixel-corners pixel-shadow-lg' : 'normal-shadow-lg normal-corners'}`}>
                        <span className={`text-white font-bold text-3xl ${uiStyle === 'pixel' ? 'pixel-font' : ''}`}>R</span>
                    </div>
                    <CardTitle className="text-3xl font-bold text-gray-900" uiStyle={uiStyle}>
                        WELCOME BACK
                    </CardTitle>
                    <CardDescription className="text-gray-600 text-sm" uiStyle={uiStyle}>
                        ENTER YOUR CREDENTIALS TO ACCESS YOUR ACCOUNT
                    </CardDescription>
                </CardHeader>

                <CardContent className="pt-2">
                    <SignIn
                        path="/auth/sign-in"
                        routing="path"
                        signUpUrl="/auth/sign-up"
                        forceRedirectUrl="/todo"
                        appearance={{
                            elements: {
                                rootBox: "mx-auto",
                                card: "shadow-none border-0 bg-transparent p-0",
                                header: "hidden",
                                socialButtonsBlockButton: `font-bold h-12 ${uiStyle === 'pixel' ? 'pixel-button pixel-corners bg-gray-100 hover:bg-gray-200 text-gray-900 pixel-font' : 'normal-button normal-corners bg-gray-100 hover:bg-gray-200 text-gray-900'}`,
                                formButtonPrimary: `bg-linear-to-r from-blue-500 to-blue-600 hover:from-blue-600 hover:to-blue-700 text-white font-bold py-4 text-lg h-12 ${uiStyle === 'pixel' ? 'pixel-button pixel-corners pixel-font shadow-lg hover:shadow-xl' : 'normal-button normal-corners shadow-lg hover:shadow-xl'}`,
                                formFieldInput: `h-12 text-sm border-gray-300 focus:border-blue-500 ${uiStyle === 'pixel' ? 'pixel-input pixel-font' : 'normal-input'}`,
                                formFieldLabel: `text-sm font-bold text-gray-700 ${uiStyle === 'pixel' ? 'pixel-font' : ''}`,
                                footerActionLink: `font-bold text-blue-600 hover:text-blue-700 ${uiStyle === 'pixel' ? 'pixel-font' : ''}`,
                                dividerLine: "bg-gray-300",
                                dividerText: `text-sm text-gray-600 ${uiStyle === 'pixel' ? 'pixel-font' : ''}`,
                                alert: uiStyle === 'pixel' ? 'pixel-corners' : 'normal-corners',
                                identityPreview: `${uiStyle === 'pixel' ? 'pixel-corners' : 'normal-corners'} bg-gray-50`,
                                identityPreviewText: uiStyle === 'pixel' ? 'pixel-font' : '',
                                identityPreviewEditButton: `text-blue-600 hover:text-blue-700 ${uiStyle === 'pixel' ? 'pixel-button pixel-corners' : 'normal-button normal-corners'}`,
                                form: "space-y-4",
                                formField: "space-y-2",
                                footer: "pt-4",
                                footerAction: "text-center text-sm text-gray-600 pixel-font"
                            }
                        }}
                    />

                    <div className="text-center text-sm mt-6">
                        <Link
                            href="/forgot-password"
                            className={`font-bold text-blue-600 hover:text-blue-700 ${uiStyle === 'pixel' ? 'pixel-font' : ''}`}
                        >
                            FORGOT PASSWORD?
                        </Link>
                    </div>
                </CardContent>
            </Card>
        </div>
    )
}
