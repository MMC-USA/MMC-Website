import type { Metadata } from "next";
import { site } from "@/lib/content";
import { PageHero } from "@/components/ui";

import { JsonLd } from "@/components/JsonLd";
import { breadcrumbSchema, pageMeta } from "@/lib/seo";

export const metadata: Metadata = pageMeta({
  title: "Disclaimer",
  description: "Disclosures for Mercurius Media Capital. Past performance is not indicative of future results.",
  path: "/disclaimer/",
});

export default function DisclaimerPage() {
  const copy = site.disclaimer;
  const [first, ...others] = copy.paragraphs;
  const risksAt = others.findIndex((paragraph) => paragraph.endsWith("including:"));

  return (
    <>
      <JsonLd
        data={breadcrumbSchema([
          { name: "Home", path: "/" },
          { name: "Disclaimer", path: "/disclaimer/" },
        ])}
      />
      <PageHero eyebrow="Legal" title="Website disclaimer" subtitle={copy.intro} />
      <section className="bg-cream py-24 md:py-32">
        <div className="shell grid gap-12 lg:grid-cols-12">
          <p className="eyebrow text-plum/55 lg:col-span-3">Important information</p>
          <div className="prose-mmc max-w-3xl text-[17px] leading-relaxed text-ink/75 lg:col-span-8">
            <p className="font-display text-[1.75rem] leading-snug tracking-[-0.015em] text-plum">{first}</p>
            {others.map((paragraph, i) => (
              <div key={paragraph.slice(0, 48)}>
                <p className="mt-5">{paragraph}</p>
                {i === risksAt ? (
                  <ul className="mt-5 space-y-3 border-l border-gold-600 pl-6">
                    {copy.bullets.map((item) => (
                      <li key={item.slice(0, 48)}>{item}</li>
                    ))}
                  </ul>
                ) : null}
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
