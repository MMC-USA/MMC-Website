"use client";

import { useEffect, useState } from "react";
import { Img } from "@/components/Img";

type Slide = { src: string; company: string; note: string };

export function HeroBackdrop({ slides }: { slides: Slide[] }) {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const id = window.setInterval(() => setIndex((n) => (n + 1) % slides.length), 6500);
    return () => window.clearInterval(id);
  }, [slides.length]);

  return (
    <>
      <div className="absolute inset-0 -z-20 overflow-hidden bg-plum">
        {slides.map((slide, i) => (
          <Img
            key={slide.src}
            src={slide.src}
            alt=""
            className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-[1600ms] ${
              i === index ? "animate-ken-burns opacity-100" : "opacity-0"
            }`}
          />
        ))}
      </div>
      <div className="absolute inset-0 -z-10 bg-gradient-to-r from-plum-950 from-10% via-plum-950/75 via-45% to-plum-950/5" />
      <div className="absolute inset-x-0 top-0 -z-10 h-40 bg-gradient-to-b from-plum-950/70 to-transparent" />
      <div className="absolute inset-x-0 bottom-0 -z-10 h-2/5 bg-gradient-to-t from-plum-950 via-plum-950/60 to-transparent" />
      <div className="absolute right-6 top-28 hidden items-center gap-4 text-cream/70 md:right-10 md:flex">
        <span className="text-xs">
          <span className="text-cream">{slides[index].company}</span>
          <span className="mx-2 text-cream/30">/</span>
          {slides[index].note}
        </span>
        <span className="flex gap-1.5">
          {slides.map((slide, i) => (
            <button
              key={slide.src}
              type="button"
              aria-label={`Show ${slide.company}: ${slide.note}`}
              onClick={() => setIndex(i)}
              className={`h-px w-6 transition-colors ${i === index ? "bg-gold" : "bg-cream/30 hover:bg-cream/60"}`}
            />
          ))}
        </span>
      </div>
    </>
  );
}

type Testimonial = { name: string; role: string; kind: string; image: string; quote: string };

export function Endorsements({ items }: { items: Testimonial[] }) {
  const [index, setIndex] = useState(0);
  const item = items[index];
  const go = (step: number) => setIndex((n) => (n + step + items.length) % items.length);

  return (
    <div className="grid gap-12 lg:grid-cols-12">
      <div className="lg:col-span-4">
        <p className="eyebrow text-gold">Endorsements</p>
        <h2 className="display-2 mt-5">In their words.</h2>
        <div className="mt-10 flex items-center gap-3">
          <button
            type="button"
            onClick={() => go(-1)}
            aria-label="Previous endorsement"
            className="flex h-12 w-12 items-center justify-center border border-cream/25 transition-colors hover:border-gold hover:text-gold"
          >
            ←
          </button>
          <button
            type="button"
            onClick={() => go(1)}
            aria-label="Next endorsement"
            className="flex h-12 w-12 items-center justify-center border border-cream/25 transition-colors hover:border-gold hover:text-gold"
          >
            →
          </button>
          <span className="ml-3 text-sm tabular-nums text-cream/50">
            {String(index + 1).padStart(2, "0")} / {String(items.length).padStart(2, "0")}
          </span>
        </div>
      </div>
      <figure key={item.name} className="animate-fade-up lg:col-span-8">
        <span className="font-display text-7xl leading-none text-gold" aria-hidden>
          “
        </span>
        <blockquote className="-mt-4 font-display text-2xl leading-[1.35] text-cream md:text-[2rem]">{item.quote}</blockquote>
        <figcaption className="mt-10 flex items-center gap-4 border-t border-cream/10 pt-8">
          <Img src={item.image} alt="" className="h-14 w-14 object-cover" />
          <div>
            <p className="font-medium text-cream">{item.name}</p>
            <p className="text-sm text-cream/60">{item.role}</p>
          </div>
          <span className="eyebrow ml-auto border border-cream/15 px-3 py-1.5 text-cream/60">{item.kind}</span>
        </figcaption>
      </figure>
    </div>
  );
}
