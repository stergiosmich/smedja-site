import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import type { Locale } from "@/i18n/routing";
import { getPosts } from "@/content/blog";
import { PageHead } from "@/components/sections";

export async function generateMetadata({ params }: PageProps<"/[locale]/blog">): Promise<Metadata> {
  const { locale } = (await params) as { locale: Locale };
  const t = await getTranslations({ locale, namespace: "meta.blog" });
  return pageMetadata({ locale, path: "/blog", title: t("title"), description: t("description") });
}

export default async function Blog({ params }: PageProps<"/[locale]/blog">) {
  const { locale } = (await params) as { locale: Locale };
  setRequestLocale(locale);
  const t = await getTranslations("blog");
  const posts = getPosts(locale);
  const fmt = new Intl.DateTimeFormat(locale === "el" ? "el-GR" : "en-GB", { dateStyle: "long" });
  return (
    <>
      <PageHead eyebrow="blog" title={t("title")} lead={t("lead")} />
      <section className="mx-auto max-w-6xl px-5 py-10 md:px-8">
        {posts.map((p) => (
          <Link key={p.slug} href={`/blog/${p.slug}`} className="group grid gap-3 border-b border-line py-10 md:grid-cols-[12rem_1fr]">
            <span className="font-mono text-xs text-ash">{fmt.format(new Date(p.date))}</span>
            <div>
              <h2 className="text-2xl font-semibold tracking-tight transition-colors group-hover:text-ember md:text-3xl">{p.title}</h2>
              <p className="mt-2 max-w-2xl text-ink/65">{p.description}</p>
            </div>
          </Link>
        ))}
      </section>
    </>
  );
}
