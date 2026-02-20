"use client";

import { ResumeProvider } from "@/context/resume-context";
import { SiteHeader } from "@/components/site-header";
import { Inter, Playfair_Display } from "next/font/google";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

const playfair = Playfair_Display({
  variable: "--font-serif",
  subsets: ["latin"],
});

import { ToastProvider } from "@/components/ui/toaster";

// ... constants ...

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${inter.variable} ${playfair.variable} antialiased min-h-screen bg-background font-sans`}>
        <ResumeProvider>
          <ToastProvider>
            <div className="relative flex min-h-screen flex-col">
              <SiteHeader />
              <main className="flex-1">{children}</main>
            </div>
          </ToastProvider>
        </ResumeProvider>
      </body>
    </html>
  );
}
