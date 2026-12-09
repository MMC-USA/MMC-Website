import type { MetadataRoute } from "next";
import { portfolio, allPeople } from "@/lib/content";
import { absoluteUrl } from "@/lib/seo";

export const dynamic = "force-static";

const pages: { path: string; priority: number; changeFrequency: MetadataRoute.Sitemap[number]["changeFrequency"] }[] = [
  { path: "/", priority: 1, changeFrequency: "weekly" },
  { path: "/model/", priority: 0.9, changeFrequency: "monthly" },
  { path: "/portfolio/", priority: 0.9, changeFrequency: "weekly" },
  { path: "/team/", priority: 0.7, changeFrequency: "monthly" },
  { path: "/partners/", priority: 0.7, changeFrequency: "monthly" },
  { path: "/bridge/", priority: 0.8, changeFrequency: "monthly" },
  { path: "/news/", priority: 0.7, changeFrequency: "weekly" },
  { path: "/careers/", priority: 0.5, changeFrequency: "weekly" },
  { path: "/contact/", priority: 0.6, changeFrequency: "yearly" },
  { path: "/disclaimer/", priority: 0.2, changeFrequency: "yearly" },
];

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date();
  return [
    ...pages.map((page) => ({
      url: absoluteUrl(page.path),
      lastModified,
      changeFrequency: page.changeFrequency,
      priority: page.priority,
    })),
    ...portfolio.map((company) => ({
      url: absoluteUrl(`/portfolio/${company.slug}/`),
      lastModified,
      changeFrequency: "monthly" as const,
      priority: 0.6,
    })),
    ...allPeople().map((person) => ({
      url: absoluteUrl(`/team/${person.slug}/`),
      lastModified,
      changeFrequency: "monthly" as const,
      priority: 0.5,
    })),
  ];
}
