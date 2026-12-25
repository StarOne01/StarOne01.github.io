import { currentYear, site } from "@/data/site";

export default function Footer() {
  return (
    <footer className="border-t border-edge" role="contentinfo">
      <div className="mx-auto flex w-full max-w-7xl items-stretch justify-between gap-x-4 px-4 pb-28 pt-6 font-mono text-[10px] uppercase tracking-[0.1em] text-faint sm:flex-wrap sm:items-center sm:gap-x-6 sm:px-8 sm:pt-8 sm:tracking-[0.2em]">
        <div className="flex flex-col items-start sm:contents">
          <p>© {currentYear} Prashanth T.</p>
          <a
            href="/opensource"
            className="inline-flex min-h-[44px] items-center text-dim transition-colors hover:text-accent sm:min-h-0"
          >
            Open source
          </a>
          <a
            href={site.blog}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-[44px] items-center text-dim transition-colors hover:text-accent sm:min-h-0"
          >
            Blog <span aria-hidden>↗</span>
          </a>
        </div>
        <p className="hidden lg:block">Visuals AI-generated · Built with Next.js</p>
        <div className="flex flex-col items-end justify-between gap-0 text-right sm:contents">
          <p>Coimbatore · India</p>
          <a
            href="/#top"
            className="inline-flex min-h-[44px] items-center text-dim transition-colors hover:text-accent sm:min-h-0"
          >
            Back to top ↑
          </a>
        </div>
      </div>
    </footer>
  );
}
