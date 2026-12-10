import fs from "node:fs";
import path from "node:path";
import Image from "next/image";
import type { Project } from "@/content/projects";

// Uses /public/work/<slug>.jpg when present, otherwise a typographic placeholder.
export function ProjectVisual({ p, large = false }: { p: Project; large?: boolean }) {
  const file = `/work/${p.slug}.jpg`;
  const exists = fs.existsSync(path.join(process.cwd(), "public", file));
  return (
    <div className={`relative overflow-hidden bg-ink ${large ? "aspect-[16/9]" : "aspect-[4/3]"}`}>
      {exists ? (
        <Image
          src={file}
          alt={p.name}
          fill
          sizes={large ? "100vw" : "(min-width: 768px) 33vw, 100vw"}
          className="object-cover object-top transition-transform duration-700 group-hover:scale-[1.03]"
        />
      ) : (
        <div className="absolute inset-0 flex items-end p-5">
          <div
            aria-hidden
            className="absolute inset-0 opacity-60"
            style={{
              backgroundImage:
                "linear-gradient(rgba(250,250,250,.07) 1px, transparent 1px), linear-gradient(90deg, rgba(250,250,250,.07) 1px, transparent 1px)",
              backgroundSize: "32px 32px",
            }}
          />
          <span className={`relative font-semibold tracking-[-0.04em] text-paper ${large ? "text-5xl md:text-7xl" : "text-3xl"}`}>
            {p.name}
            <span className="text-ember">.</span>
          </span>
        </div>
      )}
    </div>
  );
}
