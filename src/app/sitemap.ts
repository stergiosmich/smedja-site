import type { MetadataRoute } from "next";
import { routing, type Locale } from "@/i18n/routing";
import { projects } from "@/content/projects";
import { getPost, getPosts } from "@/content/blog";
import { SERVICE_KEYS } from "@/components/sections";
import { absoluteUrl, alternates } from "@/lib/seo";

// While the coming-soon gate is on (SITE_LIVE unset), smedja.gr serves only the
// coming-soon page, so the sitemap lists just the two home URLs.
const LIVE = process.env.SITE_LIVE === "1";

function entry(path: string, priority: number, locales: readonly Locale[] = routing.locales, lastModified?: string) {
  const { languages } = alternates(routing.defaultLocale, path, locales);
  return locales.map((l) => ({
    url: absoluteUrl(l, path),
    lastModified: lastModified ? new Date(lastModified) : new Date(),
    priority,
    alternates: { languages },
  }));
}

export default function sitemap(): MetadataRoute.Sitemap {
  if (!LIVE) return entry("/", 1);
  const slugs = new Set(routing.locales.flatMap((l) => getPosts(l).map((p) => p.slug)));
  return [
    ...entry("/", 1),
    ...entry("/services", 0.9),
    ...SERVICE_KEYS.flatMap((k) => entry(`/services/${k}`, 0.9)),
    ...entry("/portfolio", 0.7),
    ...projects.flatMap((p) => entry(`/portfolio/${p.slug}`, 0.6)),
    ...entry("/about", 0.5),
    ...entry("/contact", 0.6),
    ...entry("/blog", 0.6),
    ...[...slugs].flatMap((slug) => {
      const locales = routing.locales.filter((l) => getPost(l, slug));
      return entry(`/blog/${slug}`, 0.5, locales, getPost(locales[0], slug)?.date);
    }),
  ];
}
