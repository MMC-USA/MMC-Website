"use client";

import { useState } from "react";
import Link from "next/link";
import type { Person, PortfolioCompany, NewsItem, Job } from "@/lib/content";
import { Arrow, ExternalArrow } from "./ui";
import { Img } from "@/components/Img";

function Tabs({
  options,
  active,
  onChange,
}: {
  options: { id: string; label: string; count?: number }[];
  active: string;
  onChange: (id: string) => void;
}) {
  return (
    <div className="flex flex-wrap gap-2" role="tablist">
      {options.map((option) => {
        const selected = option.id === active;
        return (
          <button
            key={option.id}
            type="button"
            role="tab"
            aria-selected={selected}
            onClick={() => onChange(option.id)}
            className={`h-10 border px-5 text-sm transition-colors ${
              selected ? "border-plum bg-plum text-cream" : "border-plum/15 text-plum hover:border-plum"
            }`}
          >
            {option.label}
            {option.count != null ? <span className="ml-2 opacity-50">{option.count}</span> : null}
          </button>
        );
      })}
    </div>
  );
}

export function TeamDirectory({ groups }: { groups: { id: string; label: string; members: Person[] }[] }) {
  const [active, setActive] = useState(groups[0]?.id ?? "");
  const group = groups.find((item) => item.id === active) ?? groups[0];

  return (
    <div>
      <Tabs
        options={groups.map((item) => ({ id: item.id, label: item.label, count: item.members.length }))}
        active={active}
        onChange={setActive}
      />
      <div className="mt-12 grid grid-cols-2 gap-x-6 gap-y-12 md:grid-cols-3 lg:grid-cols-4">
        {group?.members.map((person) => (
          <Link key={person.slug} href={`/team/${person.slug}`} className="group block">
            <div className="overflow-hidden bg-cream-200">
              <Img
                src={person.image}
                alt={person.name}
                className="aspect-[4/5] w-full object-cover object-top grayscale-[35%] transition duration-700 group-hover:scale-[1.04] group-hover:grayscale-0"
              />
            </div>
            <h3 className="title-sm mt-5 text-plum">{person.name}</h3>
            <p className="mt-1 text-sm leading-snug text-ink/55">{person.role}</p>
          </Link>
        ))}
      </div>
    </div>
  );
}

function sourceFromUrl(href: string) {
  try {
    const host = new URL(href).hostname.replace(/^www\./, "");
    return host === "lnkd.in" ? "LinkedIn" : host;
  } catch {
    return "External";
  }
}

export function NewsBoard({ items }: { items: NewsItem[] }) {
  const categories = Array.from(new Set(items.map((item) => item.category).filter(Boolean)));
  const [active, setActive] = useState("All");
  const visible = active === "All" ? items : items.filter((item) => item.category === active);

  return (
    <div>
      <Tabs
        options={[
          { id: "All", label: "All", count: items.length },
          ...categories.map((category) => ({ id: category, label: category, count: items.filter((item) => item.category === category).length })),
        ]}
        active={active}
        onChange={setActive}
      />
      <ul className="mt-12 border-t border-plum">
        {visible.map((item) => (
          <li key={item.slug} className="border-b border-plum/10">
            <a
              href={item.href}
              target="_blank"
              rel="noreferrer"
              className="group grid gap-3 py-7 md:grid-cols-12 md:items-baseline md:gap-6"
            >
              <span className="text-sm tabular-nums text-ink/50 md:col-span-2">{item.date}</span>
              <span className="eyebrow text-gold-600 md:col-span-2">{item.category}</span>
              <span className="title-sm text-plum transition-colors group-hover:text-plum-600 md:col-span-6">
                {item.title}
              </span>
              <span className="flex items-center gap-2 text-sm text-ink/55 md:col-span-2 md:justify-end">
                {item.source || sourceFromUrl(item.href)}
                <ExternalArrow className="h-3 w-3 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
              </span>
            </a>
          </li>
        ))}
      </ul>
    </div>
  );
}

