import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
  display: "swap",
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Kodastra | AI-Powered Software Agency",
  description: "We build cutting-edge software solutions with AI integration, modern web applications, and scalable platforms for startups and enterprises.",
  keywords: ["AI", "Software Development", "Web Applications", "Mobile Development", "Software Agency", "AI Integration"],
  authors: [{ name: "Kodastra" }],
  creator: "Kodastra",
  icons: {
    icon: [
      { url: "/images/logo.png", sizes: "32x32" },
      { url: "/images/logo.png", sizes: "16x16" }
    ],
    apple: { url: "/images/logo.png", sizes: "180x180" },
    shortcut: { url: "/images/logo.png" }
  },
};

export const viewport = {
  themeColor: "#0a0a0a",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased bg-[#0a0a0a] text-white`}
      >
        {children}
      </body>
    </html>
  );
}
