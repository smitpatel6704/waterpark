interface SectionBadgeProps {
  children: string;
  surface?: "dark" | "light";
  className?: string;
}

/** Shared monospace pill badge with pulsing aqua indicator for section eyebrows. */
export function SectionBadge({ children, surface = "dark", className = "" }: SectionBadgeProps) {
  const bgClass = surface === "light" ? "bg-ocean-950/90" : "bg-ocean-950/45";
  return (
    <span
      className={`inline-flex w-fit items-center gap-2 rounded-full border border-[#66e3ff]/40 px-4 py-1.5 font-mono text-xs font-bold tracking-[0.25em] text-[#99f0ff] uppercase shadow-md backdrop-blur-md ${bgClass} ${className}`.trim()}
    >
      <span className="h-2 w-2 animate-pulse rounded-full bg-[#66e3ff]" />
      {children}
    </span>
  );
}
