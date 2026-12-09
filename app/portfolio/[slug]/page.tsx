import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { companyBySlug, news, portfolio, type PortfolioCompany } from "@/lib/content";
import { Arrow, ExternalArrow, GetInTouch, LinkedInIcon } from "@/components/ui";
import { Img } from "@/components/Img";
import { JsonLd } from "@/components/JsonLd";
import { absoluteUrl, breadcrumbSchema, pageMeta } from "@/lib/seo";

export function generateStaticParams() {
  return portfolio.map((company) => ({ slug: company.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const company = companyBySlug(slug);
  if (!company) return { title: "Portfolio" };
  return pageMeta({
    title: company.name,
    description: company.summary,
    path: `/portfolio/${company.slug}/`,
  });
}

function coverageFor(company: PortfolioCompany) {
  const key = company.name.replace(/,?\s*(inc\.?|corp\.?|tech corp\.?|technologies)$/i, "").trim().toLowerCase();
  if (key.length < 4) return [];
  return news.filter((item) => item.title.toLowerCase().includes(key));
}

function hostOf(url: string) {
  try {
    return new URL(url).hostname.replace(/^www\./, "");
  } catch {
    return url;
  }
}

export default async function CompanyPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const company = companyBySlug(slug);
  if (!company) notFound();

  const coverage = coverageFor(company);
  const index = portfolio.findIndex((item) => item.slug === company.slug);
  const next = portfolio[(index + 1) % portfolio.length];
  const paragraphs = company.description.length ? company.description : [company.summary];

  return (
    <>
      <JsonLd
        data={[
          breadcrumbSchema([
            { name: "Home", path: "/" },
            { name: "Portfolio", path: "/portfolio/" },
            { name: company.name, path: `/portfolio/${company.slug}/` },
          ]),
          {
            "@type": "Organization",
            name: company.name,
            description: company.summary,
            url: company.website || absoluteUrl(`/portfolio/${company.slug}/`),
            image: absoluteUrl(company.image),
          },
        ]}
      />
      <section className="bg-plum text-cream">
        <div className="shell grid gap-12 pb-20 pt-36 md:pt-44 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-6">
            <Link href="/portfolio" className="link-arrow text-cream/60 hover:text-cream">
              <span className="rotate-180">
                <Arrow />
              </span>
              Portfolio
            </Link>
            <p className="eyebrow mt-12 text-gold">Portfolio company</p>
            <h1 className={`mt-5 break-words ${company.name.length > 18 ? "display-2" : "display-1"}`}>{company.name}</h1>
            <p className="lead mt-6 max-w-lg text-cream/75">{company.summary}</p>
          </div>
          <div className="lg:col-span-6">
            <div className="overflow-hidden bg-plum-800">
              <Img src={company.image} alt={company.name} className="aspect-[4/3] w-full object-cover" />
            </div>
          </div>
        </div>
      </section>

      <section className="bg-cream pb-24 pt-20 md:pb-32">
        <div className="shell grid gap-16 lg:grid-cols-12">
          <aside className="lg:col-span-4">
            {company.logo ? (
              <div className="flex h-24 items-center bg-white px-8">
                <Img src={company.logo} alt={`${company.name} logo`} className="max-h-10 max-w-[180px] object-contain" />
              </div>
            ) : null}
            <dl className="mt-8 border-t border-plum">
              {company.meta ? (
                <div className="flex justify-between gap-6 border-b border-plum/10 py-4">
                  <dt className="text-ink/55">Milestone</dt>
                  <dd className="text-right text-plum">{company.meta}</dd>
                </div>
              ) : null}
              {company.website ? (
                <div className="flex justify-between gap-6 border-b border-plum/10 py-4">
                  <dt className="text-ink/55">Website</dt>
                  <dd>
                    <a href={company.website} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 text-plum hover:underline">
                      {hostOf(company.website)} <ExternalArrow />
                    </a>
                  </dd>
                </div>
              ) : null}
              {company.linkedin ? (
                <div className="flex justify-between gap-6 border-b border-plum/10 py-4">
                  <dt className="text-ink/55">LinkedIn</dt>
                  <dd>
                    <a href={company.linkedin} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 text-plum hover:underline">
                      <LinkedInIcon className="h-3.5 w-3.5" /> Company page
                    </a>
                  </dd>
                </div>
              ) : null}
            </dl>
          </aside>

          <div className="lg:col-span-7 lg:col-start-6">
            <p className="eyebrow text-plum/55">About</p>
            <div className="prose-mmc mt-6 text-lg leading-relaxed text-ink/75">
              {paragraphs.map((paragraph, i) => (
                <p key={paragraph} className={i === 0 ? "font-display text-3xl leading-snug text-plum" : ""}>
                  {paragraph}
                </p>
              ))}
            </div>

            {coverage.length ? (
              <div className="mt-16">
                <p className="eyebrow text-plum/55">Coverage</p>
                <ul className="mt-6 border-t border-plum">
                  {coverage.map((item) => (
                    <li key={item.slug} className="border-b border-plum/10">
                      <a href={item.href} target="_blank" rel="noreferrer" className="group flex items-start justify-between gap-6 py-6">
                        <span>
                          <span className="block text-sm text-ink/50">
                            {item.date}
                            {item.source ? ` · ${item.source}` : ""}
                          </span>
                          <span className="title-sm mt-2 block text-plum">{item.title}</span>
                        </span>
                        <ExternalArrow className="mt-2 h-3.5 w-3.5 shrink-0 text-plum" />
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ) : null}
          </div>
        </div>
      </section>

      <section className="bg-plum text-cream">
        <div className="shell grid md:grid-cols-2 md:divide-x md:divide-cream/10">
          <Link href={`/portfolio/${next.slug}`} className="group flex items-center justify-between gap-6 border-b border-cream/10 py-14 md:border-b-0 md:pr-10">
            <div>
              <p className="eyebrow text-gold">Next company</p>
              <p className="display-3 mt-3">{next.name}</p>
            </div>
            <span className="flex h-14 w-14 items-center justify-center border border-cream/25 transition-colors group-hover:bg-cream group-hover:text-plum">
              <Arrow />
            </span>
          </Link>
          <div className="flex flex-col justify-center gap-5 py-14 md:pl-10">
            <p className="display-3">Building something like this?</p>
            <div>
              <GetInTouch intent="company" label="Pitch your company" />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
