import type { Metadata } from "next";
import { routing, type Locale } from "@/i18n/routing";

export const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL ?? "https://smedja.gr").replace(/\/$/, "");
export const SITE_NAME = "Smedja";

/** Path for a locale, matching next-intl's `as-needed` prefix (EL has no prefix). */
export function localePath(locale: Locale, path = "/") {
  const p = path === "/" ? "" : path;
  if (locale === routing.defaultLocale) return p || "/";
  return `/${locale}${p}`;
}

export const absoluteUrl = (locale: Locale, path = "/") => `${SITE_URL}${localePath(locale, path)}`;

/** canonical + hreflang (el, en, x-default) for a path that exists in every locale. */
export function alternates(locale: Locale, path = "/", locales: readonly Locale[] = routing.locales) {
  const languages: Record<string, string> = {};
  for (const l of locales) languages[l] = absoluteUrl(l, path);
  languages["x-default"] = absoluteUrl(routing.defaultLocale, path);
  return { canonical: absoluteUrl(locale, path), languages };
}

/** Standard per-page metadata: title, description, canonical, hreflang, Open Graph. */
export function pageMetadata({
  locale,
  path,
  title,
  description,
  type = "website",
  absoluteTitle = false,
  extra,
}: {
  locale: Locale;
  path: string;
  title: string;
  description: string;
  type?: "website" | "article";
  absoluteTitle?: boolean;
  extra?: Partial<Metadata>;
}): Metadata {
  const ogTitle = absoluteTitle ? title : `${title} · ${SITE_NAME}`;
  // Page-level openGraph replaces the parent's, so the generated image is set explicitly.
  const image = { url: localePath(locale, "/opengraph-image"), width: 1200, height: 630, alt: SITE_NAME };
  return {
    title: absoluteTitle ? { absolute: title } : title,
    description,
    alternates: alternates(locale, path),
    openGraph: {
      type,
      siteName: SITE_NAME,
      locale: locale === "el" ? "el_GR" : "en_US",
      alternateLocale: locale === "el" ? ["en_US"] : ["el_GR"],
      url: absoluteUrl(locale, path),
      title: ogTitle,
      description,
      images: [image],
    },
    twitter: { card: "summary_large_image", title: ogTitle, description, images: [image.url] },
    ...extra,
  };
}

/** Renders a JSON-LD script tag. */
export function jsonLd(data: unknown) {
  return { __html: JSON.stringify(data).replace(/</g, "\\u003c") };
}

export const ORG_ID = `${SITE_URL}/#organization`;
export const WEBSITE_ID = `${SITE_URL}/#website`;

/** Organization + WebSite graph, rendered on every page. */
export function siteSchema(locale: Locale, description: string, services: { name: string; path: string }[]) {
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": ["ProfessionalService", "Organization"],
        "@id": ORG_ID,
        name: SITE_NAME,
        url: SITE_URL,
        logo: `${SITE_URL}/icon.svg`,
        image: `${SITE_URL}${localePath(locale, "/opengraph-image")}`,
        email: "hello@smedja.gr",
        description,
        address: { "@type": "PostalAddress", addressCountry: "GR" },
        areaServed: [{ "@type": "Country", name: "Greece" }, { "@type": "Place", name: "Europe" }],
        knowsLanguage: ["el", "en"],
        knowsAbout: [
          "Web design", "Web development", "E-commerce", "Mobile app development",
          "Business automation", "Artificial intelligence", "SEO", "Next.js", "React Native",
        ],
        hasOfferCatalog: {
          "@type": "OfferCatalog",
          name: locale === "el" ? "Υπηρεσίες" : "Services",
          itemListElement: services.map((s) => ({
            "@type": "Offer",
            itemOffered: { "@type": "Service", name: s.name, url: absoluteUrl(locale, s.path) },
          })),
        },
      },
      {
        "@type": "WebSite",
        "@id": WEBSITE_ID,
        url: SITE_URL,
        name: SITE_NAME,
        inLanguage: ["el-GR", "en"],
        publisher: { "@id": ORG_ID },
      },
    ],
  };
}

export function breadcrumbSchema(locale: Locale, items: { name: string; path: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((it, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: it.name,
      item: absoluteUrl(locale, it.path),
    })),
  };
}
