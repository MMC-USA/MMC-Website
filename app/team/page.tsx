import type { Metadata } from "next";
import Link from "next/link";
import { allPeople, founders, teamGroups } from "@/lib/content";
import { Arrow, GetInTouch, LinkedInIcon, PageHero, SectionHead } from "@/components/ui";
import { TeamDirectory } from "@/components/Interactive";
import { Img } from "@/components/Img";

import { JsonLd } from "@/components/JsonLd";
import { absoluteUrl, breadcrumbSchema, pageMeta } from "@/lib/seo";

export const metadata: Metadata = pageMeta({
  title: "Team",
  description: "The Mercurius Media Capital team, founded in 2023 by Satyan Gajwani and Piyush Puri.",
  path: "/team/",
});

export default function TeamPage() {
  const people = allPeople();
  return (
    <>
      <JsonLd
        data={[
          breadcrumbSchema([
            { name: "Home", path: "/" },
            { name: "Team", path: "/team/" },
          ]),
          {
            "@type": "ItemList",
            name: "Mercurius Media Capital team",
            itemListElement: people.map((person, index) => ({
              "@type": "ListItem",
              position: index + 1,
              name: person.name,
              url: absoluteUrl(`/team/${person.slug}/`),
            })),
          },
        ]}
      />
      <PageHero
        eyebrow="Team"
        title={
          <>
            Shared vision,
            <span className="block italic text-gold">shared success.</span>
          </>
        }
        subtitle="Investors, operators, and media strategists who amplify founders’ potential — and advisors who have built brands at national scale."
        image="/media/2025/06/31.jpg"
      >
        <GetInTouch />
      </PageHero>

      <section className="bg-cream py-24 md:py-32">
        <div className="shell">
          <SectionHead eyebrow="Founding partners" title={<>Meet the founders.</>} />
          <div className="mt-16 grid gap-16 lg:grid-cols-2">
            {founders.map((person) => (
              <article key={person.slug} className="group">
                <Link href={`/team/${person.slug}`} className="block overflow-hidden bg-cream-200" tabIndex={-1} aria-hidden="true">
                  <Img src={person.image} alt="" className="aspect-[5/4] w-full object-cover object-top transition-transform duration-[1200ms] group-hover:scale-[1.03]" />
                </Link>
                <div className="mt-8 flex items-start justify-between gap-6">
                  <div>
                    <p className="eyebrow text-plum/55">{person.role}</p>
                    <h3 className="display-2 mt-3 text-plum">
                      <Link href={`/team/${person.slug}`}>{person.name}</Link>
                    </h3>
                  </div>
                  {person.linkedin ? (
                    <a
                      href={person.linkedin}
                      target="_blank"
                      rel="noreferrer"
                      aria-label={`${person.name} on LinkedIn`}
                      className="mt-2 flex h-11 w-11 shrink-0 items-center justify-center border border-plum/20 text-plum transition-colors hover:border-plum"
                    >
                      <LinkedInIcon />
                    </a>
                  ) : null}
                </div>
                <p className="mt-5 max-w-xl text-lg leading-relaxed text-ink/70">{person.summary}</p>
                <Link href={`/team/${person.slug}`} className="link-arrow mt-6 text-plum">
                  Full biography <Arrow />
                </Link>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="border-t border-plum/10 bg-cream pb-24 md:pb-32">
        <div className="shell">
          <SectionHead className="pt-24 md:pt-32" eyebrow="The firm" title={<>The people behind the portfolio.</>} />
          <div className="mt-12">
            <TeamDirectory groups={teamGroups} />
          </div>
        </div>
      </section>
    </>
  );
}
