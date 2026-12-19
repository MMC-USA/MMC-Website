import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { news, newsBySlug } from "@/lib/content";
import { StaticRedirect } from "@/components/StaticRedirect";

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const item = newsBySlug(slug);
  return {
    title: item?.title ?? "Insights",
    robots: { index: false, follow: true },
    alternates: item?.href ? { canonical: item.href } : undefined,
  };
}

export function generateStaticParams() {
  return news.map((item) => ({ slug: item.slug }));
}

export default async function NewsArticlePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const item = newsBySlug(slug);
  if (!item?.href) notFound();
  return <StaticRedirect href={item.href} label={item.title} />;
}
