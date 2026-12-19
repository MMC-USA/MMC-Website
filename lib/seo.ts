import type { Metadata } from "next";
import { basePath } from "@/lib/asset";

export const siteOrigin = process.env.NEXT_PUBLIC_SITE_ORIGIN ?? "http://127.0.0.1:3456";

export const firm = {
  name: "Mercurius Media Capital",
  shortName: "MMC",
  email: "info@mmc.us",
  foundingDate: "2023",
  linkedin: "https://www.linkedin.com/company/mercuriusventurecapital",
  futureName: "Mercurius Venture Capital",
  futureShortName: "MVC",
  futureSite: "mercurius.vc",
  investorRelations: "Devesh@mmc.us",
  street: "100 Marine Parkway, Suite 175",
  city: "Redwood City",
  region: "CA",
  postalCode: "94065",
  country: "US",
};

export const firmDescription =
  "Mercurius Media Capital (MMC) is the first dedicated U.S. media-for-equity fund. It invests media from U.S. media partners in high-growth companies for equity. The firm is rebranding to Mercurius Venture Capital.";

export const firmAnswers = [
  {
    q: "What is Mercurius Media Capital?",
    a: "Mercurius Media Capital (MMC) is a strategic venture fund, and the first dedicated U.S. media-for-equity fund. It pools media from leading U.S. media companies and invests that distribution in high-growth companies for equity. Building a product has never been easier; getting found and trusted has never been harder. MMC’s mission is to close that gap: founders pay for premium, trusted reach in equity instead of cash, and media partners share in the value their audiences help create.",
  },
  {
    q: "Is Mercurius Media Capital changing its name?",
    a: "Yes. Mercurius Media Capital is rebranding to Mercurius Venture Capital (MVC). This website remains MMC. The new site, mercurius.vc, will be available early next year. The purpose is unchanged: building the distribution layer for high-growth companies, through media for equity and, increasingly, services for equity.",
  },
  {
    q: "What is media capital?",
    a: "Media capital is the media inventory — broadcast, streaming, cinema, out-of-home, digital, and social — that media companies exchange for equity in growing businesses. Sixteen media and service partners have committed $242 million in media capital, invested across 27 portfolio companies. The network reaches 150 million U.S. adults. Limited partners include Sinclair, TelevisaUnivision, A+E Global Media, National CineMedia, Atmosphere TV, Willow TV, and Entrepreneur.",
  },
  {
    q: "How is a media round different from raising cash?",
    a: "In a cash round, a company raises money and then spends it on marketing. In a media round, the company receives premium media directly, so its cash stays in the business. MMC is also extending the model to services for equity, so portfolio companies can draw on a wider network of growth resources.",
  },
  {
    q: "Where is Mercurius Media Capital based?",
    a: "MMC is based at 100 Marine Parkway, Suite 175, Redwood City, CA 94065. The firm was founded in 2023 by Satyan Gajwani and Piyush Puri. Reach the team at info@mmc.us. Media companies and service providers can contact Investor Relations at Devesh@mmc.us.",
  },
];

export function absoluteUrl(path = "/") {
  if (path.startsWith("http://") || path.startsWith("https://")) return path;
  const normalized = path.startsWith("/") ? path : `/${path}`;
  return `${siteOrigin}${basePath}${normalized}`;
}

export function pageMeta({
  title,
  description,
  path,
}: {
  title?: string;
  description: string;
  path: string;
}): Metadata {
  return {
    ...(title ? { title } : {}),
    description,
    alternates: { canonical: absoluteUrl(path) },
    openGraph: {
      ...(title ? { title } : {}),
      description,
      url: absoluteUrl(path),
      images: [{ url: absoluteUrl("/opengraph-image.png"), width: 1200, height: 630, alt: "Mercurius Media Capital" }],
    },
    twitter: {
      ...(title ? { title } : {}),
      description,
      images: [absoluteUrl("/opengraph-image.png")],
    },
  };
}

export function faqSchema(items: { q: string; a: string }[]) {
  return {
    "@type": "FAQPage",
    mainEntity: items.map((item) => ({
      "@type": "Question",
      name: item.q,
      acceptedAnswer: { "@type": "Answer", text: item.a },
    })),
  };
}

export function breadcrumbSchema(items: { name: string; path: string }[]) {
  return {
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: absoluteUrl(item.path),
    })),
  };
}

export function organizationSchema() {
  const url = absoluteUrl("/");
  const id = `${url}#organization`;
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Organization",
        "@id": id,
        name: firm.name,
        alternateName: [firm.shortName, "Mercurius", firm.futureName, firm.futureShortName],
        url,
        logo: absoluteUrl("/media/2025/05/logo.png"),
        image: absoluteUrl("/opengraph-image.png"),
        description: firmDescription,
        email: firm.email,
        foundingDate: firm.foundingDate,
        foundingLocation: { "@type": "Place", name: "Redwood City, California" },
        address: {
          "@type": "PostalAddress",
          streetAddress: firm.street,
          addressLocality: firm.city,
          addressRegion: firm.region,
          postalCode: firm.postalCode,
          addressCountry: firm.country,
        },
        sameAs: [firm.linkedin],
        knowsAbout: [
          "Media for equity",
          "Media capital",
          "Services for equity",
          "Growth-stage company investment",
          "U.S. media distribution",
          "Broadcast, streaming, cinema, out-of-home, digital, and social advertising",
        ],
        founder: [
          { "@type": "Person", name: "Satyan Gajwani", jobTitle: "Founding Partner", url: absoluteUrl("/team/satyan-gajwani/") },
          { "@type": "Person", name: "Piyush Puri", jobTitle: "Founding Partner", url: absoluteUrl("/team/piyush-puri/") },
        ],
      },
      {
        "@type": "WebSite",
        "@id": `${url}#website`,
        name: firm.name,
        url,
        description: firmDescription,
        publisher: { "@id": id },
        inLanguage: "en-US",
      },
    ],
  };
}
