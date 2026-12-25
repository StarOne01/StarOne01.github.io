import { currentYear, site } from "@/data/site";

export default function Footer() {
  return (
    <footer className="border-t border-edge" role="contentinfo">
      <div className="mx-auto flex w-full max-w-7xl flex-col px-4 pb-24 pt-4 font-mono text-[10px] uppercase tracking-[0.1em] text-faint sm:flex-row sm:flex-wrap sm:items-center sm:justify-between sm:gap-x-6 sm:px-8 sm:pb-28 sm:pt-8 sm:text-[11px] sm:tracking-[0.2em]">
        <div className="flex items-center justify-between gap-4 sm:contents">
          <p className="sm:order-1">© {currentYear} Prashanth T.</p>
          <p className="sm:order-5">Coimbatore · India</p>
        </div>
        <div className="flex items-center justify-between gap-4 sm:contents">
          <a
            href="/opensource"
            className="inline-flex min-h-[44px] items-center text-dim transition-colors hover:text-accent sm:order-2 sm:min-h-0"
          >
            Open source
          </a>
          <a
            href={site.blog}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-[44px] items-center text-dim transition-colors hover:text-accent sm:order-3 sm:min-h-0"
          >
            Blog <span aria-hidden>↗</span>
          </a>
          <a
            href="/#top"
            className="inline-flex min-h-[44px] items-center text-dim transition-colors hover:text-accent sm:order-6 sm:min-h-0"
          >
            Back to top ↑
          </a>
        </div>
        <p className="hidden sm:order-4 xl:block">
          Visuals AI-generated · Built with Next.js
        </p>
      </div>
    </footer>
  );
}
