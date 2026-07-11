import type { Metadata } from "next";
import Link from "next/link";
import { JetBrains_Mono, Space_Grotesk } from "next/font/google";
import "./globals.css";

const grotesk = Space_Grotesk({
  variable: "--font-grotesk",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
});

const jbmono = JetBrains_Mono({
  variable: "--font-jbmono",
  subsets: ["latin"],
  weight: ["400", "500"],
});

export const metadata: Metadata = {
  title: "KODASTRA — Work Index",
  description:
    "The Kodastra project index — AI platforms, SaaS, 3D experiences and JavaScript games, designed and engineered end-to-end.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${grotesk.variable} ${jbmono.variable} antialiased`}>
      <body>
        <nav className="fixed inset-x-0 top-0 z-50 flex items-center justify-between px-[4vw] py-5 mix-blend-difference sm:py-6">
          <Link href="/" className="text-sm font-bold tracking-[0.24em] sm:text-base">
            KODASTRA<b className="text-kvolt">.</b>
          </Link>
          <div className="flex gap-4 text-[0.64rem] tracking-[0.14em] uppercase sm:gap-7 sm:text-[0.72rem] sm:tracking-[0.18em]">
            <Link href="/#work" className="opacity-70 transition hover:opacity-100">
              Work
            </Link>
            <Link href="/#caps" className="opacity-70 transition hover:opacity-100">
              Services
            </Link>
            <Link href="/#contact" className="opacity-70 transition hover:opacity-100">
              Contact
            </Link>
          </div>
        </nav>

        {children}

        <footer className="flex flex-wrap justify-between gap-4 border-t border-kline px-[4vw] py-9 text-[0.7rem] tracking-[0.16em] text-kdim uppercase">
          <span>
            © 2026 <b className="font-normal text-kvolt">KODASTRA</b> — All concepts designed
            &amp; engineered in-house
          </span>
          <span>
            Built with <b className="font-normal text-kvolt">Next.js 16</b> — App Router edition
          </span>
        </footer>
      </body>
    </html>
  );
}
