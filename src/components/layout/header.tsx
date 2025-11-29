'use client';

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { Button } from '@/components/ui/button'
import { SignedIn, SignedOut, UserButton } from '@/components/auth/mock-clerk'
import { ClientOnly } from '@/components/ui/client-only'
import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuItem,
    DropdownMenuLabel,
    DropdownMenuSeparator,
    DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu'
import {
    Sheet,
    SheetContent,
    SheetTrigger,
    SheetHeader,
    SheetTitle,
} from '@/components/ui/sheet'
import { useAuthStore } from '@/stores/auth-store'
import { useUIStore } from '@/stores/ui-store'
import { useLogout } from '@/hooks/use-auth'
import { cn } from '@/lib/utils'
import {
    Menu,
    Settings,
    User,
    Moon,
    Sun,
    LogOut,
    LayoutDashboard,
    CheckSquare,
    FileText,
    HelpCircle
} from 'lucide-react'
import { useState } from 'react'

const navItems = [
    {
        title: 'TODO LIST',
        href: '/todo',
        icon: CheckSquare,
        color: 'text-green-600'
    },
    {
        title: 'REPORTS',
        href: '/reports',
        icon: LayoutDashboard,
        color: 'text-teal-600'
    },
    {
        title: 'PROFILE',
        href: '/profile',
        icon: User,
        color: 'text-purple-600'
    },
    {
        title: 'SETTINGS',
        href: '/settings',
        icon: Settings,
        color: 'text-orange-600'
    },
    {
        title: 'DOCS',
        href: '/docs',
        icon: FileText,
        color: 'text-yellow-600'
    },
    {
        title: 'HELP',
        href: '/help',
        icon: HelpCircle,
        color: 'text-pink-600'
    },
    {
        title: 'FINANCE',
        href: '/finance',
        icon: CheckSquare, // Using CheckSquare as placeholder, ideally DollarSign
        color: 'text-emerald-600'
    },
]

