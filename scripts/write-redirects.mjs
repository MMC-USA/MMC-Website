import fs from "node:fs";
import path from "node:path";

const root = process.cwd();
const out = path.join(root, "out");

if (!fs.existsSync(out)) {
  process.exit(0);
}

const portfolio = JSON.parse(fs.readFileSync(path.join(root, "content/portfolio.json"), "utf8"));
const team = JSON.parse(fs.readFileSync(path.join(root, "content/team.json"), "utf8"));
const oldNewsSlugs = JSON.parse(fs.readFileSync(path.join(root, "scripts/legacy-news-slugs.json"), "utf8"));

const people = [
  ...(team.founders ?? []),
  ...(team.groups ?? []).flatMap((group) => group.members ?? []),
];
const teamSlugs = new Set(people.map((person) => person.slug));
const portfolioSlugs = new Set(portfolio.map((company) => company.slug));

const redirects = new Map();

function add(from, to) {
  const normalized = from.endsWith("/") ? from : `${from}/`;
  redirects.set(normalized, to);
}

add("/about-us/", "/model/");
add("/about/", "/model/");
add("/our-services/", "/model/");
add("/services/", "/model/");
add("/portfolio-companies/", "/portfolio/");
add("/our-team/", "/team/");
add("/our-team/page/2/", "/team/");
add("/our-team/page/3/", "/team/");
add("/limited-partners/", "/partners/");
add("/career/", "/careers/");
add("/contact-us/", "/contact/");
add("/mercuriusbridge/", "/bridge/");
add("/mercurius-bridge/", "/bridge/");
add("/news-insights/", "/news/");
add("/news-insights/page/2/", "/news/");
add("/insights/", "/news/");
add("/manage-subscriptions/", "/contact/");
add("/feed/", "/news/");
add("/comments/feed/", "/news/");
add("/news-insights/feed/", "/news/");
add("/our-team/feed/", "/team/");

for (const company of portfolio) {
  if (!portfolioSlugs.has(company.slug)) continue;
  add(`/portfolio_companies/${company.slug}/`, `/portfolio/${company.slug}/`);
  add(`/portfolio-companies/${company.slug}/`, `/portfolio/${company.slug}/`);
}

for (const person of people) {
  add(`/our-team/${person.slug}/`, `/team/${person.slug}/`);
}
add("/our-team/kiran-shah/", "/team/kiran-shah-3/");

for (const slug of oldNewsSlugs) {
  add(`/news-insights/${slug}/`, "/news/");
}

function page(to) {
  const dest = to.startsWith("http") ? to : `https://mmc.us${to}`;
  const safe = dest.replace(/&/g, "&amp;").replace(/"/g, "&quot;");
  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <title>Mercurius Media Capital</title>
  <link rel="canonical" href="${safe}">
  <meta http-equiv="refresh" content="0; url=${safe}">
  <meta name="robots" content="noindex, follow">
</head>
<body>
  <p>This page has moved to <a href="${safe}">${safe}</a>.</p>
</body>
</html>
`;
}

let written = 0;
for (const [from, to] of redirects) {
  const dir = path.join(out, from.replace(/^\//, "").replace(/\/$/, ""));
  fs.mkdirSync(dir, { recursive: true });
  fs.writeFileSync(path.join(dir, "index.html"), page(to));
  written += 1;
}

console.log(`Wrote ${written} redirect pages into out/`);
