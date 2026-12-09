import type { Metadata } from "next";
import { Inter, Newsreader } from "next/font/google";
import "./globals.css";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { JsonLd } from "@/components/JsonLd";
import { absoluteUrl, firmDescription, organizationSchema, siteOrigin } from "@/lib/seo";

const sans = Inter({
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap",
});

const display = Newsreader({
  subsets: ["latin"],
  style: ["normal", "italic"],
  axes: ["opsz"],
  variable: "--font-display",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(siteOrigin),
  title: {
    default: "Mercurius Media Capital — Media for Equity",
    template: "%s — Mercurius Media Capital",
  },
  description: firmDescription,
  applicationName: "Mercurius Media Capital",
  authors: [{ name: "Mercurius Media Capital", url: "/" }],
  creator: "Mercurius Media Capital",
  openGraph: {
    type: "website",
    siteName: "Mercurius Media Capital",
    locale: "en_US",
    description: firmDescription,
    url: absoluteUrl("/"),
  },
  twitter: { card: "summary_large_image", description: firmDescription },
  robots: { index: true, follow: true },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${sans.variable} ${display.variable}`}>
      <body>
        <JsonLd data={organizationSchema()} />
        <a
          href="#content"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[90] focus:bg-cream focus:px-4 focus:py-2 focus:text-plum"
        >
          Skip to content
        </a>
        <Header />
        <main id="content">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
