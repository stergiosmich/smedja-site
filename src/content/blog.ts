import fs from "node:fs";
import path from "node:path";
import matter from "gray-matter";
import type { Locale } from "@/i18n/routing";

export type Post = {
  slug: string;
  title: string;
  description: string;
  date: string;
  body: string;
  minutes: number;
};

const dir = (locale: Locale) => path.join(process.cwd(), "src/content/blog", locale);

export function getPosts(locale: Locale): Post[] {
  const d = dir(locale);
  if (!fs.existsSync(d)) return [];
  return fs
    .readdirSync(d)
    .filter((f) => f.endsWith(".mdx"))
    .map((f) => {
      const { data, content } = matter(fs.readFileSync(path.join(d, f), "utf8"));
      return {
        slug: f.replace(/\.mdx$/, ""),
        title: String(data.title),
        description: String(data.description ?? ""),
        date: String(data.date),
        body: content,
        minutes: Math.max(1, Math.round(content.split(/\s+/).length / 200)),
      };
    })
    .sort((a, b) => (a.date < b.date ? 1 : -1));
}

export const getPost = (locale: Locale, slug: string) =>
  getPosts(locale).find((p) => p.slug === slug);
