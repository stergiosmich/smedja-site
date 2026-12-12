import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import { routing, type Locale } from "@/i18n/routing";
import { Eyebrow } from "@/components/Grid";
import { Cta, Faq, PageHead, Process, SERVICE_KEYS } from "@/components/sections";
import { JsonLd } from "@/components/JsonLd";
import { absoluteUrl, breadcrumbSchema, ORG_ID, pageMetadata } from "@/lib/seo";

type Key = (typeof SERVICE_KEYS)[number];
const isKey = (k: string): k is Key => (SERVICE_KEYS as readonly string[]).includes(k);

export const dynamicParams = false;

export function generateStaticParams() {
  return routing.locales.flatMap((locale) => SERVICE_KEYS.map((service) => ({ locale, service })));
}

export async function generateMetadata({ params }: PageProps<"/[locale]/services/[service]">): Promise<Metadata> {
  const { locale, service } = (await params) as { locale: Locale; service: string };
  if (!isKey(service)) return {};
  const t = await getTranslations({ locale, namespace: `services.items.${service}` });
  return pageMetadata({ locale, path: `/services/${service}`, title: t("metaTitle"), description: t("metaDescription") });
}

export default async function ServicePage({ params }: PageProps<"/[locale]/services/[service]">) {
  const { locale, service } = (await params) as { locale: Locale; service: string };
  if (!isKey(service)) notFound();
  setRequestLocale(locale);
  const t = await getTranslations("services");
  const nav = await getTranslations("nav");
  const k = service;
  const faq = t.raw(`items.${k}.faq`) as { q: string; a: string }[];
  const path = `/services/${k}`;

  const schema = [
    {
      "@context": "https://schema.org",
      "@type": "Service",
      name: t(`items.${k}.h1`),
      serviceType: t(`items.${k}.title`),
      description: t(`items.${k}.metaDescription`),
      url: absoluteUrl(locale, path),
      provider: { "@id": ORG_ID },
      areaServed: { "@type": "Country", name: "Greece" },
      inLanguage: locale,
    },
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: faq.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
    },
    breadcrumbSchema(locale, [
      { name: "Smedja", path: "/" },
      { name: nav("services"), path: "/services" },
      { name: t(`items.${k}.title`), path },
    ]),
  ];

  return (
    <>
      <JsonLd data={schema} />
      <PageHead eyebrow={`${t("title").toLowerCase()} / ${t(`items.${k}.title`).toLowerCase()}`} title={t(`items.${k}.h1`)} lead={t(`items.${k}.intro`)} />
      <section className="mx-auto grid max-w-6xl gap-12 px-5 py-16 md:grid-cols-2 md:px-8">
        <div>
          <h2 className="text-2xl font-semibold tracking-tight">{t("included")}</h2>
          <ul className="mt-6 border border-line bg-white">
            {(t.raw(`items.${k}.points`) as string[]).map((pt) => (
              <li key={pt} className="flex items-center gap-3 border-b border-line px-4 py-3 text-[15px] last:border-0">
                <span className="h-1.5 w-1.5 rounded-full bg-ember" />
                {pt}
              </li>
            ))}
          </ul>
        </div>
        <div>
          <h2 className="text-2xl font-semibold tracking-tight">{t("forWho")}</h2>
          <ul className="mt-6 space-y-3">
            {(t.raw(`items.${k}.forWho`) as string[]).map((w) => (
              <li key={w} className="flex gap-3 text-ink/75">
                <span className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-ember" />
                {w}
              </li>
            ))}
          </ul>
        </div>
      </section>
      <Process />
      <Faq title={t("faq")} items={faq} />
      <section className="mx-auto max-w-6xl px-5 pb-16 md:px-8">
        <Eyebrow>{t("others").toLowerCase()}</Eyebrow>
        <ul className="mt-4 flex flex-wrap gap-2">
          {SERVICE_KEYS.filter((o) => o !== k).map((o) => (
            <li key={o}>
              <Link href={`/services/${o}`} className="inline-block border border-line bg-white px-4 py-2 text-sm hover:border-ink">
                {t(`items.${o}.h1`)}
              </Link>
            </li>
          ))}
        </ul>
      </section>
      <Cta />
    </>
  );
}
