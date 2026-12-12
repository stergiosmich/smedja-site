import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import { getTranslations, setRequestLocale } from "next-intl/server";
import type { Locale } from "@/i18n/routing";
import { ContactForm } from "@/components/ContactForm";
import { EMAIL } from "@/components/Footer";
import { Eyebrow } from "@/components/Grid";

export async function generateMetadata({ params }: PageProps<"/[locale]/contact">): Promise<Metadata> {
  const { locale } = (await params) as { locale: Locale };
  const t = await getTranslations({ locale, namespace: "meta.contact" });
  return pageMetadata({ locale, path: "/contact", title: t("title"), description: t("description") });
}

export default async function Contact({ params }: PageProps<"/[locale]/contact">) {
  const { locale } = (await params) as { locale: Locale };
  setRequestLocale(locale);
  const t = await getTranslations("contact");
  return (
    <section className="mx-auto grid max-w-6xl gap-14 px-5 py-16 md:grid-cols-[1fr_1.2fr] md:px-8 md:py-24">
      <div>
        <Eyebrow>{t("title").toLowerCase()}</Eyebrow>
        <h1 className="mt-4 text-5xl font-semibold leading-[1] tracking-[-0.045em] md:text-7xl">{t("title")}</h1>
        <p className="mt-6 max-w-md text-lg leading-relaxed text-ink/70">{t("lead")}</p>
        <p className="mt-10 text-ink/70">
          {t("orEmail")}{" "}
          <a href={`mailto:${EMAIL}`} className="font-medium text-ink underline decoration-ember underline-offset-4">{EMAIL}</a>
        </p>
        <p className="mt-2 font-mono text-xs text-ash">{t("based")}</p>
      </div>
      <ContactForm />
    </section>
  );
}
