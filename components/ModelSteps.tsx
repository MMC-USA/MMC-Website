"use client";

import { useRef, useState } from "react";
import { site } from "@/lib/content";
import { Arrow } from "./ui";

const steps = [
  {
    title: "Select",
    summary: "Identify companies ready to scale",
    headline: "We back companies that already work and need to be known.",
    text: "Each opportunity is screened against the same criteria: a product people use, a business past its earliest stage, and a genuine need to build a national brand.",
    points: ["Diligence led by the MMC investment team", "Investment committee approval", "Bootstrapped companies also considered"],
  },
  {
    title: "Exchange",
    summary: "Trade premium media for equity",
    headline: "The company pays for media with equity, not cash.",
    text: "Our media partners contribute inventory to a shared pool. A portfolio company receives that media as an investment and issues equity in return, so its cash stays in the business.",
    points: ["Media is valued and structured as capital", "One investment, many media partners", "Cash runway is preserved for product and hiring"],
  },
  {
    title: "Activate",
    summary: "Run campaigns at national scale",
    headline: "Campaigns run inside the programming America watches.",
    text: "Our brand strategy team builds a targeted media plan and manages execution across broadcast, streaming, cinema, digital, and out-of-home.",
    points: ["Dedicated media planning and support", "Campaign execution and optimization", "Access to the partner ecosystem after investment"],
  },
  {
    title: "Share",
    summary: "Align partners with long-term value",
    headline: "Media partners own a share of the growth they help create.",
    text: "Because partners hold equity rather than a one-time invoice, their incentive is the company’s long-term success, not the size of a single campaign.",
    points: ["Partners participate in the upside", "Incentives aligned beyond the campaign", "A model proven over two decades in India"],
  },
];

export function ModelSteps() {
  const [active, setActive] = useState(0);
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);
  const step = steps[active];

  const go = (index: number, focus = false) => {
    const next = (index + steps.length) % steps.length;
    setActive(next);
    if (focus) tabs.current[next]?.focus();
  };

  const onKeyDown = (event: React.KeyboardEvent, index: number) => {
    if (event.key === "ArrowRight") go(index + 1, true);
    else if (event.key === "ArrowLeft") go(index - 1, true);
    else return;
    event.preventDefault();
  };

  return (
    <div className="mt-14">
      <div role="tablist" aria-label="How the model works" className="grid grid-cols-4">
        {steps.map((item, index) => {
          const on = index === active;
          return (
            <button
              key={item.title}
              ref={(el) => {
                tabs.current[index] = el;
              }}
              type="button"
              role="tab"
              id={`model-tab-${index}`}
              aria-selected={on}
              aria-controls="model-panel"
              tabIndex={on ? 0 : -1}
              onClick={() => go(index)}
              onKeyDown={(event) => onKeyDown(event, index)}
              className="group relative pr-2 pt-5 text-left md:pr-8 md:pt-6"
            >
              <span className="absolute inset-x-0 top-0 h-px bg-plum/15" />
              <span
                className={`absolute left-0 top-0 h-[3px] w-full origin-left transition-transform duration-500 ease-out ${
                  index <= active ? "scale-x-100" : "scale-x-0"
                } ${on ? "bg-plum" : "bg-plum/30"}`}
              />
              <span className={`index-label block transition-colors ${on ? "text-gold-600" : "text-plum/40"}`}>{`0${index + 1}`}</span>
              <span
                className={`mt-2 block text-[14px] font-semibold tracking-[-0.01em] transition-colors sm:text-base md:text-xl ${
                  on ? "text-plum" : "text-plum/45 group-hover:text-plum"
                }`}
              >
                {item.title}
              </span>
              <span className={`mt-1 hidden text-sm leading-snug transition-colors md:block ${on ? "text-ink/65" : "text-ink/40"}`}>
                {item.summary}
              </span>
            </button>
          );
        })}
      </div>

      <div
        id="model-panel"
        role="tabpanel"
        aria-labelledby={`model-tab-${active}`}
        className="mt-8 grid gap-10 border-t border-plum/15 pt-8 md:mt-12 md:pt-12 lg:grid-cols-12 lg:gap-16"
      >
        <div key={`copy-${active}`} className="flex animate-fade-up flex-col lg:col-span-5">
          <p className="eyebrow text-plum/55">
            Step {active + 1} of {steps.length}
          </p>
          <h3 className="mt-5 font-display text-[1.75rem] leading-[1.15] tracking-[-0.02em] text-plum md:text-[2.25rem]">{step.headline}</h3>
          <p className="mt-6 leading-relaxed text-ink/70">{step.text}</p>
          <ul className="mt-8 border-t border-plum/10">
            {step.points.map((point) => (
              <li key={point} className="flex gap-4 border-b border-plum/10 py-3.5 text-[15px] text-ink/80">
                <span className="mt-[9px] h-1.5 w-1.5 shrink-0 bg-gold-600" />
                {point}
              </li>
            ))}
          </ul>
          <div className="mt-auto flex items-center gap-6 pt-10">
            <button
              type="button"
              onClick={() => go(active - 1)}
              disabled={active === 0}
              className="text-[14px] font-semibold text-plum/60 transition-colors hover:text-plum disabled:pointer-events-none disabled:opacity-30"
            >
              Previous
            </button>
            {active < steps.length - 1 ? (
              <button type="button" onClick={() => go(active + 1)} className="link-arrow text-[14px] font-semibold text-plum">
                Next: {steps[active + 1].title} <Arrow />
              </button>
            ) : (
              <button type="button" onClick={() => go(0)} className="link-arrow text-[14px] font-semibold text-plum">
                Start again <Arrow />
              </button>
            )}
          </div>
        </div>

        <figure key={`exhibit-${active}`} className="flex animate-fade-up flex-col bg-white p-5 sm:p-6 [animation-delay:80ms] md:p-10 lg:col-span-7 lg:min-h-[600px]">
          <p className="index-label text-gold-600">Exhibit {active + 1}</p>
          <figcaption className="mt-3 max-w-xl text-lg font-semibold leading-snug tracking-[-0.01em] text-plum md:text-xl">
            {exhibitTitles[active]}
          </figcaption>
          <div className="mb-8 mt-8">{active === 0 ? <Criteria /> : active === 1 ? <Exchange /> : active === 2 ? <Footprint /> : <Alignment />}</div>
          <p className="mt-auto border-t border-plum/10 pt-4 text-xs leading-relaxed text-ink/45">{exhibitNotes[active]}</p>
        </figure>
      </div>
    </div>
  );
}