export function PortfolioIndex({ companies }: { companies: PortfolioCompany[] }) {
  const [query, setQuery] = useState("");
  const needle = query.trim().toLowerCase();
  const visible = needle
    ? companies.filter((company) => `${company.name} ${company.summary}`.toLowerCase().includes(needle))
    : companies;

  return (
    <div>
      <div className="flex flex-col gap-4 border-b border-plum pb-6 md:flex-row md:items-end md:justify-between">
        <p className="text-sm text-ink/55">
          Showing {visible.length} of {companies.length} companies
        </p>
        <label className="block w-full md:w-80">
          <span className="sr-only">Search companies</span>
          <input
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Search companies"
            className="w-full border-0 border-b border-plum/20 bg-transparent px-0 py-2 outline-none placeholder:text-ink/40 focus:border-plum focus:ring-0"
          />
        </label>
      </div>
      <div className="mt-12 grid gap-x-8 gap-y-16 md:grid-cols-2 lg:grid-cols-3">
        {visible.map((company) => (
          <Link key={company.slug} href={`/portfolio/${company.slug}`} className="group block">
            <div className="relative overflow-hidden bg-cream-200">
              <Img src={company.image} alt="" className="aspect-[4/3] w-full object-cover transition-transform duration-[1200ms] ease-out group-hover:scale-105" />
              {company.logo ? (
                <span className="absolute bottom-4 left-4 flex h-12 items-center bg-white px-4">
                  <Img src={company.logo} alt="" className="max-h-6 max-w-[110px] object-contain" />
                </span>
              ) : null}
            </div>
            <div className="mt-6 flex items-start justify-between gap-6">
              <div>
                <h2 className="display-3 text-plum">{company.name}</h2>
                <p className="mt-3 leading-relaxed text-ink/65">{company.summary}</p>
              </div>
              <span className="mt-2 text-plum transition-transform group-hover:translate-x-1">
                <Arrow />
              </span>
            </div>
          </Link>
        ))}
      </div>
      {visible.length === 0 ? <p className="mt-12 text-lg text-ink/60">No companies match “{query}”.</p> : null}
    </div>
  );
}

export function JobList({ jobs }: { jobs: Job[] }) {
  const [open, setOpen] = useState<number | null>(null);
  return (
    <div className="border-t border-plum">
      {jobs.map((job, index) => {
        const expanded = open === index;
        return (
          <article key={job.title} className="border-b border-plum/10">
            <button
              type="button"
              className="flex w-full flex-col gap-6 py-10 text-left md:flex-row md:items-center md:justify-between"
              aria-expanded={expanded}
              onClick={() => setOpen(expanded ? null : index)}
            >
              <span>
                <span className="display-3 block text-plum">{job.title}</span>
                <span className="mt-4 flex flex-wrap gap-2">
                  {job.tags.map((tag) => (
                    <span key={tag} className=" border border-plum/15 px-3 py-1 text-xs text-ink/65">
                      {tag}
                    </span>
                  ))}
                </span>
              </span>
              <span className="btn btn-ghost shrink-0">{expanded ? "Close" : "View role"}</span>
            </button>
            {expanded ? (
              <div className="grid gap-12 pb-12 lg:grid-cols-12">
                <dl className="space-y-4 text-sm lg:col-span-3">
                  <div>
                    <dt className="eyebrow text-plum/55">Company</dt>
                    <dd className="mt-1">{job.company}</dd>
                  </div>
                  <div>
                    <dt className="eyebrow text-plum/55">Brand</dt>
                    <dd className="mt-1">{job.brand}</dd>
                  </div>
                </dl>
                <div className="lg:col-span-9">
                  <h3 className="eyebrow text-plum/55">Responsibilities</h3>
                  <ul className="mt-4 space-y-3 text-ink/75">
                    {job.responsibilities.map((item) => (
                      <li key={item} className="flex gap-4">
                        <span className="mt-2.5 h-px w-4 shrink-0 bg-gold-600" />
                        {item}
                      </li>
                    ))}
                  </ul>
                  <h3 className="eyebrow mt-10 text-plum/55">Qualifications</h3>
                  <ul className="mt-4 space-y-3 text-ink/75">
                    {job.qualifications.map((item) => (
                      <li key={item} className="flex gap-4">
                        <span className="mt-2.5 h-px w-4 shrink-0 bg-gold-600" />
                        {item}
                      </li>
                    ))}
                  </ul>
                  <a className="btn btn-plum mt-10" href={`mailto:info@mmc.us?subject=${encodeURIComponent(`Application: ${job.title}`)}`}>
                    Apply for this role <Arrow />
                  </a>
                </div>
              </div>
            ) : null}
          </article>
        );
      })}
    </div>
  );
}

export function Faq({ items }: { items: { q: string; a: string[] }[] }) {
  const [open, setOpen] = useState<number | null>(0);
  return (
    <div className="border-t border-plum">
      {items.map((item, index) => {
        const expanded = open === index;
        return (
          <div key={item.q} className="border-b border-plum/10">
            <button
              type="button"
              aria-expanded={expanded}
              className="flex w-full items-center justify-between gap-6 py-7 text-left"
              onClick={() => setOpen(expanded ? null : index)}
            >
              <span className="display-3 text-plum">{item.q}</span>
              <span
                className={`flex h-9 w-9 shrink-0 items-center justify-center border border-plum/20 text-plum transition-transform ${expanded ? "rotate-45" : ""}`}
                aria-hidden
              >
                +
              </span>
            </button>
            {expanded ? (
              <div className="prose-mmc max-w-2xl pb-8 text-lg leading-relaxed text-ink/70">
                {item.a.map((paragraph) => (
                  <p key={paragraph}>{paragraph}</p>
                ))}
              </div>
            ) : null}
          </div>
        );
      })}
    </div>
  );
}
