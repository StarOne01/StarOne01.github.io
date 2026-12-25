import { currentYear } from "@/data/site";

export default function SideNotes() {
  return (
    <>
      <span
        aria-hidden
        className="pointer-events-none fixed left-4 top-1/2 z-40 hidden -translate-y-1/2 rotate-180 font-mono text-[11px] uppercase tracking-[0.22em] text-faint/60 [writing-mode:vertical-rl] md:block"
      >
        StarOne01 · Folio {currentYear}
      </span>
      <span
        aria-hidden
        className="pointer-events-none fixed right-4 top-1/2 z-40 hidden -translate-y-1/2 font-mono text-[11px] uppercase tracking-[0.22em] text-faint/60 [writing-mode:vertical-rl] md:block"
      >
        11.01°N · 76.95°E
      </span>
    </>
  );
}
