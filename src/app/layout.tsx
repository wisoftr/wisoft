
import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { ThemeProvider } from "@/components/ThemeProvider";
import { LanguageProvider } from "@/contexts/LanguageContext";
import { Toaster } from "@/components/ui/toaster";
import ZoerCopilot from "@/components/ZoerCopilot";

import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Wisoft Tr - Full-Stack Digital Marketing & Web Development Agency",
  description: "Leading digital marketing and web development agency in Turkey. We provide SEO, PPC, web development, SaaS solutions, and conversion optimization services to help businesses grow online.",
  keywords: "digital marketing, web development, SEO, PPC, SaaS development, conversion optimization, Turkey",
  authors: [{ name: "Wisoft Tr" }],
  openGraph: {
    title: "Wisoft Tr - Full-Stack Digital Marketing & Web Development Agency",
    description: "Leading digital marketing and web development agency in Turkey. We provide comprehensive solutions to help businesses grow online.",
    type: "website",
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: "Wisoft Tr - Digital Marketing & Web Development",
    description: "Leading digital marketing and web development agency in Turkey.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        <ThemeProvider
          attribute="class"
          defaultTheme="system"
          enableSystem
          disableTransitionOnChange
        >
          <LanguageProvider>
            {children}
            <Toaster />
            <ZoerCopilot />
          </LanguageProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
