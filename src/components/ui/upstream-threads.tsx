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
          className="group flex flex-col gap-2 bg-bg p-5 transition-colors hover:bg-raise sm:p-6"
        >
          <span className="flex flex-wrap items-center gap-x-2 gap-y-1 font-mono text-[11px] uppercase tracking-[0.22em] text-accent">
            <span>{thread.label}</span>
            <span
              aria-hidden
              className="inline-block transition-transform group-hover:translate-x-0.5"
            >
              ↗
            </span>
          </span>
          <span className="text-base leading-relaxed text-ink transition-colors group-hover:text-accent md:text-lg">
            {thread.title}
          </span>
          <span className="text-base leading-relaxed text-dim md:text-lg">{thread.note}</span>
          <span className="mt-auto inline-flex items-center gap-2 pt-1 font-mono text-[11px] uppercase tracking-[0.18em] text-accent">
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
