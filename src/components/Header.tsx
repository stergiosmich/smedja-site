"use client";

import { useState } from "react";
import { useLocale, useTranslations } from "next-intl";
import { Link, usePathname } from "@/i18n/navigation";
import { Logo } from "./Logo";

const items = [
  ["services", "/services"],
  ["work", "/portfolio"],
  ["blog", "/blog"],
  ["about", "/about"],
] as const;

export function Header() {
  const t = useTranslations("nav");
  const locale = useLocale();
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const other = locale === "el" ? "en" : "el";

  return (
    <header className="sticky top-0 z-50 border-b border-line bg-paper/85 backdrop-blur">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-5 md:px-8">
        <Link href="/" className="text-xl" onClick={() => setOpen(false)}>
          <Logo />
        </Link>
        <nav className="hidden items-center gap-8 text-[15px] md:flex">
          {items.map(([k, href]) => (
            <Link
              key={k}
              href={href}
              className={`transition-colors hover:text-ember ${
                pathname.startsWith(href) ? "text-ink" : "text-ink/60"
              }`}
            >
              {t(k)}
            </Link>
          ))}
          <Link
            href={pathname}
            locale={other}
            className="font-mono text-xs uppercase text-ash hover:text-ink"
            aria-label={other === "en" ? "English" : "Ελληνικά"}
          >
            {other}
          </Link>
          <Link
            href="/contact"
            className="rounded-full bg-ink px-5 py-2.5 text-sm font-medium text-paper transition-colors hover:bg-ember"
          >
            {t("cta")}
          </Link>
        </nav>
        <button
          className="flex h-11 w-11 items-center justify-center md:hidden"
          onClick={() => setOpen(!open)}
          aria-expanded={open}
          aria-label={open ? t("close") : t("menu")}
        >
          <span className="relative block h-3 w-6">
            <span className={`absolute left-0 h-[1.5px] w-6 bg-ink transition-transform ${open ? "top-1.5 rotate-45" : "top-0"}`} />
            <span className={`absolute left-0 h-[1.5px] w-6 bg-ink transition-transform ${open ? "top-1.5 -rotate-45" : "top-3"}`} />
          </span>
        </button>
      </div>
      {open && (
        <nav className="border-t border-line bg-paper px-5 pb-8 pt-4 md:hidden">
          {[...items, ["contact", "/contact"] as const].map(([k, href]) => (
            <Link
              key={k}
              href={href}
              onClick={() => setOpen(false)}
              className="block border-b border-line py-4 text-2xl font-medium tracking-tight"
            >
              {t(k)}
            </Link>
          ))}
          <Link href={pathname} locale={other} onClick={() => setOpen(false)} className="mt-6 inline-block font-mono text-sm uppercase text-ash">
            {other === "en" ? "English" : "Ελληνικά"}
          </Link>
        </nav>
      )}
    </header>
  );
}
