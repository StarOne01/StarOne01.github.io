import Link from "next/link";
import {
  contributionGroups,
  contributions,
  llvmOrg,
  reviewRequests,
  type ContributionStatus,
} from "@/data/contribs";
import SectionHeader from "@/components/ui/section-header";
import UpstreamThreads from "@/components/ui/upstream-threads";
import { amdgpuFeature } from "@/data/featured";

const dateFormat = new Intl.DateTimeFormat("en-GB", {
  day: "2-digit",
  month: "short",
  year: "numeric",
  timeZone: "UTC",
});

const groupTag = new Map(
  contributionGroups.map((group) => [group.id, group.tag])
);

function Tag({ label }: { label: string | undefined }) {
  return (
    <span className="inline-flex items-center gap-1.5 bg-accent px-2 py-1 font-mono text-[10px] font-semibold normal-case tracking-[0.04em] text-bg">
      <span aria-hidden className="h-1.5 w-1.5 bg-bg" />
      {label}
    </span>
  );
}

const statusStyles: Record<
  ContributionStatus,
  { label: string; dot: string; box: string; text: string }
> = {
  merged: {
    label: "merged",
    dot: "bg-accent",
    box: "border-accent/30 bg-accent/[0.06]",
    text: "text-accent",
  },
  open: {
    label: "in review",
    dot: "bg-ink",
    box: "border-edge bg-raise",
    text: "text-ink",
  },
  closed: {
    label: "closed",
    dot: "bg-faint",
    box: "border-edge",
    text: "text-faint",
  },
};

const merged = contributions.filter((pr) => pr.status === "merged");
const open = contributions.filter((pr) => pr.status === "open");
const featured = contributions.find((pr) => pr.number === amdgpuFeature.number);
// Home log: prefer the SCF change that added unsigned loop support, falling
// back to the newest SCF merge if the data shifts.
const homeScf =
  merged.find((pr) => pr.number === 234435) ??
  merged.find((pr) => pr.group === "scf");

// Keep the log short: the latest review in flight, four recent merges, plus
// the SCF change in place of the vector entry.
const recent = (open.length > 0
  ? [open[0], ...merged.slice(0, 4)]
  : merged.slice(0, 5)
)
  .filter(
    (pr) =>
      pr.number !== amdgpuFeature.number &&
      pr.group !== "vector" &&
      pr.number !== homeScf?.number
  )
  .concat(homeScf ? [homeScf] : [])
  .sort((a, b) => b.date.localeCompare(a.date) || b.number - a.number)
  .slice(0, 5);

export default function OpenSource() {
  return (
    <section id="opensource" className="border-b border-edge">
      <div className="mx-auto w-full max-w-7xl scroll-mt-24 px-5 py-24 sm:px-8 md:py-32">
        <SectionHeader
          index="02"
          eyebrow="Open source"
          title={<>Upstream log.</>}
          description="Pull requests into llvm/llvm-project across AMDGPU GlobalISel, MLIR/SCF, and NVPTX, plus upstream RFCs and what I've been reviewing. The full trail lives on the open-source page."
        />

        <div className="flex flex-wrap items-center justify-between gap-x-6 gap-y-3 border-y border-edge py-3 font-mono text-[10px] uppercase tracking-[0.18em]">
          <p className="hidden flex-wrap items-center gap-x-5 gap-y-2 sm:flex">
            <span className="text-accent">{merged.length} merged</span>
            <span className="text-dim">{open.length} in review</span>
            <span className="text-dim">
              {reviewRequests.length} review requests
            </span>
            {llvmOrg.member && (
              <span className="inline-flex items-center gap-1.5 text-accent">
                <span aria-hidden className="h-1 w-1 rounded-full bg-accent" />
                {llvmOrg.name} org member
              </span>
            )}
          </p>
          <Link
            href="/opensource"
            className="group flex w-full items-center justify-between gap-2 text-accent transition-colors hover:text-ink sm:inline-flex sm:w-auto sm:justify-start"
          >
            <span>{`All ${contributions.length} PRs · ${reviewRequests.length} review requests`}</span>
            <span
              aria-hidden
              className="transition-transform group-hover:translate-x-0.5"
            >
              →
            </span>
          </Link>
        </div>

        {featured && (
          <a
            href={featured.url}
            target="_blank"
            rel="noopener noreferrer"
            className="group mt-8 grid gap-5 border border-accent/30 bg-accent/[0.05] p-5 transition-colors hover:border-accent sm:p-6 md:grid-cols-[minmax(0,1fr)_auto] md:items-center md:gap-10"
          >
            <span className="min-w-0">
              <span className="flex flex-wrap items-center gap-x-3 gap-y-1 font-mono text-[9px] uppercase tracking-[0.2em]">
                <Tag label={groupTag.get(featured.group)} />
                <span className="text-faint">#{featured.number}</span>
                <span
                  className={`inline-flex items-center gap-1.5 ${statusStyles[featured.status].text}`}
                >
                  <span
                    aria-hidden
                    className={`h-1 w-1 rounded-full ${statusStyles[featured.status].dot}`}
                  />
                  {statusStyles[featured.status].label}
                </span>
              </span>
              <span className="mt-3 block font-display text-xl font-medium tracking-tight text-ink transition-colors first-letter:uppercase group-hover:text-accent md:text-2xl">
                {featured.title}
              </span>
              <span className="mt-2 block max-w-2xl text-sm leading-relaxed text-dim">
                {amdgpuFeature.blurb}
              </span>
            </span>
            <span className="inline-flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.18em] text-accent">
              Read the review
              <span
                aria-hidden
                className="transition-transform group-hover:translate-x-0.5"
              >
                →
              </span>
            </span>
          </a>
        )}

        <ol className="mt-8 border-b border-edge">
          {recent.map((pr) => {
            const style = statusStyles[pr.status];
            return (
              <li key={pr.number} className="border-b border-edge last:border-b-0">
                <a
                  href={pr.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group grid grid-cols-[1fr_auto] items-start gap-x-3 gap-y-2 py-4 sm:flex sm:gap-x-4 sm:gap-y-4 sm:py-4 md:gap-x-6 md:gap-y-6 md:py-5"
                >
                  <span className="order-1 mt-0.5 shrink-0 font-mono text-[10px] text-faint sm:order-none">
                    #{pr.number}
                  </span>
                  <span className="order-3 col-span-2 min-w-0 flex-1 sm:order-none sm:col-span-1">
                    <span className="block text-sm leading-relaxed text-ink transition-colors group-hover:text-accent">
                      {pr.title}
                    </span>
                    <span className="mt-1.5 flex flex-wrap items-center gap-x-2 gap-y-1 font-mono text-[9px] uppercase tracking-[0.18em] text-faint">
                      <Tag label={groupTag.get(pr.group)} />
                      <span aria-hidden>·</span>
                      {dateFormat.format(new Date(`${pr.date}T00:00:00Z`))}
                    </span>
                  </span>
                  <span
                    className={`order-2 inline-flex shrink-0 items-center gap-1.5 rounded-sm border px-2 py-1 font-mono text-[9px] uppercase tracking-[0.16em] sm:order-none ${style.box} ${style.text}`}
                  >
                    <span
                      aria-hidden
                      className={`h-1 w-1 rounded-full ${style.dot}`}
                    />
                    {style.label}
                  </span>
                </a>
              </li>
            );
          })}
        </ol>

        <div className="mt-8">
          <p className="mb-3 font-mono text-[10px] uppercase tracking-[0.2em] text-faint">
            Also upstream
          </p>
          <UpstreamThreads />
        </div>
      </div>
    </section>
  );
}
