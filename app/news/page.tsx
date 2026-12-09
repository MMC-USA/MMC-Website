import type { Metadata } from "next";
import { news } from "@/lib/content";
import { ExternalArrow, PageHero } from "@/components/ui";
import { NewsBoard } from "@/components/Interactive";
import { Newsletter } from "@/components/contact";

export const metadata: Metadata = { title: "Insights" };

export default function NewsPage() {
  const lead = news.find((item) => item.category === "Press Release") ?? news[0];
  const rest = news.filter((item) => item.slug !== lead.slug);

  return (
    <>
      <PageHero
        eyebrow="News & insights"
        title={
          <>
            Milestones, coverage,
            <span className="block italic text-gold">and ideas.</span>
          </>
        }
        subtitle="Press releases, interviews, and perspectives from across the MMC ecosystem. Each story opens with its original publisher."
        image="/media/stock/on-air.jpg"
      />

      <section className="bg-cream pt-24 md:pt-32">
        <div className="shell">
          <a href={lead.href} target="_blank" rel="noreferrer" className="group grid gap-10 border-y border-plum py-12 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-8">
              <p className="eyebrow text-gold-600">Latest · {lead.category}</p>
              <h2 className="display-2 mt-5 text-plum transition-colors group-hover:text-plum-600">{lead.title}</h2>
            </div>
            <div className="flex items-center justify-between gap-6 text-ink/60 lg:col-span-4 lg:justify-end">
              <span>
                {lead.date}
                {lead.source ? ` · ${lead.source}` : ""}
              </span>
              <span className="flex h-14 w-14 items-center justify-center border border-plum/20 text-plum transition-colors group-hover:bg-plum group-hover:text-cream">
                <ExternalArrow className="h-4 w-4" />
              </span>
            </div>
          </a>
        </div>
      </section>

      <section className="bg-cream py-20 md:py-24">
        <div className="shell">
          <NewsBoard items={rest} />
        </div>
      </section>
      <Newsletter />
    </>
  );
}
