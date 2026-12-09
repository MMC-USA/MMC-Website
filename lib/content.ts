import teamJson from "@/content/team.json";
import portfolioJson from "@/content/portfolio.json";
import newsJson from "@/content/news.json";
import siteJson from "@/content/site.json";

export type Person = {
  slug: string;
  name: string;
  role: string;
  image: string;
  summary: string;
  linkedin: string;
  category: string;
  bio: string[];
};

export type PortfolioCompany = {
  slug: string;
  name: string;
  summary: string;
  image: string;
  logo: string;
  description: string[];
  website: string;
  linkedin: string;
  meta: string;
};

export type NewsItem = {
  slug: string;
  title: string;
  href: string;
  category: string;
  date: string;
  source: string;
  excerpt?: string;
};

export type Job = {
  title: string;
  tags: string[];
  company: string;
  brand: string;
  responsibilities: string[];
  qualifications: string[];
};

export const founders = teamJson.founders as Person[];
export const teamGroups = teamJson.groups as { id: string; label: string; members: Person[] }[];
export const portfolio = portfolioJson as PortfolioCompany[];
export const news = newsJson as NewsItem[];
export const site = siteJson;

export function allPeople(): Person[] {
  const map = new Map<string, Person>();
  for (const person of founders) map.set(person.slug, person);
  for (const group of teamGroups) {
    for (const person of group.members) {
      if (!map.has(person.slug)) map.set(person.slug, person);
    }
  }
  return [...map.values()];
}

export function personBySlug(slug: string) {
  return allPeople().find((person) => person.slug === slug);
}

export function companyBySlug(slug: string) {
  return portfolio.find((company) => company.slug === slug);
}

export function newsBySlug(slug: string) {
  return news.find((item) => item.slug === slug);
}

export const nav = [
  { href: "/", label: "Home" },
  { href: "/model", label: "The Model" },
  { href: "/portfolio", label: "Portfolio" },
  { href: "/team", label: "Team" },
  { href: "/news", label: "Insights" },
  { href: "/bridge", label: "Bridge" },
  { href: "mailto:info@mmc.us", label: "Contact" },
];
