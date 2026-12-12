import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import { getTranslations, setRequestLocale } from "next-intl/server";
import type { Locale } from "@/i18n/routing";
import { Link } from "@/i18n/navigation";
import { Cta, PageHead, Process, SERVICE_KEYS } from "@/components/sections";

export async function generateMetadata({ params }: PageProps<"/[locale]/services">): Promise<Metadata> {
  const { locale } = (await params) as { locale: Locale };
  const t = await getTranslations({ locale, namespace: "meta.services" });
  return pageMetadata({ locale, path: "/services", title: t("title"), description: t("description") });
}

export default async function Services({ params }: PageProps<"/[locale]/services">) {
  const { locale } = (await params) as { locale: Locale };
  setRequestLocale(locale);
  const t = await getTranslations("services");

  return (
    <>
      <PageHead eyebrow={t("title").toLowerCase()} title={t("title")} lead={t("lead")} />
      <section className="mx-auto max-w-6xl px-5 py-12 md:px-8">
        {SERVICE_KEYS.map((k, i) => (
          <article id={k} key={k} className="grid scroll-mt-24 gap-6 border-b border-line py-12 md:grid-cols-[4rem_1fr_1fr]">
            <span className="font-mono text-xs text-ember">0{i + 1}</span>
            <div>
              <h2 className="text-3xl font-semibold tracking-tight md:text-4xl">
                <Link href={`/services/${k}`} className="transition-colors hover:text-ember">{t(`items.${k}.h1`)}</Link>
              </h2>
              <p className="mt-4 max-w-md text-lg leading-relaxed text-ink/70">{t(`items.${k}.body`)}</p>
              <Link href={`/services/${k}`} className="mt-5 inline-block text-sm font-medium underline decoration-ember underline-offset-4 hover:text-ember">
                {t("more")} →
              </Link>
            </div>
            <ul className="self-end border border-line bg-white">
              {(t.raw(`items.${k}.points`) as string[]).map((pt) => (
                <li key={pt} className="flex items-center gap-3 border-b border-line px-4 py-3 text-[15px] last:border-0">
                  <span className="h-1.5 w-1.5 rounded-full bg-ember" />
                  {pt}
                </li>
              ))}
            </ul>
          </article>
        ))}
        <p className="mt-10 max-w-xl font-mono text-sm text-ash">{"// "}{t("noPrices")}</p>
      </section>
      <Process />
      <Cta />
    </>
  );
}
