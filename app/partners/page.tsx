import type { Metadata } from "next";
import { site } from "@/lib/content";
import { GetInTouch, PageHero, SectionHead } from "@/components/ui";
import { Img } from "@/components/Img";
import { PartnerTile } from "@/components/PartnerTile";

import { JsonLd } from "@/components/JsonLd";
import { breadcrumbSchema, pageMeta } from "@/lib/seo";

export const metadata: Metadata = pageMeta({
  title: "Limited Partners",
  description: "Media and service partners behind Mercurius Media Capital, including Sinclair, TelevisaUnivision, A+E Global Media, National CineMedia, Atmosphere TV, Willow TV, and Entrepreneur.",
  path: "/partners/",
});

export default function PartnersPage() {
  const atmosphere = site.testimonials.find((item) => item.name === "Blake Sabatinelli");

  return (
    <>
      <JsonLd
        data={[
          breadcrumbSchema([
            { name: "Home", path: "/" },
            { name: "Limited Partners", path: "/partners/" },
          ]),
          {
            "@type": "ItemList",
            name: "MMC media partners",
            itemListElement: site.partners.map((partner, index) => ({
              "@type": "ListItem",
              position: index + 1,
              name: partner.name,
              description: partner.description,
            })),
          },
        ]}
      />
      <PageHero
        eyebrow="Limited partners"
        title={
          <>
            The media behind
            <span className="block italic text-gold">the model.</span>
          </>
        }
        subtitle="Broadcast, streaming, cinema, and out-of-home companies contribute premium inventory to the MMC pool — and participate in the value it creates."
        image="/media/stock/stadium-bowl.jpg"
      >
        <GetInTouch intent="partner" label="Become a partner" />
      </PageHero>

      <section className="bg-cream py-24 md:py-32">
        <div className="shell">
          <SectionHead eyebrow="Our partners" title={<>Reach across every screen.</>} />
          <ul className="mt-16 grid gap-x-8 gap-y-14 md:grid-cols-2">
            {site.partners.map((partner) => (
              <PartnerTile key={partner.name} partner={partner} />
            ))}
          </ul>
        </div>
      </section>

      {atmosphere ? (
        <section className="bg-plum py-24 text-cream md:py-32">
          <figure className="shell max-w-5xl">
            <span className="font-display text-7xl leading-none text-gold" aria-hidden>
              “
            </span>
            <blockquote className="-mt-4 font-display text-3xl leading-snug md:text-[2.5rem] md:leading-[1.25]">{atmosphere.quote}</blockquote>
            <figcaption className="mt-10 flex items-center gap-4 border-t border-cream/10 pt-8">
              <Img src={atmosphere.image} alt="" className="h-14 w-14 object-cover" />
              <span>
                <span className="block font-medium">{atmosphere.name}</span>
                <span className="block text-sm text-cream/60">{atmosphere.role}</span>
              </span>
            </figcaption>
          </figure>
        </section>
      ) : null}
    </>
  );
}
