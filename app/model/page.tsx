import type { Metadata } from "next";
import Link from "next/link";
import { site } from "@/lib/content";
import { Arrow, GetInTouch, PageHero, SectionHead } from "@/components/ui";
import { Faq } from "@/components/Interactive";
import { asset } from "@/lib/asset";
import { JsonLd } from "@/components/JsonLd";
import { breadcrumbSchema, faqSchema, pageMeta } from "@/lib/seo";

export const metadata: Metadata = pageMeta({
  title: "The Model",
  description:
    "How Mercurius Media Capital turns media inventory into equity: media capital versus a cash round, what MMC looks for, and the U.S. media footprint.",
  path: "/model/",
});

const faqs = [
  {
    q: "Is Mercurius Media Capital changing its name?",
    a: ["Yes. Mercurius Media Capital is rebranding to Mercurius Venture Capital. This website remains MMC. mercurius.vc will be available early next year."],
  },
  {
    q: "What is media capital?",
    a: ["We term the media inventory exchanged for equity between media companies and startups “media capital.”"],
  },
  {
    q: "How is media capital different from a venture round?",
    a: [
      "In a traditional round, a company raises cash in exchange for equity. That cash then funds payroll, technology, and marketing.",
      "In a media capital round, a company raises media assets in exchange for equity. Its cash runway stays intact, and the media goes directly to work on growth.",
    ],
  },
  {
    q: "Why raise from a pool of media investors?",
    a: ["A pool of media assets gives a company wide distribution and lets it run targeted campaigns across many audiences at once."],
  },
  {
    q: "Do you work with other media partners?",
    a: ["Yes. Media companies and service providers can join the pool. Investor Relations is at Devesh@mmc.us."],
  },
  {
    q: "What is services for equity?",
    a: ["MMC is extending media for equity so service partners can join the fund. Portfolio companies then draw on a wider network of growth resources, and those partners share in the value they help create."],
  },
  {
    q: "How do we reach you?",
    a: ["Write to info@mmc.us. Companies, media partners, and accredited investors each get a reply from the right person."],
  },
];

const compare = [
  { label: "What the company gives", cash: "Equity", media: "Equity" },
  { label: "What it receives", cash: "Cash", media: "Premium national media inventory" },
  { label: "Effect on runway", cash: "Marketing spend draws it down", media: "Cash runway stays intact" },
  { label: "Investor’s incentive", cash: "Financial return", media: "Return driven by the attention it supplies" },
];

const offers = [
  "National and local news, entertainment, and sports programming",
  "150+ owned and affiliate networks reaching 100+ markets",
  "6,000+ out-of-home locations, 1,400 theaters, and 18,100+ screens",
  "National and hyperlocal campaigns, promotions, and sponsored content",
  "Brand integrations and product placement",
  "Digital formats across video, display, and in-game",
];

