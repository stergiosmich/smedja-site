import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import { getTranslations, setRequestLocale } from "next-intl/server";
import type { Locale } from "@/i18n/routing";
import { projects } from "@/content/projects";
import { ProjectCard } from "@/components/ProjectCard";
import { Cta, PageHead } from "@/components/sections";

export async function generateMetadata({ params }: PageProps<"/[locale]/portfolio">): Promise<Metadata> {
  const { locale } = (await params) as { locale: Locale };
  const t = await getTranslations({ locale, namespace: "meta.work" });
  return pageMetadata({ locale, path: "/portfolio", title: t("title"), description: t("description") });
}

export default async function Portfolio({ params }: PageProps<"/[locale]/portfolio">) {
  const { locale } = (await params) as { locale: Locale };
  setRequestLocale(locale);
  const t = await getTranslations("work");
  return (
    <>
      <PageHead eyebrow={t("title").toLowerCase()} title={t("title")} lead={t("lead")} />
      <section className="mx-auto grid max-w-6xl gap-5 px-5 py-14 sm:grid-cols-2 md:px-8 lg:grid-cols-3">
        {projects.map((p) => (
          <ProjectCard key={p.slug} p={p} locale={locale} wipLabel={t("wip")} />
        ))}
      </section>
      <Cta />
    </>
  );
}
