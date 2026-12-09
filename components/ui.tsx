"use client";

import { useContact, type ContactIntent } from "./contact";
import { Img } from "@/components/Img";

export function Arrow({ className = "h-3 w-4" }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 16 12" fill="none" aria-hidden>
      <path
        d="M15.53 6.53a.75.75 0 0 0 0-1.06L10.76.7a.75.75 0 1 0-1.06 1.06L13.94 6 9.7 10.24a.75.75 0 1 0 1.06 1.06l4.77-4.77ZM0 6.75h15v-1.5H0v1.5Z"
        fill="currentColor"
      />
    </svg>
  );
}

export function ExternalArrow({ className = "h-3 w-3" }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 12 12" fill="none" aria-hidden>
      <path d="M3 9 9 3M4 3h5v5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export function LinkedInIcon({ className = "h-4 w-4" }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor" aria-hidden>
      <path d="M20.45 20.45h-3.56v-5.57c0-1.33-.02-3.04-1.85-3.04-1.85 0-2.14 1.45-2.14 2.94v5.67H9.35V9h3.41v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.46v6.28ZM5.34 7.43a2.06 2.06 0 1 1 0-4.13 2.06 2.06 0 0 1 0 4.13ZM7.12 20.45H3.56V9h3.56v11.45ZM22.22 0H1.77C.79 0 0 .77 0 1.73v20.54C0 23.23.79 24 1.77 24h20.45c.98 0 1.78-.77 1.78-1.73V1.73C24 .77 23.2 0 22.22 0Z" />
    </svg>
  );
}

export function GetInTouch({
  tone = "gold",
  className = "",
  intent = "company",
  label = "Get in touch",
}: {
  tone?: "gold" | "plum" | "ghost-light" | "ghost";
  className?: string;
  intent?: ContactIntent;
  label?: string;
}) {
  const { openContact } = useContact();
  return (
    <button type="button" className={`btn btn-${tone} ${className}`} onClick={() => openContact(intent)}>
      {label} <Arrow />
    </button>
  );
}

export function PageHero({
  eyebrow,
  title,
  subtitle,
  image,
  children,
}: {
  eyebrow?: string;
  title: React.ReactNode;
  subtitle?: React.ReactNode;
  image?: string;
  children?: React.ReactNode;
}) {
  return (
    <section className="relative isolate overflow-hidden bg-plum text-cream">
      {image ? (
        <>
          <Img src={image} alt="" className="absolute inset-0 -z-20 h-full w-full object-cover" />
          <div className="absolute inset-0 -z-10 bg-gradient-to-r from-plum-950 from-10% via-plum-950/80 via-45% to-plum-950/20" />
        </>
      ) : (
        <div className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_80%_0%,rgba(206,171,38,0.14),transparent_55%)]" />
      )}
      <div className="shell pb-20 pt-40 md:pb-28 md:pt-48">
        {eyebrow ? <p className="eyebrow mb-6 text-gold">{eyebrow}</p> : null}
        <h1 className="display-1 max-w-5xl animate-fade-up">{title}</h1>
        {subtitle ? <p className="lead mt-8 max-w-2xl text-cream/75">{subtitle}</p> : null}
        {children ? <div className="mt-10 flex flex-wrap items-center gap-4">{children}</div> : null}
      </div>
    </section>
  );
}

export function SectionHead({
  eyebrow,
  title,
  lead,
  action,
  tone = "light",
  className = "",
}: {
  eyebrow?: string;
  title: React.ReactNode;
  lead?: React.ReactNode;
  action?: React.ReactNode;
  tone?: "light" | "dark";
  className?: string;
}) {
  const dark = tone === "dark";
  return (
    <div className={`flex flex-col gap-8 md:flex-row md:items-end md:justify-between ${className}`}>
      <div className="max-w-3xl">
        {eyebrow ? <p className={`eyebrow mb-5 ${dark ? "text-gold" : "text-plum/55"}`}>{eyebrow}</p> : null}
        <h2 className="display-2">{title}</h2>
        {lead ? <p className={`lead mt-6 max-w-2xl ${dark ? "text-cream/70" : "text-ink/65"}`}>{lead}</p> : null}
      </div>
      {action ? <div className="shrink-0">{action}</div> : null}
    </div>
  );
}