export default function ModelPage() {
  return (
    <>
      <JsonLd
        data={[
          faqSchema(faqs.map((item) => ({ q: item.q, a: item.a.join(" ") }))),
          breadcrumbSchema([
            { name: "Home", path: "/" },
            { name: "The Model", path: "/model/" },
          ]),
        ]}
      />
      <PageHero
        eyebrow="The model"
        title={
          <>
            Media, structured
            <span className="block italic text-gold">as capital.</span>
          </>
        }
        subtitle="Mercurius Media Capital brings the media-for-equity model to the United States: premium distribution in exchange for equity, for companies ready to build a brand."
        image="/media/stock/broadcast-camera.jpg"
      >
        <GetInTouch />
      </PageHero>

      <section className="bg-cream py-24 md:py-32">
        <div className="shell grid gap-12 lg:grid-cols-12">
          <p className="eyebrow text-plum/55 lg:col-span-3">Origins</p>
          <div className="space-y-6 text-lg leading-relaxed text-ink/75 lg:col-span-8">
            <p className="font-display text-3xl leading-snug text-plum md:text-4xl">
              The media-for-equity model has fueled business expansion for more than two decades, particularly in India. We built MMC to bring it to America.
            </p>
            <p>
              Founded in 2023 by Satyan Gajwani and Piyush Puri, MMC connects U.S. media companies with high-growth businesses that need distribution. Satyan, Chairman of Times Internet and a board member of The Times of India Group, has been central to media-capital investments in companies including Uber, Airbnb, and Coursera as they grew in India.
            </p>
            <p>
              Piyush Puri, CFA, President of The Times of India Group’s North America operations, has led more than 40 media-for-equity investments. Together, the founders have been part of more than 50 deals, and built a pooled media investment platform that aligns media companies with the businesses they help grow.
            </p>
            <p>
              At the 2026 MMC Summit in Half Moon Bay, Piyush described the bet the two made when they started the firm: as building a product gets easier, getting found and trusted gets harder. More than 100 people from over 60 companies met around the theme “Turning Attention into Distribution.” MMC is now extending the same idea beyond media, bringing service partners into the fund so portfolio companies can draw on a wider set of growth resources.
            </p>
          </div>
        </div>
      </section>

      <section className="bg-white py-24 md:py-32">
        <div className="shell">
          <SectionHead eyebrow="The difference" title={<>Cash round versus media round.</>} />
          <div className="mt-16 overflow-x-auto">
            <table className="w-full min-w-[640px] border-collapse text-left">
              <thead>
                <tr className="border-b border-plum">
                  <th className="w-1/3 py-4 pr-6 font-normal" />
                  <th className="py-4 pr-6 eyebrow text-plum/55">Venture round</th>
                  <th className="py-4 eyebrow text-gold-600">Media capital round</th>
                </tr>
              </thead>
              <tbody>
                {compare.map((row) => (
                  <tr key={row.label} className="border-b border-plum/10">
                    <th className="title-sm py-6 pr-6 align-top text-plum">{row.label}</th>
                    <td className="py-6 pr-6 align-top text-ink/60">{row.cash}</td>
                    <td className="py-6 align-top text-ink">{row.media}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      <section className="bg-plum py-24 text-cream md:py-32">
        <div className="shell">
          <SectionHead tone="dark" eyebrow="What a company receives" title={<>More than airtime.</>} />
          <div className="mt-16 grid gap-px bg-cream/10 md:grid-cols-3">
            {site.services.map((service, index) => (
              <article key={service.title} className="bg-plum p-8 md:p-10">
                <span className="index-label text-gold">{`0${index + 1}`}</span>
                <h3 className="display-3 mt-12">{service.title}</h3>
                <p className="mt-4 leading-relaxed text-cream/65">{service.text}</p>
              </article>
            ))}
          </div>
          <div className="mt-20 grid gap-12 lg:grid-cols-12">
            <h3 className="display-3 lg:col-span-4">The media universe</h3>
            <ul className="grid gap-x-10 sm:grid-cols-2 lg:col-span-8">
              {offers.map((item) => (
                <li key={item} className="border-t border-cream/15 py-5 text-cream/80">
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section className="bg-cream py-24 md:py-32">
        <div className="shell">
          <SectionHead
            eyebrow="Investment criteria"
            title={<>What we look for.</>}
            lead="Criteria are illustrative and vary from deal to deal."
          />
          <ol className="mt-16 border-t border-plum">
            {site.criteria.map((item, index) => (
              <li key={item.title} className="grid gap-3 border-b border-plum/10 py-8 md:grid-cols-12 md:items-baseline">
                <span className="index-label pt-1.5 text-gold-600 md:col-span-1">{`0${index + 1}`}</span>
                <h3 className="display-3 text-plum md:col-span-5">{item.title}</h3>
                <p className="text-lg text-ink/70 md:col-span-6">{item.text.replace("*", "")}</p>
              </li>
            ))}
          </ol>
          <p className="mt-6 text-sm text-ink/50">Bootstrapped and self-sustaining companies are also considered.</p>
        </div>
      </section>

      <section className="bg-white py-24 md:py-32">
        <div className="shell grid items-center gap-16 lg:grid-cols-2">
          <div>
            <p className="eyebrow text-plum/55">The name</p>
            <h2 className="display-2 mt-5">
              Why Mercurius?
            </h2>
            <div className="mt-8 space-y-5 text-lg leading-relaxed text-ink/70">
              <p>Mercurius is the Latin name for the planet Mercury — closest to the sun, a symbol of light and wisdom — and for the messenger of the Roman gods.</p>
              <p>For us it describes a firm that is intelligent, agile, and efficient, and that helps companies set themselves apart.</p>
            </div>
          </div>
          <video className="aspect-video w-full bg-plum object-cover" autoPlay muted loop playsInline src={asset(site.aboutVideo)} aria-label="Mercurius Media Capital brand film" />
        </div>
      </section>

      <section className="bg-plum py-24 text-cream md:py-32">
        <div className="shell">
          <SectionHead tone="dark" eyebrow="The record" title={<>Global media-for-equity expertise.</>} />
          <dl className="mt-16 grid grid-cols-2 gap-px bg-cream/10 md:grid-cols-4">
            {site.stats.map((stat) => (
              <div key={stat.label} className="flex flex-col-reverse bg-plum p-8">
                <dt className="mt-2 text-sm text-cream/55">{stat.label}</dt>
                <dd className="stat text-5xl md:text-[3.5rem]">{stat.value}</dd>
              </div>
            ))}
            <div className="flex flex-col justify-end bg-plum p-8">
              <Link href="/portfolio" className="link-arrow text-gold">
                See the portfolio <Arrow />
              </Link>
            </div>
          </dl>
        </div>
      </section>

      <section className="bg-cream py-24 md:py-32">
        <div className="shell grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <p className="eyebrow text-plum/55">FAQ</p>
            <h2 className="display-2 mt-5">Questions.</h2>
          </div>
          <div className="lg:col-span-8">
            <Faq items={faqs} />
          </div>
        </div>
      </section>
    </>
  );
}
