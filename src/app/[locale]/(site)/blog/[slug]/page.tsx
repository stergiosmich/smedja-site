import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { MDXRemote } from "next-mdx-remote/rsc";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import { routing, type Locale } from "@/i18n/routing";
import { getPost, getPosts } from "@/content/blog";
import { Cta } from "@/components/sections";
import { JsonLd } from "@/components/JsonLd";
import { absoluteUrl, alternates, breadcrumbSchema, ORG_ID, pageMetadata } from "@/lib/seo";

export function generateStaticParams() {
  return routing.locales.flatMap((locale) => getPosts(locale).map((p) => ({ locale, slug: p.slug })));
}

export async function generateMetadata({ params }: PageProps<"/[locale]/blog/[slug]">): Promise<Metadata> {
  const { locale, slug } = (await params) as { locale: Locale; slug: string };
  const p = getPost(locale, slug);
  if (!p) return {};
  const path = `/blog/${slug}`;
  const meta = pageMetadata({ locale, path, title: p.title, description: p.description, type: "article" });
  const locales = routing.locales.filter((l) => getPost(l, slug));
  return {
    ...meta,
    alternates: alternates(locale, path, locales),
    openGraph: { ...meta.openGraph, type: "article", publishedTime: p.date, authors: ["Smedja"] },
  };
}

export default async function PostPage({ params }: PageProps<"/[locale]/blog/[slug]">) {
  const { locale, slug } = (await params) as { locale: Locale; slug: string };
  setRequestLocale(locale);
  const p = getPost(locale, slug);
  if (!p) notFound();
  const t = await getTranslations("blog");
  const fmt = new Intl.DateTimeFormat(locale === "el" ? "el-GR" : "en-GB", { dateStyle: "long" });
  const path = `/blog/${slug}`;
  const schema = [
    {
      "@context": "https://schema.org",
      "@type": "BlogPosting",
      headline: p.title,
      description: p.description,
      datePublished: p.date,
      inLanguage: locale,
      mainEntityOfPage: absoluteUrl(locale, path),
      author: { "@id": ORG_ID },
      publisher: { "@id": ORG_ID },
    },
    breadcrumbSchema(locale, [
      { name: "Smedja", path: "/" },
      { name: "Blog", path: "/blog" },
      { name: p.title, path },
    ]),
  ];
  return (
    <>
      <JsonLd data={schema} />
      <article className="mx-auto max-w-2xl px-5 py-16 md:py-24">
        <Link href="/blog" className="font-mono text-xs text-ash hover:text-ink">← {t("back")}</Link>
        <p className="mt-10 font-mono text-xs text-ash">{fmt.format(new Date(p.date))} · {p.minutes} {t("read")}</p>
        <h1 className="mt-4 text-4xl font-semibold leading-[1.05] tracking-[-0.035em] text-balance md:text-5xl">{p.title}</h1>
        <p className="mt-5 text-xl leading-relaxed text-ink/65">{p.description}</p>
        <div className="prose-smedja mt-12 text-[17px]">
          <MDXRemote source={p.body} />
        </div>
      </article>
      <Cta />
    </>
  );
}