export function Header() {
    const { user } = useAuthStore()
    const { theme, setTheme } = useUIStore()
    const logoutMutation = useLogout()
    const pathname = usePathname()
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

    const toggleTheme = () => {
        setTheme(theme === 'light' ? 'dark' : 'light')
    }

    return (
        <header className="sticky top-0 z-50 w-full pixel-border-2 border-b bg-background/95 backdrop-blur supports-backdrop-filter:bg-background/60 pixel-font">
            <div className="container mx-auto flex h-16 items-center px-4 sm:px-6 lg:px-8">

                {/* Mobile Menu Trigger */}
                <div className="md:hidden mr-2">
                    <ClientOnly>
                        <Sheet open={mobileMenuOpen} onOpenChange={setMobileMenuOpen}>
                            <SheetTrigger asChild>
                                <Button variant="ghost" size="sm" className="pixel-button pixel-corners h-10 w-10 p-0">
                                    <Menu className="h-5 w-5" />
                                </Button>
                            </SheetTrigger>
                            <SheetContent side="left" className="w-[300px] sm:w-[400px] pixel-border-r-2 border-r-4 bg-neutral-50">
                                <SheetHeader className="text-left border-b-2 border-gray-200 pb-4 mb-4">
                                    <SheetTitle className="pixel-font font-bold text-xl">MENU</SheetTitle>
                                </SheetHeader>
                                <nav className="flex flex-col space-y-2">
                                    {navItems.map((item) => {
                                        const Icon = item.icon
                                        const isActive = pathname === item.href
                                        return (
                                            <Link
                                                key={item.href}
                                                href={item.href}
                                                onClick={() => setMobileMenuOpen(false)}
                                                className={cn(
                                                    "flex items-center p-2 text-sm font-medium transition-colors hover:bg-accent hover:text-accent-foreground pixel-corners",
                                                    isActive ? "bg-accent text-accent-foreground font-bold" : "text-muted-foreground"
                                                )}
                                            >
                                                <Icon className={cn("mr-2 h-4 w-4", item.color)} />
                                                {item.title}
                                            </Link>
                                        )
                                    })}
                                </nav>
                            </SheetContent>
                        </Sheet>
                    </ClientOnly>
                </div>

                {/* Logo */}
                <Link href="/" className="mr-6 flex items-center space-x-2">
                    <div className="w-8 h-8 bg-linear-to-r from-yellow-400 to-yellow-500 pixel-corners flex items-center justify-center">
                        <span className="text-white font-bold text-lg pixel-font">🦆</span>
                    </div>
                    <span className="hidden font-bold text-lg pixel-font sm:inline-block">
                        VỊT VÀNG
                    </span>
                </Link>

                {/* Desktop Navigation */}
                <nav className="hidden md:flex items-center space-x-6 text-sm font-medium">
                    <Link
                        href="/todo"
                        className={cn(
                            "transition-colors hover:text-blue-600 pixel-font hover:font-bold",
                            pathname === '/todo' ? "text-blue-600 font-bold" : "text-gray-600"
                        )}
                    >
                        TODO LIST
                    </Link>
                    <Link
                        href="/finance"
                        className={cn(
                            "transition-colors hover:text-blue-600 pixel-font hover:font-bold",
                            pathname === '/finance' ? "text-blue-600 font-bold" : "text-gray-600"
                        )}
                    >
                        FINANCE
                    </Link>
                    <Link
                        href="/reports"
                        className={cn(
                            "transition-colors hover:text-blue-600 pixel-font hover:font-bold",
                            pathname === '/reports' ? "text-blue-600 font-bold" : "text-gray-600"
                        )}
                    >
                        REPORTS
                    </Link>
                </nav>

                <div className="flex flex-1 items-center justify-between space-x-2 md:justify-end">
                    <div className="w-full flex-1 md:w-auto md:flex-none">
                        {/* Search bar can be added here */}
                    </div>

                    <Button
                        variant="ghost"
                        size="sm"
                        onClick={toggleTheme}
                        className="pixel-button pixel-corners h-8 w-8 px-0"
                    >
                        <Sun className="h-4 w-4 rotate-0 scale-100 transition-all dark:-rotate-90 dark:scale-0" />
                        <Moon className="absolute h-4 w-4 rotate-90 scale-0 transition-all dark:rotate-0 dark:scale-100" />
                        <span className="sr-only">Toggle theme</span>
                    </Button>

                    <SignedIn>
                        <div className="flex items-center space-x-2">
                            <ClientOnly>
                                <DropdownMenu>
                                    <DropdownMenuTrigger asChild>
                                        <Button variant="secondary" className="relative h-10 w-10 pixel-corners pixel-button">
                                            <UserButton
                                                appearance={{
                                                    elements: {
                                                        avatarBox: "h-8 w-8",
                                                    }
                                                }}
                                            />
                                        </Button>
                                    </DropdownMenuTrigger>
                                    <DropdownMenuContent className="w-56 pixel-card pixel-corners" align="end" forceMount>
                                        <DropdownMenuLabel className="font-normal pixel-font">
                                            <div className="flex flex-col space-y-1">
                                                <p className="text-sm font-medium leading-none pixel-font">
                                                    {user?.name?.toUpperCase() || 'USER'}
                                                </p>
                                                <p className="text-xs leading-none text-muted-foreground pixel-font">
                                                    {user?.email?.toUpperCase() || ''}
                                                </p>
                                            </div>
                                        </DropdownMenuLabel>
                                        <DropdownMenuSeparator />
                                        <DropdownMenuItem asChild className="pixel-button pixel-corners-sm">
                                            <Link href="/profile" className="flex items-center pixel-font">
                                                <User className="mr-2 h-4 w-4" />
                                                <span>PROFILE</span>
                                            </Link>
                                        </DropdownMenuItem>
                                        <DropdownMenuItem asChild className="pixel-button pixel-corners-sm">
                                            <Link href="/settings" className="flex items-center pixel-font">
                                                <Settings className="mr-2 h-4 w-4" />
                                                <span>SETTINGS</span>
                                            </Link>
                                        </DropdownMenuItem>
                                        <DropdownMenuSeparator />
                                        <DropdownMenuItem
                                            onClick={() => logoutMutation.mutate()}
                                            className="pixel-button pixel-corners-sm cursor-pointer"
                                            disabled={logoutMutation.isPending}
                                        >
                                            <LogOut className="mr-2 h-4 w-4" />
                                            <span>{logoutMutation.isPending ? 'LOGGING OUT...' : 'LOGOUT'}</span>
                                        </DropdownMenuItem>
                                    </DropdownMenuContent>
                                </DropdownMenu>
                            </ClientOnly>
                        </div>
                    </SignedIn>
                    <SignedOut>
                        <div className="flex items-center space-x-2">
                            <Button
                                variant="ghost"
                                size="sm"
                                asChild
                                className="pixel-button pixel-corners pixel-font font-bold"
                            >
                                <Link href="/auth/sign-in">LOG IN</Link>
                            </Button>
                            <Button
                                size="sm"
                                asChild
                                className="bg-linear-to-r from-blue-500 to-blue-600 hover:from-blue-600 hover:to-blue-700 text-white pixel-button pixel-corners pixel-font font-bold"
                            >
                                <Link href="/auth/sign-up">SIGN UP</Link>
                            </Button>
                        </div>
                    </SignedOut>
                </div>
            </div>
        </header>
    )
}