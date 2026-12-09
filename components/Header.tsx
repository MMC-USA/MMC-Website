"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { nav, site } from "@/lib/content";
import { GetInTouch } from "./ui";
import { Img } from "@/components/Img";

function isCurrent(pathname: string, href: string) {
  if (href === "/") return pathname === "/";
  return pathname === href || pathname.startsWith(`${href}/`);
}

const links = nav.filter((item) => item.href !== "/" && item.href !== "/contact");

export function Header() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
  }, [open]);

  const solid = scrolled && !open;

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-[background-color,border-color,backdrop-filter] duration-500 ${
        solid ? "border-b border-plum/10 bg-cream/90 backdrop-blur-md" : "border-b border-transparent bg-transparent"
      }`}
    >
      <p className="bg-plum px-4 py-2 text-center text-[13px] leading-snug text-cream">
        Mercurius Media Capital is becoming Mercurius Venture Capital. <span className="text-gold">mercurius.vc</span> arrives early next year.
      </p>
      <div className="shell flex h-16 items-center justify-between gap-8 md:h-20">
        <Link href="/" className="relative z-10 shrink-0" aria-label="Mercurius Media Capital, home">
          <Img src={solid ? site.logo : site.logoLight} alt="" className="h-9 w-auto md:h-10" />
        </Link>

        <nav className="hidden lg:block" aria-label="Primary">
          <ul className="flex items-center gap-9">
            {links.map((item) => {
              const current = isCurrent(pathname, item.href);
              return (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    aria-current={current ? "page" : undefined}
                    className={`relative text-[14px] font-medium transition-colors after:absolute after:-bottom-1.5 after:left-0 after:h-px after:bg-current after:transition-all ${
                      current ? "after:w-full" : "after:w-0 hover:after:w-full"
                    } ${solid ? "text-plum" : "text-cream/90 hover:text-cream"}`}
                  >
                    {item.label}
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>

        <div className="hidden lg:block">
          <GetInTouch tone={solid ? "plum" : "gold"} className="h-11 px-5 text-sm" />
        </div>

        <button
          type="button"
          className={`relative z-10 flex h-11 w-11 items-center justify-center lg:hidden ${solid ? "text-plum" : "text-cream"}`}
          aria-expanded={open}
          aria-label={open ? "Close menu" : "Open menu"}
          onClick={() => setOpen((value) => !value)}
        >
          <span className="relative block h-3 w-6">
            <span className={`absolute left-0 block h-px w-6 bg-current transition-transform ${open ? "top-1.5 rotate-45" : "top-0"}`} />
            <span className={`absolute left-0 block h-px w-6 bg-current transition-transform ${open ? "top-1.5 -rotate-45" : "top-3"}`} />
          </span>
        </button>
      </div>

      {open ? (
        <div className="fixed inset-0 bg-plum text-cream lg:hidden">
          <nav className="shell flex h-full flex-col justify-between pb-10 pt-28" aria-label="Mobile">
            <ul className="space-y-2">
              {nav.map((item) => (
                <li key={item.href}>
                  <Link href={item.href} className="font-display text-4xl leading-tight tracking-[-0.02em]">
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
            <div className="space-y-2 text-cream/70">
              <a href="mailto:info@mmc.us" className="block text-lg text-cream">
                info@mmc.us
              </a>
              <p>Redwood City, California</p>
            </div>
          </nav>
        </div>
      ) : null}
    </header>
  );
}
