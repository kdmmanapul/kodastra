import type { Metadata, Viewport } from "next";
import Link from "next/link";
import { JetBrains_Mono, Space_Grotesk } from "next/font/google";
import JsonLd from "@/components/JsonLd";
import SectionLink from "@/components/SectionLink";
import { SERVICE_LIST } from "@/lib/services";
import { OG_BASE, SITE, TECHNOLOGIES } from "@/lib/site";
import { graph, organization, website } from "@/lib/schema";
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

/**
 * Site-wide defaults. Pages set their own canonical URL and openGraph -
 * nothing page-specific lives here, because children inherit whatever they
 * don't override. Icons, the OG image, robots.txt, sitemap.xml and the web
 * manifest come from file conventions in app/.
 */
export const metadata: Metadata = {
  metadataBase: new URL(SITE.url),
  title: { default: SITE.title, template: `%s | ${SITE.name}` },
  description: SITE.description,
  applicationName: SITE.name,
  keywords: [
    "software agency",
    "web development agency",
    ...SERVICE_LIST.map((s) => s.title),
    ...TECHNOLOGIES,
  ],
  authors: [{ name: SITE.name, url: SITE.url }],
  creator: SITE.name,
  publisher: SITE.name,
  category: "technology",
  formatDetection: { email: false, address: false, telephone: false },
  openGraph: { ...OG_BASE, title: SITE.title, description: SITE.description },
  // no title/description: X falls back to each page's og: tags
  twitter: { card: "summary_large_image" },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
};

export const viewport: Viewport = {
  themeColor: SITE.themeColor,
  colorScheme: "dark",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${grotesk.variable} ${jbmono.variable} antialiased`}>
      <body>
        <JsonLd data={graph(organization(), website())} />
        <nav
          aria-label="Primary"
          className="fixed inset-x-0 top-0 z-50 flex items-center justify-between px-[4vw] py-5 mix-blend-difference sm:py-6"
        >
          <SectionLink
            href="/"
            aria-label="Kodastra home"
            className="text-sm font-bold tracking-[0.24em] sm:text-base"
          >
            KODASTRA<b className="text-kvolt">.</b>
          </SectionLink>
          <div className="flex gap-4 text-[0.64rem] tracking-[0.14em] uppercase sm:gap-7 sm:text-[0.72rem] sm:tracking-[0.18em]">
            <SectionLink href="/work" className="opacity-70 transition hover:opacity-100">
              Work
            </SectionLink>
            <SectionLink href="/services" className="opacity-70 transition hover:opacity-100">
              Services
            </SectionLink>
            <SectionLink href="/contact" className="opacity-70 transition hover:opacity-100">
              Contact
            </SectionLink>
          </div>
        </nav>

        {children}

        <footer className="flex flex-wrap justify-between gap-4 border-t border-kline px-[4vw] py-9 text-[0.7rem] tracking-[0.16em] text-kdim uppercase">
          <span>
            © 2026 <b className="font-normal text-kvolt">KODASTRA</b>. A studio with a long build
            log.
          </span>
          <Link href="/sprint" className="group transition hover:text-kink">
            Always building something.{" "}
            <b className="font-normal whitespace-nowrap text-kvolt">
              Let&apos;s build yours{" "}
              <span className="inline-block transition-transform group-hover:translate-x-1">
                →
              </span>
            </b>
          </Link>
        </footer>
      </body>
    </html>
  );
}
