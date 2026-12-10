import { Link } from "@/i18n/navigation";
import type { Project } from "@/content/projects";
import type { Locale } from "@/i18n/routing";
import { ProjectVisual } from "./ProjectVisual";

export function ProjectCard({ p, locale, wipLabel }: { p: Project; locale: Locale; wipLabel: string }) {
  return (
    <Link href={`/portfolio/${p.slug}`} className="group block border border-line bg-white transition-colors hover:border-ink">
      <div className="flex items-center justify-between border-b border-line px-4 py-2.5 font-mono text-xs text-ash group-hover:border-ink">
        <span>№ {p.no}</span>
        <span>{p.status === "wip" ? wipLabel : p.year}</span>
      </div>
      <ProjectVisual p={p} />
      <div className="p-4">
        <h3 className="text-lg font-semibold tracking-tight">{p.name}</h3>
        <p className="mt-1 text-sm text-ash">{p.type[locale]}</p>
      </div>
    </Link>
  );
}
