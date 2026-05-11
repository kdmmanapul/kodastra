import type { Metadata } from "next";
import { Space_Grotesk } from "next/font/google";
import "./globals.css";

const spaceGrotesk = Space_Grotesk({
  variable: "--font-space-grotesk",
  subsets: ["latin"],
  display: "swap",
  weight: ["300", "400", "500", "600", "700"],
});

export const metadata: Metadata = {
  title: "Kodastra | Intelligent Systems Studio",
  description:
    "Kodastra designs and engineers premium AI, software, and Web3 systems for teams building serious next-generation products.",
  keywords: ["AI Engineering", "Software Studio", "Web Applications", "System Architecture", "Web3 Development", "Enterprise Technology"],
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
  themeColor: "#171717",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className={`${spaceGrotesk.variable} antialiased bg-[#171717] text-[#F4F4F4]`}>
        {children}
      </body>
    </html>
  );
}
