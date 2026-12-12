import { getTranslations } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import { Eyebrow, Rich } from "./Grid";

export const SERVICE_KEYS = ["websites", "eshops", "webapps", "mobile", "automations", "care"] as const;
export const PROCESS_KEYS = ["discover", "design", "build", "launch"] as const;

export async function Process() {
  const t = await getTranslations();
  return (
    <section className="mx-auto max-w-6xl px-5 py-20 md:px-8">
      <Eyebrow>{t("home.processTitle").toLowerCase()}</Eyebrow>
      <h2 className="mt-3 text-3xl font-semibold tracking-tight md:text-4xl">{t("home.processTitle")}</h2>
      <ol className="mt-10 grid gap-px border border-line bg-line md:grid-cols-4">
        {PROCESS_KEYS.map((k, i) => (
          <li key={k} className="bg-paper p-6">
            <span className="font-mono text-xs text-ember">0{i + 1}</span>
            <h3 className="mt-6 text-lg font-semibold">{t(`services.process.${k}.title`)}</h3>
            <p className="mt-2 text-[15px] leading-relaxed text-ink/70">{t(`services.process.${k}.body`)}</p>
          </li>
        ))}
      </ol>
    </section>
  );
}

export async function Cta() {
  const t = await getTranslations();
  return (
    <section className="relative overflow-hidden border-t border-line">
      <div className="mx-auto max-w-6xl px-5 py-24 md:px-8">
        <h2 className="max-w-3xl text-4xl font-semibold leading-[1.05] tracking-[-0.035em] text-balance md:text-6xl">
          <Rich html={t.raw("home.ctaTitle")} />
        </h2>
        <p className="mt-5 max-w-xl text-lg text-ink/70">{t("home.ctaLead")}</p>
        <Link
          href="/contact"
          className="mt-8 inline-flex items-center gap-2 rounded-full bg-ember px-7 py-4 font-medium text-white transition-colors hover:bg-ink"
        >
          {t("home.primary")} →
        </Link>
      </div>
    </section>
  );
}

export function PageHead({ eyebrow, title, lead }: { eyebrow: string; title: string; lead?: string }) {
  return (
    <section className="relative border-b border-line">
      <div className="mx-auto max-w-6xl px-5 pb-14 pt-16 md:px-8 md:pt-24">
        <Eyebrow>{eyebrow}</Eyebrow>
        <h1 className="mt-4 text-5xl font-semibold leading-[1] tracking-[-0.045em] md:text-7xl">{title}</h1>
        {lead && <p className="mt-6 max-w-2xl text-lg leading-relaxed text-ink/70 md:text-xl">{lead}</p>}
      </div>
    </section>
  );
}

export function Faq({ title, items }: { title: string; items: { q: string; a: string }[] }) {
  return (
    <section className="mx-auto max-w-6xl px-5 py-20 md:px-8">
      <h2 className="text-3xl font-semibold tracking-tight md:text-4xl">{title}</h2>
      <dl className="mt-10 border-t border-ink">
        {items.map((it) => (
          <div key={it.q} className="grid gap-3 border-b border-line py-6 md:grid-cols-[1fr_1.4fr] md:gap-10">
            <dt className="text-lg font-medium">{it.q}</dt>
            <dd className="leading-relaxed text-ink/70">{it.a}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
