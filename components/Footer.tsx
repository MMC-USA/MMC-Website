import Link from "next/link";
import { site } from "@/lib/content";
import { Arrow, LinkedInIcon } from "./ui";
import { Img } from "@/components/Img";
import { contactMailto, mailto } from "@/lib/mailto";

const columns = [
  {
    title: "Firm",
    links: [
      { href: "/model", label: "The Model" },
      { href: "/team", label: "Team" },
      { href: "/partners", label: "Limited Partners" },
      { href: "/careers", label: "Careers" },
    ],
  },
  {
    title: "Work",
    links: [
      { href: "/portfolio", label: "Portfolio" },
      { href: "/bridge", label: "Mercurius Bridge" },
      { href: "/news", label: "Insights" },
      { href: "mailto:info@mmc.us", label: "Contact" },
    ],
  },
];

export function Footer() {
  return (
    <footer className="bg-plum-950 text-cream">
      <div className="shell border-b border-cream/10 py-20 md:py-24">
        <div className="flex flex-col gap-10 md:flex-row md:items-end md:justify-between">
          <h2 className="display-2 max-w-2xl">
            Let’s build something
            <span className="text-cream/45"> worth owning.</span>
          </h2>
          <a href={contactMailto()} className="btn btn-gold self-start md:self-auto">
            Start a conversation <Arrow />
          </a>
        </div>
      </div>

      <div className="shell grid gap-12 py-16 md:grid-cols-12">
        <div className="md:col-span-5">
          <Img src={site.logoLight} alt="Mercurius Media Capital" className="h-10 w-auto" />
          <p className="mt-6 max-w-sm leading-relaxed text-cream/60">
            Equity-aligned media investment for growth-stage companies, backed by premium U.S. media partners.
          </p>
        </div>
        {columns.map((column) => (
          <div key={column.title} className="md:col-span-2">
            <p className="eyebrow text-cream/40">{column.title}</p>
            <ul className="mt-5 space-y-3">
              {column.links.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className="text-cream/80 transition-colors hover:text-gold">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        ))}
        <div className="md:col-span-3">
          <p className="eyebrow text-cream/40">Office</p>
          <address className="mt-5 not-italic leading-relaxed text-cream/80">
            100 Marine Parkway, Suite 175
            <br />
            Redwood City, CA 94065
          </address>
          <a href={mailto()} className="mt-4 block text-cream hover:text-gold">
            info@mmc.us
          </a>
          <a
            href="https://www.linkedin.com/company/mercuriusventurecapital"
            target="_blank"
            rel="noreferrer"
            className="mt-6 inline-flex h-10 w-10 items-center justify-center border border-cream/20 text-cream/80 transition-colors hover:border-gold hover:text-gold"
            aria-label="Mercurius Media Capital on LinkedIn"
          >
            <LinkedInIcon />
          </a>
        </div>
      </div>

      <div className="shell flex flex-col gap-3 border-t border-cream/10 py-8 text-sm text-cream/45 md:flex-row md:items-center md:justify-between">
        <p>© 2026 Mercurius Media Capital. All rights reserved.</p>
        <Link href="/disclaimer" className="hover:text-cream">
          Disclaimer
        </Link>
      </div>
    </footer>
  );
}
