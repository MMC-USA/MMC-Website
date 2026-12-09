import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { allPeople, personBySlug } from "@/lib/content";
import { Arrow, LinkedInIcon } from "@/components/ui";
import { Img } from "@/components/Img";
import { JsonLd } from "@/components/JsonLd";
import { absoluteUrl, breadcrumbSchema, firm, pageMeta } from "@/lib/seo";

export function generateStaticParams() {
  return allPeople().map((person) => ({ slug: person.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const person = personBySlug(slug);
  if (!person) return { title: "Team" };
  return pageMeta({
    title: `${person.name}, ${person.role}`,
    description: person.summary || `${person.name} is ${person.role} at Mercurius Media Capital.`,
    path: `/team/${person.slug}/`,
  });
}

export default async function PersonPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const person = personBySlug(slug);
  if (!person) notFound();

  const people = allPeople();
  const index = people.findIndex((item) => item.slug === person.slug);
  const next = people[(index + 1) % people.length];
  const bio = (person.bio.length ? person.bio : [person.summary]).filter(Boolean);

  return (
    <>
      <JsonLd
        data={[
          breadcrumbSchema([
            { name: "Home", path: "/" },
            { name: "Team", path: "/team/" },
            { name: person.name, path: `/team/${person.slug}/` },
          ]),
          {
            "@type": "Person",
            name: person.name,
            jobTitle: person.role,
            description: person.summary,
            image: absoluteUrl(person.image),
            url: absoluteUrl(`/team/${person.slug}/`),
            worksFor: { "@type": "Organization", name: firm.name, url: absoluteUrl("/") },
            ...(person.linkedin ? { sameAs: [person.linkedin] } : {}),
          },
        ]}
      />
      <section className="bg-plum text-cream">
        <div className="shell grid gap-12 pb-20 pt-36 md:pt-44 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <Link href="/team" className="link-arrow text-cream/60 hover:text-cream">
              <span className="rotate-180">
                <Arrow />
              </span>
              Team
            </Link>
            <p className="eyebrow mt-12 text-gold">{person.category}</p>
            <h1 className="display-1 mt-5">{person.name}</h1>
            <p className="lead mt-6 text-cream/75">{person.role}</p>
            {person.linkedin ? (
              <a
                href={person.linkedin}
                target="_blank"
                rel="noreferrer"
                className="btn btn-ghost-light mt-10"
              >
                <LinkedInIcon /> LinkedIn
              </a>
            ) : null}
          </div>
          <div className="lg:col-span-5">
            <div className="overflow-hidden bg-plum-800">
              <Img src={person.image} alt={person.name} className="aspect-[4/5] w-full object-cover object-top" />
            </div>
          </div>
        </div>
      </section>

      <section className="bg-cream py-24 md:py-32">
        <div className="shell grid gap-12 lg:grid-cols-12">
          <p className="eyebrow text-plum/55 lg:col-span-3">Biography</p>
          <div className="prose-mmc space-y-5 text-lg leading-relaxed text-ink/75 lg:col-span-8">
            {bio.map((paragraph, i) => (
              <p key={paragraph} className={i === 0 ? "font-display text-3xl leading-snug text-plum" : ""}>
                {paragraph}
              </p>
            ))}
          </div>
        </div>
      </section>

      {next && next.slug !== person.slug ? (
        <section className="border-t border-plum/10 bg-cream">
          <Link href={`/team/${next.slug}`} className="shell group flex items-center justify-between gap-8 py-12">
            <div>
              <p className="eyebrow text-plum/55">Next</p>
              <p className="display-3 mt-2 text-plum">{next.name}</p>
              <p className="mt-1 text-sm text-ink/55">{next.role}</p>
            </div>
            <span className="flex h-14 w-14 items-center justify-center border border-plum/20 text-plum transition-colors group-hover:bg-plum group-hover:text-cream">
              <Arrow />
            </span>
          </Link>
        </section>
      ) : null}
    </>
  );
}
