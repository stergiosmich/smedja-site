import { setRequestLocale } from "next-intl/server";
import type { Locale } from "@/i18n/routing";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { SiteSchema } from "@/components/SiteSchema";

export default async function SiteLayout({ children, params }: LayoutProps<"/[locale]">) {
  const { locale } = (await params) as { locale: Locale };
  setRequestLocale(locale);
  return (
    <>
      <SiteSchema locale={locale} />
      <Header />
      <main className="flex-1">{children}</main>
      <Footer />
    </>
  );
}
