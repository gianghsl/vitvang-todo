'use client'

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar'
import { Badge } from '@/components/ui/badge'
import { useAuthStore } from '@/stores/auth-store'
import { User, Mail, Calendar, Shield, Camera } from 'lucide-react'

export default function ProfilePage() {
    const { user } = useAuthStore()

    return (
        <div className="min-h-screen pixel-bg p-6">
            <div className="absolute inset-0 bg-linear-to-br from-green-400/5 to-blue-400/5"></div>

            {/* Pixel Art Background Elements */}
            <div className="absolute top-10 right-10 w-16 h-16 bg-green-500/10 pixel-corners"></div>
            <div className="absolute top-32 left-20 w-12 h-12 bg-blue-500/10 pixel-corners"></div>
            <div className="absolute bottom-20 right-32 w-20 h-20 bg-purple-500/10 pixel-corners"></div>
            <div className="absolute bottom-40 left-16 w-8 h-8 bg-orange-500/10 pixel-corners"></div>

            <div className="relative z-10 max-w-4xl mx-auto">
                <div className="mb-8">
                    <h1 className="text-4xl font-bold tracking-tight pixel-font text-gray-900">
                        USER PROFILE
                    </h1>
                    <p className="text-muted-foreground pixel-font mt-2">
                        MANAGE YOUR ACCOUNT INFORMATION AND PREFERENCES
                    </p>
                </div>

                <div className="grid gap-6 md:grid-cols-3">
                    {/* Profile Card */}
                    <Card className="pixel-card pixel-shadow-lg md:col-span-1">
                        <CardHeader className="text-center">
                            <div className="relative mx-auto mb-4">
                                <Avatar className="w-24 h-24 mx-auto pixel-border-2 border-4">
                                    <AvatarImage src={user?.avatar} alt={user?.name} />
                                    <AvatarFallback className="text-2xl pixel-font">
                                        {user?.name?.charAt(0).toUpperCase()}
                                    </AvatarFallback>
                                </Avatar>
                                <Button
                                    size="sm"
                                    className="absolute bottom-0 right-0 w-8 h-8 pixel-corners pixel-button bg-blue-500 hover:bg-blue-600 text-white p-0"
                                >
                                    <Camera className="h-4 w-4" />
                                </Button>
                            </div>
                            <CardTitle className="text-xl font-bold pixel-font">
                                {user?.name?.toUpperCase()}
                            </CardTitle>
                            <CardDescription className="pixel-font">
                                {user?.role?.toUpperCase()}
                            </CardDescription>
                            <Badge variant="secondary" className="pixel-corners pixel-font mt-2">
                                ACTIVE USER
                            </Badge>
                        </CardHeader>
                        <CardContent className="space-y-4">
                            <div className="flex items-center space-x-3 text-sm">
                                <User className="h-4 w-4 text-gray-500" />
                                <span className="pixel-font">{user?.name}</span>
                            </div>
                            <div className="flex items-center space-x-3 text-sm">
                                <Mail className="h-4 w-4 text-gray-500" />
                                <span className="pixel-font">{user?.email}</span>
                            </div>
                            <div className="flex items-center space-x-3 text-sm">
                                <Calendar className="h-4 w-4 text-gray-500" />
                                <span className="pixel-font">
                                    {new Date().toLocaleDateString()}
                                </span>
                            </div>
                            <div className="flex items-center space-x-3 text-sm">
                                <Shield className="h-4 w-4 text-gray-500" />
                                <span className="pixel-font">{user?.role}</span>
                            </div>
                        </CardContent>
                    </Card>

                    {/* Edit Profile Form */}
                    <Card className="pixel-card pixel-shadow-lg md:col-span-2">
                        <CardHeader>
                            <CardTitle className="text-2xl font-bold pixel-font">
                                EDIT PROFILE
                            </CardTitle>
                            <CardDescription className="pixel-font">
                                UPDATE YOUR PERSONAL INFORMATION AND SETTINGS
                            </CardDescription>
                        </CardHeader>
                        <CardContent className="space-y-6">
                            <div className="grid gap-4 md:grid-cols-2">
                                <div className="space-y-2">
                                    <Label htmlFor="firstName" className="pixel-font text-sm font-bold">
                                        FIRST NAME
                                    </Label>
                                    <Input
                                        id="firstName"
                                        placeholder="John"
                                        defaultValue={user?.name?.split(' ')[0]}
                                        className="pixel-input h-12 pixel-font"
                                    />
                                </div>
                                <div className="space-y-2">
                                    <Label htmlFor="lastName" className="pixel-font text-sm font-bold">
                                        LAST NAME
                                    </Label>
                                    <Input
                                        id="lastName"
                                        placeholder="Doe"
                                        defaultValue={user?.name?.split(' ')[1]}
                                        className="pixel-input h-12 pixel-font"
                                    />
                                </div>
                            </div>

                            <div className="space-y-2">
                                <Label htmlFor="email" className="pixel-font text-sm font-bold">
                                    EMAIL ADDRESS
                                </Label>
                                <Input
                                    id="email"
                                    type="email"
                                    placeholder="your@email.com"
                                    defaultValue={user?.email}
                                    className="pixel-input h-12 pixel-font"
                                />
                            </div>

                            <div className="space-y-2">
                                <Label htmlFor="bio" className="pixel-font text-sm font-bold">
                                    BIO
                                </Label>
                                <textarea
                                    id="bio"
                                    placeholder="Tell us about yourself..."
                                    rows={4}
                                    className="w-full pixel-input pixel-font text-sm p-3 border-2 border-input focus:border-primary focus:outline-none"
                                    defaultValue="Passionate developer with a love for creating amazing user experiences."
                                />
                            </div>

                            <div className="grid gap-4 md:grid-cols-2">
                                <div className="space-y-2">
                                    <Label htmlFor="location" className="pixel-font text-sm font-bold">
                                        LOCATION
                                    </Label>
                                    <Input
                                        id="location"
                                        placeholder="City, Country"
                                        className="pixel-input h-12 pixel-font"
                                        defaultValue="San Francisco, CA"
                                    />
                                </div>
                                <div className="space-y-2">
                                    <Label htmlFor="website" className="pixel-font text-sm font-bold">
                                        WEBSITE
                                    </Label>
                                    <Input
                                        id="website"
                                        placeholder="https://yourwebsite.com"
                                        className="pixel-input h-12 pixel-font"
                                        defaultValue="https://example.com"
                                    />
                                </div>
                            </div>

                            <div className="flex justify-end space-x-4 pt-6">
                                <Button
                                    variant="outline"
                                    className="pixel-button pixel-corners pixel-font font-bold bg-white hover:bg-gray-100 hover:border-gray-400 border-2"
                                >
                                    CANCEL
                                </Button>
                                <Button
                                    className="bg-linear-to-r from-blue-500 to-blue-600 hover:from-blue-600 hover:to-blue-700 text-white pixel-button pixel-corners pixel-font font-bold shadow-lg hover:shadow-xl"
                                >
                                    SAVE CHANGES
                                </Button>
                            </div>
                        </CardContent>
                    </Card>
                </div>
            </div>
        </div>
    )
}
