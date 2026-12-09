import type { Metadata } from "next";
import { portfolio } from "@/lib/content";
import { GetInTouch, PageHero } from "@/components/ui";
import { PortfolioIndex } from "@/components/Interactive";

import { JsonLd } from "@/components/JsonLd";
import { absoluteUrl, breadcrumbSchema, pageMeta } from "@/lib/seo";

export const metadata: Metadata = pageMeta({
  title: "Portfolio",
  description: "Companies backed by Mercurius Media Capital across software, consumer, health, climate, and real estate.",
  path: "/portfolio/",
});

export default function PortfolioPage() {
  return (
    <>
      <JsonLd
        data={[
          breadcrumbSchema([
            { name: "Home", path: "/" },
            { name: "Portfolio", path: "/portfolio/" },
          ]),
          {
            "@type": "ItemList",
            name: "Companies backed by Mercurius Media Capital",
            itemListElement: portfolio.map((company, index) => ({
              "@type": "ListItem",
              position: index + 1,
              name: company.name,
              url: absoluteUrl(`/portfolio/${company.slug}/`),
            })),
          },
        ]}
      />
      <PageHero
        eyebrow="Portfolio"
        title={
          <>
            Accelerating growth with
            <span className="block italic text-gold">strategic media.</span>
          </>
        }
        subtitle="We partner with ambitious founders building the next generation of standout brands — and amplify them through media, storytelling, and strategic support."
        image="/media/2025/06/21.jpeg"
      >
        <GetInTouch intent="company" label="Pitch your company" />
      </PageHero>
      <section className="bg-cream py-24 md:py-32">
        <div className="shell">
          <PortfolioIndex companies={portfolio} />
        </div>
      </section>
    </>
  );
}
