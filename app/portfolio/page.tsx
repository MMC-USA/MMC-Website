import type { Metadata } from "next";
import { portfolio } from "@/lib/content";
import { GetInTouch, PageHero } from "@/components/ui";
import { PortfolioIndex } from "@/components/Interactive";

export const metadata: Metadata = { title: "Portfolio" };

export default function PortfolioPage() {
  return (
    <>
      <PageHero
        eyebrow="Portfolio"
        title={
          <>
            Accelerating growth with
            <span className="block italic text-gold">strategic media.</span>
          </>
        }
        subtitle="We partner with ambitious founders building the next generation of standout brands — and amplify them through media, storytelling, and strategic support."
        image="/media/2025/06/21.jpeg"
      >
        <GetInTouch intent="company" label="Pitch your company" />
      </PageHero>
      <section className="bg-cream py-24 md:py-32">
        <div className="shell">
          <PortfolioIndex companies={portfolio} />
        </div>
      </section>
    </>
  );
}
