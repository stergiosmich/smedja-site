import { getTranslations } from "next-intl/server";
import type { Locale } from "@/i18n/routing";
import { siteSchema } from "@/lib/seo";
import { SERVICE_KEYS } from "./sections";
import { JsonLd } from "./JsonLd";

export async function SiteSchema({ locale }: { locale: Locale }) {
  const t = await getTranslations({ locale });
  const services = SERVICE_KEYS.map((k) => ({ name: t(`services.items.${k}.h1`), path: `/services/${k}` }));
  return <JsonLd data={siteSchema(locale, t("meta.description"), services)} />;
}
