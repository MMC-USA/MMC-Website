import { notFound, redirect } from "next/navigation";
import { news, newsBySlug } from "@/lib/content";

export function generateStaticParams() {
  return news.map((item) => ({ slug: item.slug }));
}

export default async function NewsArticlePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const item = newsBySlug(slug);
  if (!item?.href) notFound();
  redirect(item.href);
}
