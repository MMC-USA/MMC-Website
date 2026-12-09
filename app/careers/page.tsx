import type { Metadata } from "next";
import { site } from "@/lib/content";
import type { Job } from "@/lib/content";
import { PageHero, SectionHead } from "@/components/ui";
import { JobList } from "@/components/Interactive";

export const metadata: Metadata = { title: "Careers" };

export default function CareersPage() {
  const jobs = site.jobs as Job[];
  return (
    <>
      <PageHero
        eyebrow="Careers"
        title={
          <>
            Create the
            <span className="block italic text-gold">extraordinary.</span>
          </>
        }
        subtitle="We are investors, creators, and strategists building a new kind of growth capital. Join us."
        image="/media/2025/06/16-1.jpg"
      >
        <a href="#open-positions" className="btn btn-gold">
          View open roles
        </a>
      </PageHero>
      <section id="open-positions" className="scroll-mt-24 bg-cream py-24 md:py-32">
        <div className="shell">
          <SectionHead
            eyebrow="Open positions"
            title={<>{jobs.length} open {jobs.length === 1 ? "role" : "roles"}.</>}
            lead="Don’t see your role? Write to info@mmc.us and tell us how you’d contribute."
          />
          <div className="mt-16">
            <JobList jobs={jobs} />
          </div>
        </div>
      </section>
    </>
  );
}
