import type { Metadata } from "next";
import { StaticRedirect } from "@/components/StaticRedirect";
import { absoluteUrl } from "@/lib/seo";

export const metadata: Metadata = {
  title: "The Model",
  robots: { index: false, follow: true },
  alternates: { canonical: absoluteUrl("/model/") },
};

export default function ServicesPage() {
  return <StaticRedirect href="/model/" label="The Model" />;
}
