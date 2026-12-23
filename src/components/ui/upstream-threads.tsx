import { upstreamThreads } from "@/data/upstream";

export default function UpstreamThreads() {
  return (
    <div className="grid gap-px border border-edge bg-edge">
      {upstreamThreads.map((thread) => (
        <a
          key={thread.id}
          href={thread.href}
          target="_blank"
          rel="noopener noreferrer"
          className="group flex flex-col gap-2 bg-bg p-4 transition-colors hover:bg-raise sm:p-5"
        >
          <span className="flex flex-wrap items-center gap-x-2 gap-y-1 font-mono text-[9px] uppercase tracking-[0.18em] text-accent">
            <span>{thread.label}</span>
            <span
              aria-hidden
              className="inline-block transition-transform group-hover:translate-x-0.5"
            >
              ↗
            </span>
          </span>
          <span className="text-sm leading-relaxed text-ink transition-colors group-hover:text-accent">
            {thread.title}
          </span>
          <span className="text-xs leading-relaxed text-dim">{thread.note}</span>
          <span className="mt-auto inline-flex items-center gap-2 pt-1 font-mono text-[10px] uppercase tracking-[0.18em] text-accent">
            {thread.cta}
            <span
              aria-hidden
              className="inline-block transition-transform group-hover:translate-x-0.5"
            >
              →
            </span>
          </span>
        </a>
      ))}
    </div>
  );
}
