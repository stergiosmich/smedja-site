export function Logo({ className = "" }: { className?: string }) {
  return (
    <span className={`font-bold tracking-[-0.04em] ${className}`}>
      smedja<span className="text-ember">.</span>
    </span>
  );
}
