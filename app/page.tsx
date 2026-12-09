import Link from "next/link";
import { founders, portfolio, site, type PortfolioCompany } from "@/lib/content";
import { Arrow, GetInTouch, SectionHead } from "@/components/ui";
import { Endorsements, HeroBackdrop } from "@/components/home";
import { ModelSteps } from "@/components/ModelSteps";
import { Img } from "@/components/Img";
import { PartnerTile } from "@/components/PartnerTile";
import { contactMailto } from "@/lib/mailto";
import { JsonLd } from "@/components/JsonLd";
import { breadcrumbSchema, faqSchema, firmAnswers, pageMeta } from "@/lib/seo";

export const metadata = pageMeta({
  description: firmAnswers[0].a,
  path: "/",
});

const slides = [
  { src: "/media/stock/times-square-wide.jpg", company: "Out-of-home", note: "Times Square, New York" },
  { src: "/media/stock/stadium.jpg", company: "Live sports", note: "Stadium audiences" },
  { src: "/media/stock/broadcast-camera.jpg", company: "Broadcast", note: "Local and national news" },
  { src: "/media/stock/cinema.jpg", company: "Cinema", note: "On-screen advertising" },
];

const proof = [
  { value: "50+", label: "Media-for-equity deals" },
  { value: "$242M", label: "Media capital" },
  { value: "16", label: "Media and service partners" },
  { value: "45+", label: "Campaigns since inception" },
  { value: "20", label: "Year track record" },
];


const work = [
  { src: "/media/2025/06/21.jpeg", company: "Deskera", note: "Out-of-home", slug: "deskera", span: "md:col-span-7 md:row-span-2" },
  { src: "/media/2025/06/7.jpg", company: "Mode Mobile", note: "Transit", slug: "mode-mobile", span: "md:col-span-5" },
  { src: "/media/2025/06/20.jpeg", company: "Storybook", note: "Digital", slug: "storybook", span: "md:col-span-5" },
  { src: "/media/2025/06/29.jpg", company: "Captain Experiences", note: "Live sports", slug: "captain-experiences", span: "md:col-span-4" },
  { src: "/media/2025/06/5-1-scaled.jpg", company: "Groomie", note: "Brand", slug: "groomie", span: "md:col-span-4" },
  { src: "/media/2025/06/17.png", company: "reAlpha", note: "Brand", slug: "realpha-tech-corp", span: "md:col-span-4" },
];

const featuredSlugs = ["airtasker", "captain-experiences", "realpha-tech-corp"];

const compactLogos = new Set(["puroast-coffee", "storybook", "dermasensor-inc", "edly", "sell2rent", "instaservice"]);

const doors = [
  {
    intent: "company",
    title: "For companies",
    text: "You have a working product and traction, and you need scaled U.S. attention without spending your cash runway on it.",
    cta: "Raise media capital",
  },
  {
    intent: "partner",
    title: "For media partners",
    text: "You have premium inventory and want to own a share of the companies your audience helps build.",
    cta: "Join the media pool",
  },
  {
    intent: "investor",
    title: "For investors",
    text: "You are an accredited investor and want to understand the firm, the fund, and the portfolio.",
    cta: "Speak with the team",
  },
] as const;

const founderLines: Record<string, string> = {
  "piyush-puri": "President of The Times of India Group’s North America operations. Has led more than 40 media-for-equity investments.",
  "satyan-gajwani": "Chairman of Times Internet and a board member of The Times of India Group, reaching more than 550 million users.",
};

