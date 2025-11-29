'use client'

import { SignUp } from '@/components/auth/mock-clerk'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'

export default function RegisterPage() {

    return (
        <div className="min-h-screen pixel-bg flex items-center justify-center px-4 py-12">
            <div className="absolute inset-0 bg-linear-to-br from-purple-400/5 to-pink-400/5"></div>

            {/* Pixel Art Background Elements */}
            <div className="absolute top-10 left-10 w-16 h-16 bg-purple-500/10 pixel-corners"></div>
            <div className="absolute top-20 right-20 w-12 h-12 bg-pink-500/10 pixel-corners"></div>
            <div className="absolute bottom-20 left-20 w-20 h-20 bg-indigo-500/10 pixel-corners"></div>
            <div className="absolute bottom-10 right-10 w-8 h-8 bg-cyan-500/10 pixel-corners"></div>

            <Card className="w-full max-w-md pixel-card relative z-10">
                <CardHeader className="space-y-4 text-center pb-2">
                    <div className="mx-auto w-20 h-20 bg-linear-to-r from-purple-500 to-pink-500 pixel-corners flex items-center justify-center mb-4 pixel-shadow-lg">
                        <span className="text-white font-bold text-3xl pixel-font">R</span>
                    </div>
                    <CardTitle className="text-3xl font-bold text-gray-900 pixel-font">
                        CREATE ACCOUNT
                    </CardTitle>
                    <CardDescription className="text-gray-600 pixel-font text-sm">
                        ENTER YOUR INFORMATION TO GET STARTED
                    </CardDescription>
                </CardHeader>

                <CardContent className="pt-2">
                    <SignUp
                        path="/auth/sign-up"
                        routing="path"
                        signInUrl="/auth/sign-in"
                        forceRedirectUrl="/todo"
                        appearance={{
                            elements: {
                                rootBox: "mx-auto",
                                card: "shadow-none border-0 bg-transparent p-0",
                                header: "hidden",
                                socialButtonsBlockButton: "pixel-button pixel-corners bg-gray-100 hover:bg-gray-200 text-gray-900 font-bold pixel-font h-12",
                                formButtonPrimary: "bg-linear-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600 text-white font-bold py-4 pixel-button pixel-corners text-lg pixel-font shadow-lg hover:shadow-xl h-12",
                                formFieldInput: "pixel-input h-12 pixel-font text-sm border-gray-300 focus:border-purple-500",
                                formFieldLabel: "pixel-font text-sm font-bold text-gray-700",
                                footerActionLink: "font-bold text-purple-600 hover:text-purple-700 pixel-font",
                                dividerLine: "bg-gray-300",
                                dividerText: "pixel-font text-sm text-gray-600",
                                alert: "pixel-corners",
                                identityPreview: "pixel-corners bg-gray-50",
                                identityPreviewText: "pixel-font",
                                identityPreviewEditButton: "pixel-button pixel-corners text-purple-600 hover:text-purple-700",
                                form: "space-y-4",
                                formField: "space-y-2",
                                footer: "pt-4",
                                footerAction: "text-center text-sm text-gray-600 pixel-font"
                            }
                        }}
                    />
                </CardContent>
            </Card>
        </div>
    )
}
