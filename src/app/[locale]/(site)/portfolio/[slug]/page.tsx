import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import { routing, type Locale } from "@/i18n/routing";
import { getProject, projects } from "@/content/projects";
import { ProjectVisual } from "@/components/ProjectVisual";
import { Eyebrow } from "@/components/Grid";
import { Cta } from "@/components/sections";
import { JsonLd } from "@/components/JsonLd";
import { breadcrumbSchema, pageMetadata } from "@/lib/seo";

export function generateStaticParams() {
  return routing.locales.flatMap((locale) => projects.map((p) => ({ locale, slug: p.slug })));
}

export async function generateMetadata({ params }: PageProps<"/[locale]/portfolio/[slug]">): Promise<Metadata> {
  const { locale, slug } = (await params) as { locale: Locale; slug: string };
  const p = getProject(slug);
  if (!p) return {};
  return pageMetadata({ locale, path: `/portfolio/${slug}`, title: `${p.name}: ${p.type[locale]}`, description: p.summary[locale] });
}

export default async function ProjectPage({ params }: PageProps<"/[locale]/portfolio/[slug]">) {
  const { locale, slug } = (await params) as { locale: Locale; slug: string };
  setRequestLocale(locale);
  const p = getProject(slug);
  if (!p) notFound();
  const t = await getTranslations("work");
  const idx = projects.indexOf(p);
  const next = projects[(idx + 1) % projects.length];

  return (
    <>
      <JsonLd
        data={breadcrumbSchema(locale, [
          { name: "Smedja", path: "/" },
          { name: t("title"), path: "/portfolio" },
          { name: p.name, path: `/portfolio/${p.slug}` },
        ])}
      />
      <section className="mx-auto max-w-6xl px-5 pt-12 md:px-8 md:pt-16">
        <Link href="/portfolio" className="font-mono text-xs text-ash hover:text-ink">← {t("back")}</Link>
        <div className="mt-8 grid gap-10 md:grid-cols-[1.5fr_1fr] md:items-end">
          <div>
            <Eyebrow>№ {p.no} · {p.type[locale]}</Eyebrow>
            <h1 className="mt-4 text-5xl font-semibold leading-[1] tracking-[-0.045em] md:text-7xl">{p.name}</h1>
            <p className="mt-6 max-w-xl text-xl leading-relaxed text-ink/70">{p.summary[locale]}</p>
          </div>
          <dl className="border border-ink bg-white text-sm">
            <div className="flex justify-between border-b border-line px-4 py-3"><dt className="font-mono text-xs text-ash">{t("year").toLowerCase()}</dt><dd>{p.year}</dd></div>
            <div className="flex justify-between border-b border-line px-4 py-3"><dt className="font-mono text-xs text-ash">{t("status").toLowerCase()}</dt><dd className="flex items-center gap-2"><span className={`h-1.5 w-1.5 rounded-full ${p.status === "live" ? "bg-ember" : "bg-ash"}`} />{t(p.status)}</dd></div>
            {p.spec.map((s) => (
              <div key={s.k.en} className="flex justify-between border-b border-line px-4 py-3"><dt className="font-mono text-xs text-ash">{s.k[locale]}</dt><dd>{s.v[locale]}</dd></div>
            ))}
            <div className="flex justify-between px-4 py-3"><dt className="font-mono text-xs text-ash">stack</dt><dd>{p.stack.join(" · ")}</dd></div>
          </dl>
        </div>
      </section>
      <section className="mx-auto mt-12 max-w-6xl px-5 md:px-8">
        <div className="border border-line"><ProjectVisual p={p} large /></div>
      </section>
      <section className="mx-auto grid max-w-6xl gap-12 px-5 py-20 md:grid-cols-[1fr_1fr_0.8fr] md:px-8">
        <div>
          <h2 className="text-sm font-semibold">{t("challenge")}</h2>
          <p className="mt-3 leading-relaxed text-ink/75">{p.challenge[locale]}</p>
        </div>
        <div>
          <h2 className="text-sm font-semibold">{t("solution")}</h2>
          <p className="mt-3 leading-relaxed text-ink/75">{p.solution[locale]}</p>
        </div>
        <div>
          <h2 className="text-sm font-semibold">{t("features")}</h2>
          <ul className="mt-3 space-y-2">
            {p.features[locale].map((f) => (
              <li key={f} className="flex items-center gap-3 text-ink/75"><span className="h-1.5 w-1.5 rounded-full bg-ember" />{f}</li>
            ))}
          </ul>
          {p.url && (
            <a href={p.url} target="_blank" rel="noopener" className="mt-8 inline-flex rounded-full border border-ink px-5 py-2.5 text-sm font-medium hover:bg-ink hover:text-paper">
              {t("visit")} ↗
            </a>
          )}
        </div>
      </section>
      <Link href={`/portfolio/${next.slug}`} className="group block border-t border-line">
        <div className="mx-auto flex max-w-6xl items-baseline justify-between px-5 py-12 md:px-8">
          <span className="font-mono text-xs text-ash">{t("next")}</span>
          <span className="text-3xl font-semibold tracking-tight transition-colors group-hover:text-ember md:text-5xl">{next.name} →</span>
        </div>
      </Link>
      <Cta />
    </>
  );
}
