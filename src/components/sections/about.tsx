import { expertise, site } from "@/data/site";
import SectionHeader from "@/components/ui/section-header";

export default function About() {
  return (
    <section id="about" className="mx-auto w-full max-w-7xl scroll-mt-24 px-5 py-24 sm:px-8 md:py-32">
      <SectionHeader
        index="01"
        eyebrow="Profile"
        title={<>Engineer where hardware meets software.</>}
      />

      <div className="grid gap-10 md:gap-12 lg:grid-cols-[minmax(0,1.15fr)_minmax(0,1fr)] lg:items-center lg:gap-16">
        <p className="text-pretty border-l border-accent/40 pl-5 font-display text-2xl leading-tight tracking-tight text-ink sm:pl-6 sm:text-3xl">
          Final-year EEE student, self-taught from a phone via Termux, now building
          compilers, inference, and production AI.
        </p>
        <p className="max-w-2xl text-pretty text-base leading-relaxed text-dim md:text-lg lg:max-w-none lg:border-l lg:border-edge lg:pl-10">
          {site.bio[1]}
        </p>
      </div>

      <div className="mt-16 md:mt-20">
        <p className="mb-4 font-mono text-[11px] uppercase tracking-[0.22em] text-faint">
          Capabilities
        </p>
        <ul className="divide-y divide-edge border-y border-edge">
          {expertise.map((area, i) => (
            <li
              key={area.title}
              className="grid grid-cols-[auto_1fr] items-baseline gap-x-3 gap-y-2 py-6 md:grid-cols-[minmax(0,1.15fr)_minmax(0,1.3fr)] md:items-center md:gap-x-8 md:py-8 lg:gap-x-10 lg:py-9"
            >
              <div className="contents md:flex md:items-baseline md:gap-4 lg:gap-5">
                <span className="font-mono text-[11px] text-accent">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <h3 className="font-display text-xl font-medium tracking-tight text-ink md:text-2xl lg:text-3xl">
                  {area.title}
                </h3>
              </div>
              <p className="col-span-2 text-base leading-relaxed text-dim md:col-span-1 md:text-lg">
                {area.description}
              </p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
