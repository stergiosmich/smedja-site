// Faint blueprint grid used behind hero sections.
export function GridBg({ className = "" }: { className?: string }) {
  return (
    <div
      aria-hidden
      className={`pointer-events-none absolute inset-0 [mask-image:linear-gradient(to_bottom,black,transparent)] ${className}`}
      style={{
        backgroundImage:
          "linear-gradient(rgba(10,10,10,.06) 1px, transparent 1px), linear-gradient(90deg, rgba(10,10,10,.06) 1px, transparent 1px)",
        backgroundSize: "48px 48px",
      }}
    />
  );
}

export function Eyebrow({ children }: { children: React.ReactNode }) {
  return <p className="font-mono text-xs text-ash">{"// "}{children}</p>;
}

export function Rich({ html }: { html: string }) {
  // Messages use <em> for the serif accent word.
  return (
    <span
      dangerouslySetInnerHTML={{
        __html: html.replace(/<em>/g, '<em class="serif-accent">'),
      }}
    />
  );
}
