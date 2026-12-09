import type { Metadata } from "next";
import { Inter, Newsreader } from "next/font/google";
import "./globals.css";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { ContactDialog, ContactProvider } from "@/components/contact";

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
  title: {
    default: "Mercurius Media Capital — Turning Attention Into Ownership",
    template: "%s — Mercurius Media Capital",
  },
  description:
    "Mercurius Media Capital connects media distribution with high-potential companies through equity-aligned media investments.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${sans.variable} ${display.variable}`}>
      <body>
        <ContactProvider>
          <a
            href="#content"
            className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[90] focus:bg-cream focus:px-4 focus:py-2 focus:text-plum"
          >
            Skip to content
          </a>
          <Header />
          <main id="content">{children}</main>
          <Footer />
          <ContactDialog />
        </ContactProvider>
      </body>
    </html>
  );
}
