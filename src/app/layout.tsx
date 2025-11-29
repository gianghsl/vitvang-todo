import type { Metadata, Viewport } from "next";
import { ClerkProvider } from '@/components/auth/mock-clerk'
import { Providers } from "./providers";
import { Toaster } from "@/components/ui/sonner";
import "./globals.css";

export const metadata: Metadata = {
  title: "Vịt Vàng - Task & Finance Manager",
  description: "Quản lý công việc và tài chính cá nhân với Vịt Vàng",
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 1,
  userScalable: false,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <ClerkProvider>
      <html lang="en" suppressHydrationWarning>
        <body suppressHydrationWarning>
          <Providers>
            {children}
            <Toaster />
            {/* <AuthStatusIndicator /> */}
            {/* <StyleToggle /> */}
          </Providers>
        </body>
      </html>
    </ClerkProvider>
  );
}
