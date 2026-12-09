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
        subtitle="Broadcast, streaming, cinema, out-of-home, digital, and social partners contribute inventory to the MMC pool — and participate in the value it creates. The network reaches 150 million U.S. adults."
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
          <div className="mt-20 grid gap-10 border-t border-plum pt-12 lg:grid-cols-12">
            <p className="eyebrow text-plum/55 lg:col-span-3">Also in the pool</p>
            <div className="space-y-5 text-lg leading-relaxed text-ink/75 lg:col-span-8">
              <p>
                Limited partners named by the firm also include A+E Global Media and Entrepreneur, alongside Sinclair, TelevisaUnivision, National CineMedia, Atmosphere TV, and Willow TV. Sixteen media and service partners have committed $242 million in media capital.
              </p>
              <p>
                At the 2026 summit, a media panel moderated by Victor Garcia of TelevisaUnivision brought together Andrew Schnell of Sinclair, Mike Rosen of NCM, Sidharth Malhotra of Snap, and Sharon Rechter of First Media US. The question they took up was who captures the value of attention as audiences split across broadcast, cinema, digital, and social.
              </p>
              <p>
                MMC is extending the pool to service partners. Media companies and service providers can reach Investor Relations at{" "}
                <a href="mailto:Devesh@mmc.us" className="text-plum underline decoration-plum/30 underline-offset-4">
                  Devesh@mmc.us
                </a>
                .
              </p>
            </div>
          </div>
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
