import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import { Logo } from "./Logo";

export const EMAIL = "hello@smedja.studio";

export function Footer() {
  const t = useTranslations();
  return (
    <footer className="bg-ink text-paper">
      <div className="mx-auto grid max-w-6xl gap-10 px-5 py-16 md:grid-cols-[1.4fr_1fr_1fr] md:px-8">
        <div>
          <Logo className="text-3xl" />
          <p className="mt-3 max-w-xs text-ash">{t("footer.tagline")}</p>
        </div>
        <nav className="flex flex-col gap-2 text-paper/80">
          <Link href="/services" className="hover:text-ember">{t("nav.services")}</Link>
          <Link href="/portfolio" className="hover:text-ember">{t("nav.work")}</Link>
          <Link href="/blog" className="hover:text-ember">{t("nav.blog")}</Link>
          <Link href="/about" className="hover:text-ember">{t("nav.about")}</Link>
          <Link href="/contact" className="hover:text-ember">{t("nav.contact")}</Link>
        </nav>
        <div className="text-paper/80">
          <a href={`mailto:${EMAIL}`} className="hover:text-ember">{EMAIL}</a>
          <p className="mt-2 text-ash">{t("contact.based")}</p>
        </div>
      </div>
      <div className="mx-auto flex max-w-6xl justify-between border-t border-white/10 px-5 py-6 font-mono text-xs text-ash md:px-8">
        <span>© {new Date().getFullYear()} Smedja</span>
        <span>{t("footer.rights")}</span>
      </div>
    </footer>
  );
}
