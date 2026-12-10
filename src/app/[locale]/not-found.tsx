import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";

export default function NotFound() {
  const t = useTranslations("notFound");
  return (
    <section className="mx-auto max-w-6xl px-5 py-32 md:px-8">
      <p className="font-mono text-xs text-ash">{"// 404"}</p>
      <h1 className="mt-4 text-5xl font-semibold tracking-[-0.04em] md:text-7xl">{t("title")}</h1>
      <Link href="/" className="mt-8 inline-block rounded-full bg-ink px-6 py-3 text-paper hover:bg-ember">{t("home")}</Link>
    </section>
  );
}
