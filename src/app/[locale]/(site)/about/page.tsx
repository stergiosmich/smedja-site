import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import { getTranslations, setRequestLocale } from "next-intl/server";
import type { Locale } from "@/i18n/routing";
import { Cta, PageHead } from "@/components/sections";

export async function generateMetadata({ params }: PageProps<"/[locale]/about">): Promise<Metadata> {
  const { locale } = (await params) as { locale: Locale };
  const t = await getTranslations({ locale, namespace: "meta.about" });
  return pageMetadata({ locale, path: "/about", title: t("title"), description: t("description") });
}

const VALUES = ["craft", "clear", "lasting"] as const;
const STACK = ["Next.js", "React", "React Native", "TypeScript", "Tailwind", "Stripe", "Vercel", "Supabase"];

export default async function About({ params }: PageProps<"/[locale]/about">) {
  const { locale } = (await params) as { locale: Locale };
  setRequestLocale(locale);
  const t = await getTranslations("about");
  return (
    <>
      <PageHead eyebrow="smedja = forge" title={t("title")} lead={t("lead")} />
      <section className="mx-auto grid max-w-6xl gap-10 px-5 py-16 md:grid-cols-2 md:px-8">
        <p className="text-lg leading-relaxed text-ink/75">{t("p1")}</p>
        <p className="text-lg leading-relaxed text-ink/75">{t("p2")}</p>
      </section>
      <section className="mx-auto max-w-6xl px-5 pb-16 md:px-8">
        <h2 className="text-3xl font-semibold tracking-tight">{t("valuesTitle")}</h2>
        <div className="mt-8 grid gap-px border border-line bg-line md:grid-cols-3">
          {VALUES.map((k) => (
            <div key={k} className="bg-paper p-6">
              <h3 className="text-lg font-semibold">{t(`values.${k}.title`)}</h3>
              <p className="mt-2 text-ink/70">{t(`values.${k}.body`)}</p>
            </div>
          ))}
        </div>
        <h2 className="mt-16 font-mono text-xs text-ash">{"// "}{t("stackTitle").toLowerCase()}</h2>
        <ul className="mt-4 flex flex-wrap gap-2">
          {STACK.map((s) => (
            <li key={s} className="border border-line bg-white px-3 py-1.5 font-mono text-xs">{s}</li>
          ))}
        </ul>
      </section>
      <Cta />
    </>
  );
}