export default function HomePage() {
  const featured = featuredSlugs
    .map((slug) => portfolio.find((company) => company.slug === slug))
    .filter((company): company is PortfolioCompany => company != null);

  return (
    <>
      <section className="relative isolate flex min-h-[100svh] flex-col overflow-hidden text-cream">
        <HeroBackdrop slides={slides} />
        <div className="shell flex flex-1 flex-col justify-center pb-16 pt-36">
          <p className="eyebrow animate-fade-up text-gold">Media-for-equity investing</p>
          <h1 className="display-1 mt-6 max-w-4xl animate-fade-up [animation-delay:120ms]">
            Turning attention
            <span className="block italic text-gold">into ownership.</span>
          </h1>
          <p className="lead mt-8 max-w-xl animate-fade-up text-cream/80 [animation-delay:240ms]">
            We connect premium U.S. media distribution with high-potential companies through equity-aligned media investments.
          </p>
          <div className="mt-10 flex animate-fade-up flex-wrap items-center gap-4 [animation-delay:360ms]">
            <GetInTouch />
            <Link href="/model" className="btn btn-ghost-light">
              How the model works
            </Link>
          </div>
        </div>
        <div className="shell pb-10">
          <dl className="grid grid-cols-2 gap-x-6 gap-y-8 border-t border-cream/15 pt-8 md:grid-cols-5">
            {proof.map((item) => (
              <div key={item.label} className="flex flex-col-reverse">
                <dt className="mt-1 text-sm text-cream/60">{item.label}</dt>
                <dd className="stat text-4xl text-cream md:text-[2.75rem]">{item.value}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <section className="bg-cream py-24 md:py-32">
        <div className="shell grid gap-12 lg:grid-cols-12">
          <p className="eyebrow text-plum/55 lg:col-span-3">Who we are</p>
          <div className="lg:col-span-9">
            <p className="font-display text-3xl leading-[1.25] text-plum md:text-[2.75rem] md:leading-[1.2]">
              We operate at the intersection of media, capital, and company building. By structuring premium media distribution as growth capital, we give a select set of companies privileged access to scaled U.S. audiences
              <span className="text-plum/45"> — and our media partners own a share of the value their attention creates.</span>
            </p>
            <div className="mt-12 flex flex-wrap gap-x-10 gap-y-4">
              <Link href="/model" className="link-arrow text-plum">
                Read the model <Arrow />
              </Link>
              <Link href="/team" className="link-arrow text-plum">
                Meet the team <Arrow />
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="border-t border-plum/10 bg-white py-24 md:py-32">
        <div className="shell grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <p className="eyebrow text-plum/55">The firm</p>
            <h2 className="display-2 mt-4 text-plum">Media capital, defined.</h2>
          </div>
          <dl className="lg:col-span-8">
            {firmAnswers.map((item) => (
              <div key={item.q} className="border-t border-plum/15 py-8 first:border-t-0 first:pt-0">
                <dt className="title-sm text-plum">{item.q}</dt>
                <dd className="mt-3 max-w-2xl text-[17px] leading-relaxed text-ink/70">{item.a}</dd>
              </div>
            ))}
          </dl>
        </div>
        <JsonLd data={[faqSchema(firmAnswers), breadcrumbSchema([{ name: "Home", path: "/" }])]} />
      </section>

      <section className="border-t border-plum/10 bg-cream pb-24 md:pb-32">
        <div className="shell">
          <SectionHead className="pt-24 md:pt-32" eyebrow="The model" title={<>How media becomes capital.</>} />
          <ModelSteps />
        </div>
      </section>

      <section className="bg-plum py-24 text-cream md:py-32">
        <div className="shell">
          <SectionHead
            tone="dark"
            eyebrow="The work"
            title={<>Attention, at national scale.</>}
            lead="Placed inside top-tier sports, news, entertainment, and lifestyle programming — on screens, streets, and stadiums across the country."
          />
          <div className="mt-16 grid auto-rows-[260px] gap-4 md:grid-cols-12 md:auto-rows-[280px]">
            {work.map((item) => (
              <Link key={item.src} href={`/portfolio/${item.slug}`} className={`group relative overflow-hidden bg-plum-800 ${item.span}`}>
                <Img src={item.src} alt={`${item.company} campaign`} className="h-full w-full object-cover transition-transform duration-[1200ms] ease-out group-hover:scale-105" />
                <div className="absolute inset-0 bg-gradient-to-t from-plum-950/85 via-plum-950/10 to-transparent" />
                <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-4 p-6">
                  <div>
                    <p className="eyebrow text-gold">{item.note}</p>
                    <p className="display-3 mt-2">{item.company}</p>
                  </div>
                  <span className="flex h-10 w-10 items-center justify-center border border-cream/30 opacity-0 transition-opacity group-hover:opacity-100">
                    <Arrow />
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-cream py-24 md:py-32">
        <div className="shell">
          <SectionHead
            eyebrow="Portfolio"
            title={<>Brands we’ve backed.</>}
            lead="Twenty-seven companies across software, consumer, health, finance, and real estate — each with a product people use and a reason to reach America."
            action={
              <Link href="/portfolio" className="btn btn-ghost">
                View all companies <Arrow />
              </Link>
            }
          />
          <div className="mt-16 grid gap-8 md:grid-cols-3">
            {featured.map((company) => (
              <Link key={company.slug} href={`/portfolio/${company.slug}`} className="group block">
                <div className="overflow-hidden bg-cream-200">
                  <Img src={company.image} alt="" className="aspect-[4/3] w-full object-cover transition-transform duration-[1200ms] ease-out group-hover:scale-105" />
                </div>
                <div className="mt-6 flex items-start justify-between gap-6">
                  <div>
                    <h3 className="display-3 text-plum">{company.name.replace(" Tech Corp.", "")}</h3>
                    <p className="mt-3 leading-relaxed text-ink/65">{company.summary}</p>
                  </div>
                  <span className="mt-2 text-plum transition-transform group-hover:translate-x-1">
                    <Arrow />
                  </span>
                </div>
              </Link>
            ))}
          </div>

          <ul className="mt-20 grid grid-cols-2 border-l border-t border-plum/10 sm:grid-cols-3 lg:grid-cols-6">
            {portfolio.map((company) => (
              <li key={company.slug} className="border-b border-r border-plum/10">
                <Link
                  href={`/portfolio/${company.slug}`}
                  className="flex h-28 items-center justify-center px-6 opacity-70 grayscale transition duration-300 hover:bg-white hover:opacity-100 hover:grayscale-0"
                  title={company.name}
                >
                  {company.logo ? (
                    <Img
                      src={company.logo}
                      alt={company.name}
                      className={`max-w-[130px] object-contain ${compactLogos.has(company.slug) ? "max-h-14" : "max-h-9"}`}
                    />
                  ) : (
                    <span className="text-center text-[15px] font-semibold uppercase tracking-[0.12em] text-plum">{company.name}</span>
                  )}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="bg-white py-24 md:py-32">
        <div className="shell">
          <SectionHead
            eyebrow="Limited partners"
            title={<>Backed by the media America watches.</>}
            lead="Broadcast, streaming, cinema, and out-of-home partners contribute inventory to the pool — and share in the upside."
            action={
              <Link href="/partners" className="btn btn-ghost">
                Our partners <Arrow />
              </Link>
            }
          />
          <ul className="mt-16 grid gap-x-6 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
            {site.partners.map((partner) => (
              <PartnerTile key={partner.name} partner={partner} />
            ))}
          </ul>
        </div>
      </section>

      <section className="bg-plum py-24 text-cream md:py-32">
        <div className="shell">
          <Endorsements items={site.testimonials} />
          <p className="mt-16 max-w-3xl text-xs leading-relaxed text-cream/40">
            Past performance is not indicative of future results, and these testimonials may not be representative of any other portfolio company or investor experience.
          </p>
        </div>
      </section>

      <section className="bg-cream py-24 md:py-32">
        <div className="shell">
          <SectionHead
            eyebrow="Leadership"
            title={<>Founded by operators of media at scale.</>}
            action={
              <Link href="/team" className="btn btn-ghost">
                Full team <Arrow />
              </Link>
            }
          />
          <div className="mt-16 grid gap-10 md:grid-cols-2">
            {founders.map((person) => (
              <Link key={person.slug} href={`/team/${person.slug}`} className="group grid gap-8 sm:grid-cols-[minmax(0,240px)_1fr]">
                <div className="overflow-hidden bg-cream-200">
                  <Img src={person.image} alt={person.name} className="aspect-[4/5] w-full object-cover object-top transition-transform duration-[1200ms] group-hover:scale-105" />
                </div>
                <div className="flex flex-col justify-end">
                  <p className="eyebrow text-plum/55">{person.role}</p>
                  <h3 className="display-3 mt-3 text-plum">{person.name}</h3>
                  <p className="mt-4 leading-relaxed text-ink/65">{founderLines[person.slug] ?? person.summary}</p>
                  <span className="link-arrow mt-6 text-plum">
                    Read bio <Arrow />
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="border-t border-plum/10 bg-cream pb-24 md:pb-32">
        <div className="shell">
          <div className="grid gap-px border-b border-plum/10 bg-plum/10 md:grid-cols-3">
          {doors.map((door) => (
            <div key={door.intent} className="flex flex-col bg-cream p-8 pt-16 md:p-10 md:pt-20">
              <h3 className="display-3 text-plum">{door.title}</h3>
              <p className="mt-4 flex-1 leading-relaxed text-ink/65">{door.text}</p>
              <a href={contactMailto(door.intent)} className="link-arrow mt-10 text-plum">
                {door.cta} <Arrow />
              </a>
            </div>
          ))}
          </div>
        </div>
      </section>
    </>
  );
}
