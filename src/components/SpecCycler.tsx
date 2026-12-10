"use client";

import { useEffect, useState } from "react";
import { Link } from "@/i18n/navigation";

export type SpecItem = {
  slug: string;
  no: string;
  name: string;
  rows: { k: string; v: string }[];
};

// Hero "spec sheet" that cycles through projects, like work orders on a workshop board.
export function SpecCycler({ items, label }: { items: SpecItem[]; label: string }) {
  const [i, setI] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const id = setInterval(() => setI((x) => (x + 1) % items.length), 3200);
    return () => clearInterval(id);
  }, [paused, items.length]);

  const it = items[i];
  return (
    <div
      className="w-full max-w-sm border border-ink bg-white shadow-[6px_6px_0_0_#0a0a0a]"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      <div className="flex items-center justify-between bg-ink px-4 py-3 text-paper">
        <span key={it.slug} className="animate-[fadein_.4s_ease] font-medium">{it.name}</span>
        <span className="font-mono text-xs text-ash">№ {it.no}</span>
      </div>
      <div key={it.slug + "r"} className="animate-[fadein_.4s_ease]">
        {it.rows.map((r) => (
          <div key={r.k} className="flex justify-between gap-4 border-b border-line px-4 py-2.5 text-sm">
            <span className="font-mono text-xs text-ash">{r.k}</span>
            <span className="text-right">{r.v}</span>
          </div>
        ))}
      </div>
      <div className="flex items-center justify-between px-4 py-3">
        <div className="flex gap-1.5">
          {items.map((x, j) => (
            <button
              key={x.slug}
              onClick={() => setI(j)}
              aria-label={x.name}
              className={`h-1.5 w-1.5 rounded-full transition-colors ${j === i ? "bg-ember" : "bg-line"}`}
            />
          ))}
        </div>
        <Link href={`/portfolio/${it.slug}`} className="text-sm font-medium hover:text-ember">
          {label} →
        </Link>
      </div>
    </div>
  );
}
