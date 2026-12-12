import type { Metadata } from "next";
import { getTranslations, setRequestLocale } from "next-intl/server";
import type { Locale } from "@/i18n/routing";
import { Logo } from "@/components/Logo";
import { EMAIL } from "@/components/Footer";
import { Eyebrow, GridBg, Rich } from "@/components/Grid";
import { ContactForm } from "@/components/ContactForm";
import { SiteSchema } from "@/components/SiteSchema";
import { pageMetadata } from "@/lib/seo";

// Indexable on purpose: while the gate is on, smedja.gr serves this page on every
// path, so it canonicalises to the home URL and lets Google start learning the
// brand and the domain before launch.
export async function generateMetadata({ params }: PageProps<"/[locale]/coming-soon">): Promise<Metadata> {
  const { locale } = (await params) as { locale: Locale };
  const t = await getTranslations({ locale, namespace: "meta.comingSoon" });
  return pageMetadata({ locale, path: "/", title: t("title"), description: t("description"), absoluteTitle: true });
}

export default async function ComingSoon({ params }: PageProps<"/[locale]/coming-soon">) {
  const { locale } = (await params) as { locale: Locale };
  setRequestLocale(locale);
  const t = await getTranslations("comingSoon");
  const other = locale === "el" ? "/en" : "/";

  return (
    <div className="relative flex min-h-screen flex-col overflow-hidden">
      <SiteSchema locale={locale} />
      <GridBg />
      <header className="relative mx-auto flex w-full max-w-6xl items-center justify-between px-5 py-6 md:px-8">
        <Logo className="text-xl" />
        {/* Plain <a>: the gate rewrites every path, so locale links must hit the proxy */}
        <a href={other} className="font-mono text-xs uppercase text-ash hover:text-ink">{t("switch")}</a>
      </header>
      <main className="relative mx-auto grid w-full max-w-6xl flex-1 items-center gap-14 px-5 py-12 md:grid-cols-[1.2fr_1fr] md:px-8">
        <div>
          <Eyebrow>coming soon</Eyebrow>
          <h1 className="mt-5 text-[clamp(2.75rem,7vw,5.5rem)] font-semibold leading-[0.98] tracking-[-0.045em] text-balance">
            <Rich html={t.raw("title")} />
          </h1>
          <p className="mt-7 max-w-lg text-lg leading-relaxed text-ink/70">{t("lead")}</p>
          <a href={`mailto:${EMAIL}`} className="mt-8 inline-block text-xl font-medium underline decoration-ember decoration-2 underline-offset-[6px] hover:text-ember">
            {EMAIL}
          </a>
          <p className="mt-10 font-mono text-xs text-ash">{t("note")}</p>
        </div>
        <ContactForm />
      </main>
      <footer className="relative mx-auto w-full max-w-6xl px-5 py-6 font-mono text-xs text-ash md:px-8">
        © {new Date().getFullYear()} Smedja
      </footer>
    </div>
  );
}