const exhibitTitles = [
  "Five criteria guide every investment decision.",
  "A media round replaces cash spend with equity.",
  "Campaigns draw on a national media footprint.",
  "Equity keeps media partners invested after the campaign ends.",
];

const exhibitNotes = [
  "Criteria are illustrative and vary from deal to deal. Bootstrapped and self-sustaining companies are also considered. Source: Mercurius Media Capital.",
  "Source: Mercurius Media Capital.",
  "Figures reflect the combined reach of MMC media partners. Source: Mercurius Media Capital.",
  "Illustrative only. Not a projection or guarantee of returns.",
];

function Criteria() {
  return (
    <table className="w-full text-left text-[15px]">
      <thead>
        <tr className="border-b border-plum text-xs uppercase tracking-[0.12em] text-ink/50">
          <th className="w-10 pb-3 font-semibold">#</th>
          <th className="pb-3 font-semibold">Criterion</th>
          <th className="hidden pb-3 font-semibold sm:table-cell">What we look for</th>
        </tr>
      </thead>
      <tbody>
        {site.criteria.map((item, index) => (
          <tr key={item.title} className="border-b border-plum/10 align-top">
            <td className="index-label py-4 text-gold-600">{`0${index + 1}`}</td>
            <td className="py-4 pr-6 font-semibold text-plum">
              {item.title}
              <span className="mt-1 block font-normal text-ink/60 sm:hidden">{item.text.replace("*", "")}</span>
            </td>
            <td className="hidden py-4 text-ink/70 sm:table-cell">{item.text.replace("*", "")}</td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}

const exchangeRows = [
  { label: "Company pays with", cash: "Cash", media: "Equity" },
  { label: "Effect on runway", cash: "Drawn down", media: "Preserved" },
  { label: "Media reach", cash: "Limited by budget", media: "Premium national inventory" },
  { label: "Media partner’s incentive", cash: "One-time fee", media: "Long-term ownership" },
];

function Exchange() {
  return (
    <div className="grid grid-cols-[1.1fr_1fr_1fr] text-[13px] sm:text-[15px]">
      <div className="border-b border-plum pb-3 pt-3" />
      <div className="border-b border-plum/30 pb-3 pl-3 sm:pl-4 pt-3 text-xs font-semibold uppercase tracking-[0.1em] text-ink/45">Cash marketing</div>
      <div className="border-b-[3px] border-plum bg-plum/[0.04] pb-3 pl-3 sm:pl-4 pt-3 text-xs font-semibold uppercase tracking-[0.1em] text-plum">Media round</div>
      {exchangeRows.map((row) => (
        <div key={row.label} className="contents">
          <div className="border-b border-plum/10 py-4 pr-4 font-semibold text-plum">{row.label}</div>
          <div className="border-b border-plum/10 py-4 pl-3 sm:pl-4 text-ink/50">{row.cash}</div>
          <div className="border-b border-plum/10 bg-plum/[0.04] py-4 pl-3 sm:pl-4 font-medium text-plum">{row.media}</div>
        </div>
      ))}
    </div>
  );
}

const footprint = [
  { value: "150+", label: "Owned and affiliate networks" },
  { value: "100+", label: "U.S. markets reached" },
  { value: "6,000+", label: "Out-of-home locations" },
  { value: "1,400", label: "Theaters" },
  { value: "18,100+", label: "Screens" },
  { value: "16", label: "Media and service partners" },
];

const channels = ["Broadcast TV", "Streaming", "Cinema", "Out-of-home", "Digital", "Live sports"];

function Footprint() {
  return (
    <div>
      <dl className="grid grid-cols-2 border-l border-t border-plum/10 sm:grid-cols-3">
        {footprint.map((item) => (
          <div key={item.label} className="flex flex-col-reverse justify-end border-b border-r border-plum/10 p-5">
            <dt className="mt-1 text-sm text-ink/60">{item.label}</dt>
            <dd className="stat text-3xl text-plum md:text-[2.5rem]">{item.value}</dd>
          </div>
        ))}
      </dl>
      <p className="mt-6 text-xs font-semibold uppercase tracking-[0.12em] text-ink/45">Channels</p>
      <p className="mt-2 text-[15px] text-plum">{channels.join("  ·  ")}</p>
    </div>
  );
}

function Alignment() {
  return (
    <div>
      <svg viewBox="0 0 560 260" className="w-full" role="img" aria-label="Illustrative chart: company value and media partner equity rise together over time, while a cash ad sale is a one-time payment.">
        {[0, 1, 2, 3].map((i) => (
          <line key={i} x1="40" x2="540" y1={30 + i * 60} y2={30 + i * 60} stroke="#220826" strokeOpacity="0.08" />
        ))}
        <line x1="40" x2="540" y1="210" y2="210" stroke="#220826" strokeOpacity="0.4" />
        <path d="M40 200 C 160 190, 260 160, 340 120 S 480 50, 540 36" fill="none" stroke="#220826" strokeWidth="2.5" className="[stroke-dasharray:700] [animation:draw-long_1.4s_ease-out_both]" />
        <path d="M40 205 C 160 200, 260 186, 340 166 S 480 130, 540 122 L540 210 L40 210 Z" fill="#CEAB26" fillOpacity="0.18" />
        <path d="M40 205 C 160 200, 260 186, 340 166 S 480 130, 540 122" fill="none" stroke="#A88A17" strokeWidth="2" />
        <path d="M40 210 L90 210 L90 182 L140 182 L140 210 L540 210" fill="none" stroke="#1B1915" strokeOpacity="0.45" strokeWidth="1.5" strokeDasharray="4 4" />
        <text x="40" y="236" fontSize="12" fill="#1B1915" fillOpacity="0.5">Investment</text>
        <text x="540" y="236" fontSize="12" fill="#1B1915" fillOpacity="0.5" textAnchor="end">Time</text>
        <text x="96" y="176" fontSize="11" fill="#1B1915" fillOpacity="0.55">Campaign</text>
      </svg>
      <ul className="mt-6 grid gap-3 text-sm sm:grid-cols-3">
        <li className="flex items-center gap-3 text-plum">
          <span className="h-[3px] w-6 bg-plum" /> Company value
        </li>
        <li className="flex items-center gap-3 text-plum">
          <span className="h-3 w-6 border-t-2 border-gold-600 bg-gold/20" /> Media partners’ equity
        </li>
        <li className="flex items-center gap-3 text-ink/60">
          <span className="w-6 border-t-[1.5px] border-dashed border-ink/50" /> Cash ad sale, one-time
        </li>
      </ul>
    </div>
  );
}
