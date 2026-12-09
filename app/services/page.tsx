import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { absoluteUrl } from "@/lib/seo";

export const metadata: Metadata = {
  robots: { index: false, follow: true },
  alternates: { canonical: absoluteUrl("/model/") },
};

export default function ServicesPage() {
  redirect("/model");
}
