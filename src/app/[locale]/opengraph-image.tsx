import { readFile } from "node:fs/promises";
import path from "node:path";
import { ImageResponse } from "next/og";
import { routing } from "@/i18n/routing";

export const alt = "Smedja";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

const COPY = {
  el: { line: "Κατασκευή ιστοσελίδων, e-shop, εφαρμογών & αυτοματισμών", foot: "Digital studio · Ελλάδα" },
  en: { line: "Websites, e-shops, apps & automation", foot: "Digital studio · Greece" },
};

const font = (file: string) =>
  readFile(path.join(process.cwd(), "node_modules/@fontsource/inter-tight/files", file));

export default async function Image({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  const c = COPY[locale === "en" ? "en" : "el"];
  const [latin4, greek4, latin7, greek7] = await Promise.all([
    font("inter-tight-latin-400-normal.woff"),
    font("inter-tight-greek-400-normal.woff"),
    font("inter-tight-latin-700-normal.woff"),
    font("inter-tight-greek-700-normal.woff"),
  ]);

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "72px 80px",
          background: "#0a0a0a",
          color: "#fafafa",
          fontFamily: "IT, ITG",
          backgroundImage:
            "linear-gradient(rgba(255,255,255,.05) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,.05) 1px, transparent 1px)",
          backgroundSize: "48px 48px",
        }}
      >
        <div style={{ display: "flex", fontFamily: "ITB", fontSize: 140, fontWeight: 700, letterSpacing: "-0.05em", lineHeight: 1 }}>
          smedja<span style={{ color: "#ff4d00" }}>.</span>
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: 28 }}>
          <div style={{ display: "flex", fontFamily: "ITB, ITGB", fontSize: 54, fontWeight: 700, letterSpacing: "-0.03em", lineHeight: 1.1, maxWidth: 1000 }}>
            {c.line}
          </div>
          <div style={{ display: "flex", alignItems: "center", gap: 16, fontSize: 28, color: "#8a8a8a" }}>
            <div style={{ width: 14, height: 14, borderRadius: 7, background: "#ff4d00" }} />
            {c.foot} · smedja.gr
          </div>
        </div>
      </div>
    ),
    {
      ...size,
      fonts: [
        { name: "IT", data: latin4, weight: 400, style: "normal" },
        { name: "ITB", data: latin7, weight: 700, style: "normal" },
        { name: "ITGB", data: greek7, weight: 700, style: "normal" },
        { name: "ITG", data: greek4, weight: 400, style: "normal" },
      ],
    },
  );
}
