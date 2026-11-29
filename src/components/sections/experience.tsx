import { experience } from "@/data/site";
import SectionHeader from "@/components/ui/section-header";
import Icon from "@/components/ui/icon";

const dot: Record<string, string> = {
  active: "bg-accent",
  development: "bg-accent/60",
  upcoming: "bg-amber-400",
  ongoing: "bg-accent/70",
  past: "bg-faint",
};

export default function Experience() {
  return (
    <section id="experience" className="mx-auto w-full max-w-7xl scroll-mt-24 px-5 py-24 sm:px-8 md:py-32">
      <SectionHeader index="04" eyebrow="Trace" title={<>Where I&apos;ve been.</>} />

      <ol className="border-t border-edge">
        {experience.map((item) => {
          const row = (
            <>
              <span
                className={`h-1.5 w-1.5 shrink-0 rounded-full ${dot[item.status]}`}
                aria-hidden
              />
              <span className="min-w-0 font-display text-lg font-medium tracking-tight text-ink transition-colors group-hover:text-accent md:text-xl">
                {item.company}
              </span>
              <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-faint">
                {item.role}
              </span>
              <span className="ml-auto font-mono text-[10px] uppercase tracking-[0.18em] text-faint">
                {item.period}
              </span>
              {item.href && (
                <Icon
                  name={item.href.startsWith("http") ? "external" : "arrow"}
                  className="h-3.5 w-3.5 shrink-0 text-faint transition-colors group-hover:text-accent"
                  aria-hidden
                />
              )}
            </>
          );

          return (
            <li key={item.company} className="border-b border-edge">
              {item.href ? (
                <a
                  href={item.href}
                  {...(item.href.startsWith("http")
                    ? { target: "_blank", rel: "noopener noreferrer" }
                    : {})}
                  className="group flex flex-wrap items-center gap-x-3 gap-y-1 py-4 md:gap-x-5 md:py-5"
                >
                  {row}
                </a>
              ) : (
                <div className="flex flex-wrap items-center gap-x-3 gap-y-1 py-4 md:gap-x-5 md:py-5">
                  {row}
                </div>
              )}
            </li>
          );
        })}
      </ol>
    </section>
  );
}
