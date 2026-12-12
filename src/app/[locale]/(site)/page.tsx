import type { Metadata } from "next";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { pageMetadata } from "@/lib/seo";
import { Link } from "@/i18n/navigation";
import type { Locale } from "@/i18n/routing";
import { projects } from "@/content/projects";
import { Eyebrow, GridBg, Rich } from "@/components/Grid";
import { SpecCycler } from "@/components/SpecCycler";
import { ProjectCard } from "@/components/ProjectCard";
import { Cta, Faq, Process, SERVICE_KEYS } from "@/components/sections";

export async function generateMetadata({ params }: PageProps<"/[locale]">): Promise<Metadata> {
  const { locale } = (await params) as { locale: Locale };
  const t = await getTranslations({ locale, namespace: "meta" });
  return pageMetadata({ locale, path: "/", title: t("title"), description: t("description"), absoluteTitle: true });
}

export default async function Home({ params }: PageProps<"/[locale]">) {
  const { locale } = (await params) as { locale: Locale };
  setRequestLocale(locale);
  const t = await getTranslations();

  const spec = projects
    .filter((p) => p.status === "live")
    .map((p) => ({
      slug: p.slug,
      no: p.no,
      name: p.name,
      rows: [...p.spec.map((s) => ({ k: s.k[locale], v: s.v[locale] })), { k: "stack", v: p.stack.join(" · ") }],
    }));

  return (
    <>
      <section className="relative overflow-hidden border-b border-line">
        <GridBg />
        <div className="relative mx-auto grid max-w-6xl items-end gap-12 px-5 pb-20 pt-16 md:grid-cols-[1.35fr_1fr] md:px-8 md:pb-28 md:pt-28">
          <div>
            <Eyebrow>{t("home.eyebrow")}</Eyebrow>
            <h1 className="mt-5 text-[clamp(2.75rem,7vw,5.5rem)] font-semibold leading-[0.98] tracking-[-0.045em] text-balance">
              <Rich html={t.raw("home.title")} />
            </h1>
            <p className="mt-7 max-w-xl text-lg leading-relaxed text-ink/70">{t("home.lead")}</p>
            <div className="mt-9 flex flex-wrap gap-3">
              <Link href="/contact" className="rounded-full bg-ember px-6 py-3.5 font-medium text-white transition-colors hover:bg-ink">
                {t("home.primary")}
              </Link>
              <Link href="/portfolio" className="rounded-full border border-ink px-6 py-3.5 font-medium transition-colors hover:bg-ink hover:text-paper">
                {t("home.secondary")}
              </Link>
            </div>
          </div>
          <div className="flex md:justify-end">
            <SpecCycler items={spec} label={t("work.view")} />
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-5 py-20 md:px-8">
        <div className="flex items-end justify-between gap-6">
          <div>
            <Eyebrow>{t("nav.services").toLowerCase()}</Eyebrow>
            <h2 className="mt-3 text-3xl font-semibold tracking-tight md:text-4xl">{t("home.servicesTitle")}</h2>
          </div>
          <Link href="/services" className="hidden text-sm font-medium hover:text-ember md:block">{t("home.servicesMore")} →</Link>
        </div>
        <ul className="mt-10 border-t border-ink">
          {SERVICE_KEYS.map((k, i) => (
            <li key={k}>
              <Link href={`/services/${k}`} className="group grid grid-cols-[3rem_1fr] items-baseline gap-4 border-b border-line py-6 md:grid-cols-[4rem_1fr_1.2fr]">
                <span className="font-mono text-xs text-ash">0{i + 1}</span>
                <span className="text-2xl font-medium tracking-tight transition-colors group-hover:text-ember md:text-3xl">
                  {t(`services.items.${k}.title`)}
                </span>
                <span className="col-start-2 text-[15px] text-ink/60 md:col-start-3">{t(`services.items.${k}.body`)}</span>
              </Link>
            </li>
          ))}
        </ul>
      </section>

      <section className="border-y border-line bg-white">
        <div className="mx-auto max-w-6xl px-5 py-20 md:px-8">
          <div className="flex items-end justify-between gap-6">
            <div>
              <Eyebrow>{t("nav.work").toLowerCase()}</Eyebrow>
              <h2 className="mt-3 text-3xl font-semibold tracking-tight md:text-4xl">{t("home.workTitle")}</h2>
            </div>
            <Link href="/portfolio" className="text-sm font-medium hover:text-ember">{t("home.workMore")} →</Link>
          </div>
          <div className="mt-10 grid gap-5 md:grid-cols-3">
            {projects.slice(0, 3).map((p) => (
              <ProjectCard key={p.slug} p={p} locale={locale} wipLabel={t("work.wip")} />
            ))}
          </div>
        </div>
      </section>

      <Process />
      <Faq title={t("home.faqTitle")} items={t.raw("faqHome") as { q: string; a: string }[]} />
      <Cta />
    </>
  );
}
