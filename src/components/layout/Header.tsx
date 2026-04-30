"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { cn } from "@/lib/cn";
import { type Locale, dirFor } from "@/i18n/config";
import { t } from "@/i18n/dictionaries";

export function Header({ locale }: { locale: Locale }) {
  const [hidden, setHidden] = useState(false);
  const lastY = useRef(0);
  const ticking = useRef(false);
  const [open, setOpen] = useState(false);

  // Partially-persistent header: hide on scroll-down, reveal on scroll-up.
  useEffect(() => {
    const onScroll = () => {
      if (ticking.current) return;
      ticking.current = true;
      window.requestAnimationFrame(() => {
        const y = window.scrollY;
        const goingDown = y > lastY.current && y > 120;
        setHidden(goingDown);
        lastY.current = y;
        ticking.current = false;
      });
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const otherLocale: Locale = locale === "he" ? "en" : "he";
  const homeHref = `/${locale}`;
  const dir = dirFor(locale);

  const nav = [
    { href: `/${locale}/recipes`, label: t(locale, "nav.recipes") },
    { href: `/${locale}/categories`, label: t(locale, "nav.categories") },
    { href: `/${locale}/shop`, label: t(locale, "nav.shop") },
    { href: `/${locale}/about`, label: t(locale, "nav.about") },
  ];

  return (
    <header
      className={cn(
        "sticky top-0 z-50 border-b border-cocoa/10 bg-cream/95 backdrop-blur transition-transform duration-300",
        hidden ? "-translate-y-full" : "translate-y-0",
      )}
      dir={dir}
    >
      <div className="container-wide flex h-16 items-center justify-between gap-4 md:h-[88px]">
        <Link
          href={homeHref}
          aria-label="Cookie Monster — Toni Mashiah"
          className="flex items-center gap-2 font-display text-xl font-bold text-cocoa md:text-2xl"
        >
          <Logo />
          <span className="sr-only">
            {locale === "he" ? "מפלצת העוגיות" : "Cookie Monster"}
          </span>
        </Link>

        <nav
          aria-label={t(locale, "nav.recipes")}
          className="hidden md:block"
        >
          <ul className="flex items-center gap-2">
            {nav.map((n) => (
              <li key={n.href}>
                <Link
                  href={n.href}
                  className="rounded-full px-4 py-2 text-sm font-semibold text-cocoa hover:bg-cocoa/5"
                >
                  {n.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex items-center gap-1">
          <Link
            href={`/${locale}/search`}
            aria-label={t(locale, "nav.search")}
            className="btn-ghost"
          >
            <SearchIcon className="h-5 w-5" aria-hidden="true" />
          </Link>
          <Link
            href={`/${otherLocale}`}
            hrefLang={otherLocale}
            aria-label={t(locale, "lang.switch")}
            className="rounded-full px-3 py-2 text-sm font-semibold text-cocoa hover:bg-cocoa/5"
          >
            {otherLocale === "he" ? "עברית" : "EN"}
          </Link>
          <button
            type="button"
            aria-label="Menu"
            aria-expanded={open}
            aria-controls="mobile-nav"
            onClick={() => setOpen((v) => !v)}
            className="btn-ghost md:hidden"
          >
            <BurgerIcon className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>
      </div>

      {open && (
        <nav id="mobile-nav" aria-label={t(locale, "nav.recipes")} className="md:hidden">
          <ul className="container-wide flex flex-col gap-1 pb-3">
            {nav.map((n) => (
              <li key={n.href}>
                <Link
                  href={n.href}
                  onClick={() => setOpen(false)}
                  className="block rounded-lg px-4 py-3 text-base font-semibold text-cocoa hover:bg-cocoa/5"
                >
                  {n.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      )}
    </header>
  );
}

function Logo() {
  // Inline SVG keeps the logo dependency-free and FOUT-proof (matrix #24).
  return (
    <svg
      width="40"
      height="40"
      viewBox="0 0 40 40"
      fill="none"
      aria-hidden="true"
      role="img"
    >
      <circle cx="20" cy="20" r="18" fill="#3B2417" />
      <circle cx="13" cy="16" r="2" fill="#FBF6EE" />
      <circle cx="27" cy="16" r="2" fill="#FBF6EE" />
      <circle cx="13" cy="16" r="1" fill="#3B2417" />
      <circle cx="27" cy="16" r="1" fill="#3B2417" />
      <path
        d="M11 25c2.5 3 6 4.5 9 4.5s6.5-1.5 9-4.5"
        stroke="#C77B3F"
        strokeWidth="2.5"
        strokeLinecap="round"
      />
      <circle cx="9" cy="29" r="1.6" fill="#C77B3F" />
      <circle cx="32" cy="27" r="1.4" fill="#C77B3F" />
    </svg>
  );
}

function SearchIcon(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" {...props}>
      <circle cx="11" cy="11" r="7" />
      <path d="m20 20-3.5-3.5" strokeLinecap="round" />
    </svg>
  );
}
function BurgerIcon(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" {...props}>
      <path d="M4 7h16M4 12h16M4 17h16" strokeLinecap="round" />
    </svg>
  );
}
