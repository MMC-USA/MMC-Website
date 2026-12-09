import type { Metadata } from "next";
import { ContactForm } from "@/components/contact";
import { LinkedInIcon } from "@/components/ui";

import { JsonLd } from "@/components/JsonLd";
import { absoluteUrl, breadcrumbSchema, firm, pageMeta } from "@/lib/seo";

export const metadata: Metadata = pageMeta({
  title: "Contact",
  description: "Contact Mercurius Media Capital at info@mmc.us. Office: 100 Marine Parkway, Suite 175, Redwood City, CA 94065.",
  path: "/contact/",
});

export default function ContactPage() {
  return (
    <>
    <JsonLd
      data={[
        breadcrumbSchema([
          { name: "Home", path: "/" },
          { name: "Contact", path: "/contact/" },
        ]),
        {
          "@type": "ContactPage",
          name: "Contact Mercurius Media Capital",
          url: absoluteUrl("/contact/"),
          mainEntity: {
            "@type": "Organization",
            name: firm.name,
            email: firm.email,
            address: {
              "@type": "PostalAddress",
              streetAddress: firm.street,
              addressLocality: firm.city,
              addressRegion: firm.region,
              postalCode: firm.postalCode,
              addressCountry: firm.country,
            },
          },
        },
      ]}
    />
    <section className="relative isolate overflow-hidden bg-plum text-cream">
      <div className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_10%_0%,rgba(206,171,38,0.12),transparent_50%)]" />
      <div className="shell grid gap-16 pb-24 pt-36 md:pt-44 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <p className="eyebrow text-gold">Contact</p>
          <h1 className="display-1 mt-6">
            Let’s work
            <span className="block italic text-gold">together.</span>
          </h1>
          <p className="lead mt-8 max-w-md text-cream/70">
            Companies, media partners, and accredited investors each start in a different place. Tell us who you are, and the right person will reply.
          </p>
          <dl className="mt-14 space-y-8 border-t border-cream/15 pt-10">
            <div>
              <dt className="eyebrow text-cream/45">Email</dt>
              <dd className="mt-2">
                <a href="mailto:info@mmc.us" className="text-2xl font-medium tracking-[-0.01em] hover:text-gold">
                  info@mmc.us
                </a>
              </dd>
            </div>
            <div>
              <dt className="eyebrow text-cream/45">Office</dt>
              <dd className="mt-2 leading-relaxed text-cream/80">
                Mercurius Media Capital
                <br />
                100 Marine Parkway, Suite 175
                <br />
                Redwood City, CA 94065
              </dd>
            </div>
            <div>
              <dt className="eyebrow text-cream/45">Follow</dt>
              <dd className="mt-3">
                <a
                  href="https://www.linkedin.com/company/mercuriusventurecapital"
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-3 text-cream/80 hover:text-gold"
                >
                  <LinkedInIcon /> LinkedIn
                </a>
              </dd>
            </div>
          </dl>
        </div>
        <div className="bg-cream p-8 text-ink md:p-12 lg:col-span-7">
          <ContactForm />
        </div>
      </div>
    </section>
    </>
  );
}
