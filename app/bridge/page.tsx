import type { Metadata } from "next";
import Link from "next/link";
import { portfolio, site, type PortfolioCompany } from "@/lib/content";
import { Arrow, GetInTouch, PageHero, SectionHead } from "@/components/ui";
import { Img } from "@/components/Img";

import { JsonLd } from "@/components/JsonLd";
import { breadcrumbSchema, pageMeta } from "@/lib/seo";

export const metadata: Metadata = pageMeta({
  title: "Mercurius Bridge",
  description: "Mercurius Bridge helps global companies with traction at home enter the United States with media capital and a local network.",
  path: "/bridge/",
});

const pillars = [
  {
    title: "A strategic partner",
    text: "Success in the U.S. takes more than a product. The market is full of opportunity, and also competitive and nuanced. Bridge gives companies a partner who knows it.",
  },
  {
    title: "Premium media inventory",
    text: "Reach a national audience alongside premium sports, entertainment, and news programming through MMC’s media partners.",
  },
  {
    title: "A local ecosystem",
    text: "Access to U.S. service providers and venture partners who help companies land, hire, and grow.",
  },
];

const regions = ["United Kingdom", "Australia", "Canada", "Israel", "India", "Singapore"];

const offers = [
  "National and local news, entertainment, and sports programming",
  "150+ owned and affiliate networks reaching 100+ markets",
  "6,000+ out-of-home locations, 1,400 theaters, and 18,100+ screens",
  "National and hyperlocal campaigns, promotions, and sponsored content",
  "Brand integrations and product placement",
  "Digital formats across video, display, and in-game",
];

const thesis = [
  { group: "Core requirements", items: ["A fully functioning product with demonstrated traction", "Series A or later, or bootstrapped and self-sustaining", "A strategic need for marketing and brand building"] },
  { group: "Qualitative signals", items: ["Tech-enabled or game-changing innovation", "Building awareness of a new behavior"] },
];

export default function BridgePage() {
  const featured = ["airtasker", "deskera", "edly"]
    .map((slug) => portfolio.find((company) => company.slug === slug))
    .filter((company): company is PortfolioCompany => company != null);
  const voices = site.testimonials.filter((item) => item.kind === "Venture Partner");

  return (
    <>
      <JsonLd
        data={breadcrumbSchema([
          { name: "Home", path: "/" },
          { name: "Mercurius Bridge", path: "/bridge/" },
        ])}
      />
      <PageHero
        eyebrow="A Mercurius Media Capital initiative"
        title={
          <>
            Mercurius
            <span className="block italic text-gold">Bridge.</span>
          </>
        }
        subtitle="A path into the United States for global companies with real traction at home — media capital, plus a local network to land and scale."
        image="/media/2025/06/391-1.jpg"
      >
        <GetInTouch subject="Applying to Mercurius Bridge" label="Apply to Bridge" />
      </PageHero>

      <section className="bg-cream py-24 md:py-32">
        <div className="shell">
          <SectionHead eyebrow="What Bridge offers" title={<>Entering America, with leverage.</>} />
          <div className="mt-16 grid gap-px border border-plum/10 bg-plum/10 md:grid-cols-3">
            {pillars.map((pillar, index) => (
              <article key={pillar.title} className="bg-cream p-8 md:p-10">
                <span className="index-label text-gold-600">{`0${index + 1}`}</span>
                <h3 className="display-3 mt-12 text-plum">{pillar.title}</h3>
                <p className="mt-4 leading-relaxed text-ink/65">{pillar.text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-plum py-24 text-cream md:py-32">
        <div className="shell grid gap-16 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <p className="eyebrow text-gold">Venture partners</p>
            <h2 className="display-2 mt-5">
              A network across six markets.
            </h2>
            <p className="lead mt-6 text-cream/70">
              Venture partners in six countries source companies and guide their U.S. entry.
            </p>
          </div>
          <ul className="grid grid-cols-2 gap-px self-end bg-cream/10 lg:col-span-7">
            {regions.map((region) => (
              <li key={region} className="display-3 bg-plum py-6 pr-6">
                {region}
              </li>
            ))}
          </ul>
        </div>
        {voices.length ? (
          <div className="shell mt-20 grid gap-10 md:grid-cols-2">
            {voices.map((voice) => (
              <figure key={voice.name} className="border-t border-cream/15 pt-8">
                <blockquote className="font-display text-2xl leading-snug">“{voice.quote}”</blockquote>
                <figcaption className="mt-8 flex items-center gap-4">
                  <Img src={voice.image} alt="" className="h-12 w-12 object-cover" />
                  <span>
                    <span className="block font-medium">{voice.name}</span>
                    <span className="block text-sm text-cream/55">{voice.role}</span>
                  </span>
                </figcaption>
              </figure>
            ))}
          </div>
        ) : null}
      </section>

      <section className="bg-cream py-24 md:py-32">
        <div className="shell grid gap-16 lg:grid-cols-2">
          <div>
            <p className="eyebrow text-plum/55">Investment thesis</p>
            <h2 className="display-2 mt-5">Who it’s for.</h2>
            {thesis.map((block) => (
              <div key={block.group} className="mt-12">
                <h3 className="eyebrow text-gold-600">{block.group}</h3>
                <ul className="mt-4 border-t border-plum">
                  {block.items.map((item) => (
                    <li key={item} className="border-b border-plum/10 py-5 text-lg text-ink/80">
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
            <p className="mt-6 text-sm text-ink/50">Illustrative; criteria vary from deal to deal.</p>
          </div>
          <div>
            <p className="eyebrow text-plum/55">Media offerings</p>
            <h2 className="display-2 mt-5">What you can activate.</h2>
            <p className="mt-6 text-lg text-ink/70">Our brand strategy team builds a targeted media plan from:</p>
            <ul className="mt-8 border-t border-plum">
              {offers.map((item) => (
                <li key={item} className="border-b border-plum/10 py-5 text-lg text-ink/80">
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section className="border-t border-plum/10 bg-cream py-24 md:py-32">
        <div className="shell">
          <SectionHead
            eyebrow="Portfolio"
            title={<>Companies scaling in America.</>}
            action={
              <Link href="/portfolio" className="btn btn-ghost">
                Full portfolio <Arrow />
              </Link>
            }
          />
          <div className="mt-16 grid gap-8 md:grid-cols-3">
            {featured.map((company) => (
              <Link key={company.slug} href={`/portfolio/${company.slug}`} className="group block">
                <div className="overflow-hidden bg-cream-200">
                  <Img src={company.image} alt="" className="aspect-[4/3] w-full object-cover transition-transform duration-[1200ms] group-hover:scale-105" />
                </div>
                <h3 className="display-3 mt-6 text-plum">{company.name}</h3>
                <p className="mt-3 leading-relaxed text-ink/65">{company.summary}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
