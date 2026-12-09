import Link from "next/link";
import { Arrow } from "@/components/ui";

export default function NotFound() {
  return (
    <section className="flex min-h-[80svh] items-end bg-plum text-cream">
      <div className="shell pb-24 pt-40">
        <p className="eyebrow text-gold">404</p>
        <h1 className="display-1 mt-6">
          This page is
          <span className="block italic text-gold">off the air.</span>
        </h1>
        <Link href="/" className="btn btn-gold mt-10">
          Back to home <Arrow />
        </Link>
      </div>
    </section>
  );
}
