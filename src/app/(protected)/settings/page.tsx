'use client'

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Badge } from '@/components/ui/badge'
import {
    Bell,
    Shield,
    Palette,
    Globe,
    Lock,
    User,
    Mail,
    Smartphone,
    Monitor
} from 'lucide-react'

export default function SettingsPage() {
    return (
        <div className="min-h-screen pixel-bg p-6">
            <div className="absolute inset-0 bg-linear-to-br from-purple-400/5 to-pink-400/5"></div>

            {/* Pixel Art Background Elements */}
            <div className="absolute top-10 left-10 w-16 h-16 bg-purple-500/10 pixel-corners"></div>
            <div className="absolute top-32 right-20 w-12 h-12 bg-pink-500/10 pixel-corners"></div>
            <div className="absolute bottom-20 left-32 w-20 h-20 bg-indigo-500/10 pixel-corners"></div>
            <div className="absolute bottom-40 right-16 w-8 h-8 bg-cyan-500/10 pixel-corners"></div>

            <div className="relative z-10 max-w-4xl mx-auto">
                <div className="mb-8">
                    <h1 className="text-4xl font-bold tracking-tight pixel-font text-gray-900">
                        SETTINGS
                    </h1>
                    <p className="text-muted-foreground pixel-font mt-2">
                        MANAGE YOUR ACCOUNT SETTINGS AND PREFERENCES
                    </p>
                </div>

                <div className="space-y-6">
                    {/* General Settings */}
                    <Card className="pixel-card pixel-shadow-lg">
                        <CardHeader>
                            <CardTitle className="text-2xl font-bold pixel-font flex items-center">
                                <Globe className="mr-3 h-6 w-6" />
                                GENERAL SETTINGS
                            </CardTitle>
                            <CardDescription className="pixel-font">
                                CONFIGURE YOUR BASIC ACCOUNT PREFERENCES
                            </CardDescription>
                        </CardHeader>
                        <CardContent className="space-y-6">
                            <div className="grid gap-4 md:grid-cols-2">
                                <div className="space-y-2">
                                    <Label htmlFor="language" className="pixel-font text-sm font-bold">
                                        LANGUAGE
                                    </Label>
                                    <select
                                        id="language"
                                        className="w-full pixel-input h-12 pixel-font border-2 border-input focus:border-primary focus:outline-none"
                                    >
                                        <option>English</option>
                                        <option>Spanish</option>
                                        <option>French</option>
                                        <option>German</option>
                                    </select>
                                </div>
                                <div className="space-y-2">
                                    <Label htmlFor="timezone" className="pixel-font text-sm font-bold">
                                        TIMEZONE
                                    </Label>
                                    <select
                                        id="timezone"
                                        className="w-full pixel-input h-12 pixel-font border-2 border-input focus:border-primary focus:outline-none"
                                    >
                                        <option>UTC-08:00 (PST)</option>
                                        <option>UTC-05:00 (EST)</option>
                                        <option>UTC+00:00 (GMT)</option>
                                        <option>UTC+01:00 (CET)</option>
                                    </select>
                                </div>
                            </div>

                            <div className="space-y-2">
                                <Label htmlFor="dateFormat" className="pixel-font text-sm font-bold">
                                    DATE FORMAT
                                </Label>
                                <select
                                    id="dateFormat"
                                    className="w-full pixel-input h-12 pixel-font border-2 border-input focus:border-primary focus:outline-none"
                                >
                                    <option>MM/DD/YYYY</option>
                                    <option>DD/MM/YYYY</option>
                                    <option>YYYY-MM-DD</option>
                                </select>
                            </div>
                        </CardContent>
                    </Card>

                    {/* Notification Settings */}
                    <Card className="pixel-card pixel-shadow-lg">
                        <CardHeader>
                            <CardTitle className="text-2xl font-bold pixel-font flex items-center">
                                <Bell className="mr-3 h-6 w-6" />
                                NOTIFICATION SETTINGS
                            </CardTitle>
                            <CardDescription className="pixel-font">
                                CONTROL HOW YOU RECEIVE NOTIFICATIONS
                            </CardDescription>
                        </CardHeader>
                        <CardContent className="space-y-6">
                            <div className="space-y-4">
                                <div className="flex items-center justify-between p-4 bg-muted pixel-corners">
                                    <div className="flex items-center space-x-3">
                                        <Mail className="h-5 w-5 text-gray-500" />
                                        <div>
                                            <p className="font-medium pixel-font">EMAIL NOTIFICATIONS</p>
                                            <p className="text-sm text-gray-500 pixel-font">Receive updates via email</p>
                                        </div>
                                    </div>
                                    <Button variant="outline" className="pixel-button pixel-corners pixel-font bg-green-100 text-green-700 border-green-500 font-bold">
                                        ENABLED
                                    </Button>
                                </div>

                                <div className="flex items-center justify-between p-4 bg-muted pixel-corners">
                                    <div className="flex items-center space-x-3">
                                        <Smartphone className="h-5 w-5 text-gray-500" />
                                        <div>
                                            <p className="font-medium pixel-font">PUSH NOTIFICATIONS</p>
                                            <p className="text-sm text-gray-500 pixel-font">Receive push notifications</p>
                                        </div>
                                    </div>
                                    <Button variant="outline" className="pixel-button pixel-corners pixel-font">
                                        ENABLED
                                    </Button>
                                </div>

                                <div className="flex items-center justify-between p-4 bg-muted pixel-corners">
                                    <div className="flex items-center space-x-3">
                                        <Monitor className="h-5 w-5 text-gray-500" />
                                        <div>
                                            <p className="font-medium pixel-font">DESKTOP NOTIFICATIONS</p>
                                            <p className="text-sm text-gray-500 pixel-font">Show desktop notifications</p>
                                        </div>
                                    </div>
                                    <Button variant="outline" className="pixel-button pixel-corners pixel-font bg-red-100 text-red-700 border-red-500 font-bold">
                                        DISABLED
                                    </Button>
                                </div>
                            </div>
                        </CardContent>
                    </Card>

                    {/* Security Settings */}
                    <Card className="pixel-card pixel-shadow-lg">
                        <CardHeader>
                            <CardTitle className="text-2xl font-bold pixel-font flex items-center">
                                <Shield className="mr-3 h-6 w-6" />
                                SECURITY SETTINGS
                            </CardTitle>
                            <CardDescription className="pixel-font">
                                MANAGE YOUR ACCOUNT SECURITY AND PRIVACY
                            </CardDescription>
                        </CardHeader>
                        <CardContent className="space-y-6">
                            <div className="space-y-4">
                                <div className="flex items-center justify-between p-4 bg-muted pixel-corners">
                                    <div className="flex items-center space-x-3">
                                        <Lock className="h-5 w-5 text-gray-500" />
                                        <div>
                                            <p className="font-medium pixel-font">TWO-FACTOR AUTHENTICATION</p>
                                            <p className="text-sm text-gray-500 pixel-font">Add an extra layer of security</p>
                                        </div>
                                    </div>
                                    <Badge variant="secondary" className="pixel-corners pixel-font">
                                        DISABLED
                                    </Badge>
                                </div>

                                <div className="flex items-center justify-between p-4 bg-muted pixel-corners">
                                    <div className="flex items-center space-x-3">
                                        <User className="h-5 w-5 text-gray-500" />
                                        <div>
                                            <p className="font-medium pixel-font">ACTIVE SESSIONS</p>
                                            <p className="text-sm text-gray-500 pixel-font">Manage your active sessions</p>
                                        </div>
                                    </div>
                                    <Button variant="outline" className="pixel-button pixel-corners pixel-font">
                                        MANAGE
                                    </Button>
                                </div>
                            </div>

                            <div className="space-y-4">
                                <div className="space-y-2">
                                    <Label htmlFor="currentPassword" className="pixel-font text-sm font-bold">
                                        CURRENT PASSWORD
                                    </Label>
                                    <Input
                                        id="currentPassword"
                                        type="password"
                                        placeholder="Enter current password"
                                        className="pixel-input h-12 pixel-font"
                                    />
                                </div>

                                <div className="grid gap-4 md:grid-cols-2">
                                    <div className="space-y-2">
                                        <Label htmlFor="newPassword" className="pixel-font text-sm font-bold">
                                            NEW PASSWORD
                                        </Label>
                                        <Input
                                            id="newPassword"
                                            type="password"
                                            placeholder="Enter new password"
                                            className="pixel-input h-12 pixel-font"
                                        />
                                    </div>
                                    <div className="space-y-2">
                                        <Label htmlFor="confirmPassword" className="pixel-font text-sm font-bold">
                                            CONFIRM NEW PASSWORD
                                        </Label>
                                        <Input
                                            id="confirmPassword"
                                            type="password"
                                            placeholder="Confirm new password"
                                            className="pixel-input h-12 pixel-font"
                                        />
                                    </div>
                                </div>

                                <Button className="bg-linear-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600 text-white pixel-button pixel-corners pixel-font font-bold">
                                    UPDATE PASSWORD
                                </Button>
                            </div>
                        </CardContent>
                    </Card>

                    {/* Appearance Settings */}
                    <Card className="pixel-card pixel-shadow-lg">
                        <CardHeader>
                            <CardTitle className="text-2xl font-bold pixel-font flex items-center">
                                <Palette className="mr-3 h-6 w-6" />
                                APPEARANCE
                            </CardTitle>
                            <CardDescription className="pixel-font">
                                CUSTOMIZE THE LOOK AND FEEL OF YOUR APPLICATION
                            </CardDescription>
                        </CardHeader>
                        <CardContent className="space-y-6">
                            <div className="space-y-4">
                                <div className="space-y-2">
                                    <Label className="pixel-font text-sm font-bold">THEME</Label>
                                    <div className="grid gap-2 md:grid-cols-3">
                                        <Button variant="outline" className="pixel-button pixel-corners pixel-font">
                                            LIGHT
                                        </Button>
                                        <Button variant="outline" className="pixel-button pixel-corners pixel-font">
                                            DARK
                                        </Button>
                                        <Button variant="outline" className="pixel-button pixel-corners pixel-font">
                                            SYSTEM
                                        </Button>
                                    </div>
                                </div>

                                <div className="space-y-2">
                                    <Label className="pixel-font text-sm font-bold">ACCENT COLOR</Label>
                                    <div className="grid gap-2 md:grid-cols-4">
                                        <Button
                                            variant="outline"
                                            className="pixel-button pixel-corners bg-blue-500 hover:bg-blue-600 text-white"
                                        >
                                            BLUE
                                        </Button>
                                        <Button
                                            variant="outline"
                                            className="pixel-button pixel-corners bg-green-500 hover:bg-green-600 text-white"
                                        >
                                            GREEN
                                        </Button>
                                        <Button
                                            variant="outline"
                                            className="pixel-button pixel-corners bg-purple-500 hover:bg-purple-600 text-white"
                                        >
                                            PURPLE
                                        </Button>
                                        <Button
                                            variant="outline"
                                            className="pixel-button pixel-corners bg-orange-500 hover:bg-orange-600 text-white"
                                        >
                                            ORANGE
                                        </Button>
                                    </div>
                                </div>
                            </div>
                        </CardContent>
                    </Card>

                    {/* Save Button */}
                    <div className="flex justify-end">
                        <Button className="bg-linear-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600 text-white pixel-button pixel-corners pixel-font font-bold py-3 px-8">
                            SAVE ALL SETTINGS
                        </Button>
                    </div>
                </div>
            </div>
        </div>
    )
}
