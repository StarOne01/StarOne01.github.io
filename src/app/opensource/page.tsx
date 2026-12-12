import type { Metadata } from "next";
import {
  contributionGroups,
  contributions,
  contributionsSource,
  llvmOrg,
  reviewRequests,
  reviewRequestsSource,
  type ContributionStatus,
} from "@/data/contribs";
import Footer from "@/components/sections/footer";
import { amdgpuFeature } from "@/data/featured";

export const metadata: Metadata = {
  title: "Open source",
  description:
    "LLVM GitHub org member working on AMDGPU GlobalISel register banking and FP combines, MLIR loop peeling, and LLVM backend fixes.",
  alternates: { canonical: "/opensource" },
  openGraph: {
    type: "website",
    title: "Open source · Prashanth T.",
    description:
      "LLVM GitHub org member working on AMDGPU GlobalISel register banking and FP combines, MLIR loop peeling, and LLVM backend fixes.",
    url: "/opensource",
    siteName: "Prashanth T., Portfolio",
    locale: "en_US",
    images: [
      {
        url: "/opensource-og.png",
        width: 1200,
        height: 630,
        type: "image/png",
        alt: "Sent upstream: Prashanth T.'s pull requests into llvm/llvm-project across AMDGPU, MLIR, NVPTX, X86, Clang, and libc.",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Open source · Prashanth T.",
    description:
      "LLVM GitHub org member working on AMDGPU GlobalISel register banking and FP combines, MLIR loop peeling, and LLVM backend fixes.",
    creator: "@StarOne01",
    images: [
      {
        url: "/opensource-og.png",
        width: 1200,
        height: 630,
        type: "image/png",
        alt: "Sent upstream: Prashanth T.'s pull requests into llvm/llvm-project across AMDGPU, MLIR, NVPTX, X86, Clang, and libc.",
      },
    ],
  },
};

const statusStyles: Record<
  ContributionStatus,
  { dot: string; text: string; box: string; label: string }
> = {
  merged: {
    dot: "bg-accent",
    text: "text-accent",
    box: "border-accent/30 bg-accent/[0.06]",
    label: "merged",
  },
  open: {
    dot: "bg-ink",
    text: "text-ink",
    box: "border-edge bg-raise",
    label: "in review",
  },
  closed: {
    dot: "bg-faint",
    text: "text-faint",
    box: "border-edge",
    label: "closed",
  },
};

const merged = contributions.filter((c) => c.status === "merged").length;
const open = contributions.filter((c) => c.status === "open").length;
const closed = contributions.filter((c) => c.status === "closed").length;

const amdgpuContributions = contributions.filter((c) => c.group === "amdgpu");
const amdgpuFeatured = amdgpuContributions.find(
  (c) => c.number === amdgpuFeature.number
);
const amdgpuItems = amdgpuFeatured
  ? [
      amdgpuFeatured,
      ...amdgpuContributions.filter(
        (c) => c.number !== amdgpuFeatured.number
      ),
    ]
  : amdgpuContributions;
const amdgpuMerged = amdgpuItems.filter((c) => c.status === "merged").length;
const amdgpuOpen = amdgpuItems.filter((c) => c.status === "open").length;

const reviewRequestsMerged = reviewRequests.filter(
  (r) => r.status === "merged"
).length;
const reviewRequestsOpen = reviewRequests.filter(
  (r) => r.status === "open"
).length;

const reviewLabels: Record<ContributionStatus, string> = {
  merged: "merged",
  open: "open",
  closed: "closed",
};

const dates = contributions.map((c) => c.date).sort();
const since = dates[0];
const latest = dates[dates.length - 1];

const dateFormat = new Intl.DateTimeFormat("en-GB", {
  day: "2-digit",
  month: "short",
  year: "numeric",
  timeZone: "UTC",
});

const monthFormat = new Intl.DateTimeFormat("en-GB", {
  month: "short",
  year: "numeric",
  timeZone: "UTC",
});

function formatDate(iso: string) {
  return dateFormat.format(new Date(`${iso}T00:00:00Z`));
}

function monthYear(iso: string) {
  return monthFormat.format(new Date(`${iso}T00:00:00Z`));
}

const range = `${monthYear(since)} to ${monthYear(latest)}`;

const groupsWithItems = contributionGroups
  .map((group) => ({
    ...group,
    count: contributions.filter((c) => c.group === group.id).length,
  }))
  .filter((group) => group.count > 0);

export default function OpenSourcePage() {
  return (
    <main id="main" tabIndex={-1}>
      <section className="border-b border-edge">
        <div className="mx-auto w-full max-w-6xl px-5 pb-14 pt-28 sm:px-8 sm:pb-20 sm:pt-36">
          <div className="flex flex-wrap items-center gap-3 font-mono text-[11px] uppercase tracking-[0.22em] text-dim">
            <span aria-hidden className="inline-block h-1.5 w-1.5 bg-accent" />
            <span>upstream / llvm-project</span>
            {llvmOrg.member && (
              <a
                href={llvmOrg.url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[36px] items-center gap-1.5 rounded-sm border border-accent/30 bg-accent/[0.06] px-2.5 text-[9px] tracking-[0.16em] text-accent transition-colors hover:border-accent sm:min-h-0 sm:px-2 sm:py-1"
              >
                <span
                  aria-hidden
                  className="h-1 w-1 rounded-full bg-accent"
                />
                {llvmOrg.name} org member
              </a>
            )}
          </div>

          <h1 className="mt-6 max-w-3xl font-display text-[clamp(2.6rem,7vw,5.2rem)] font-semibold uppercase leading-[0.95] tracking-[-0.03em]">
            Sent <span className="text-accent">upstream</span>.
          </h1>

          <p className="mt-6 max-w-xl text-base leading-relaxed text-dim sm:text-lg">
            Current focus: AMDGPU GlobalISel. Register banking for divergent
            phis and NaN-correct floating-point combines. Elsewhere in
            llvm/llvm-project: MLIR loop peeling, vector lowering and masking,
            NVPTX rounding intrinsics, Clang diagnostics, and the libc POSIX
            docs.
            {llvmOrg.member && " I'm a member of the llvm GitHub organization."}{" "}
            I also review other contributors&apos; changes; every entry links to
            the review.
          </p>

          <dl className="mt-10 grid grid-cols-2 gap-px border border-edge bg-edge sm:grid-cols-4">
            {[
              { label: "Merged", value: merged, accent: true },
              { label: "In review", value: open },
              { label: "Closed", value: closed },
              { label: "Total", value: contributions.length },
            ].map((stat) => (
              <div key={stat.label} className="bg-bg px-4 py-5">
                <dt className="font-mono text-[9px] uppercase tracking-[0.2em] text-faint">
                  {stat.label}
                </dt>
                <dd
                  className={`mt-2 font-display text-3xl font-medium tabular-nums ${
                    stat.accent ? "text-accent" : "text-ink"
                  }`}
                >
                  {stat.value}
                </dd>
              </div>
            ))}
          </dl>

          <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-3 font-mono text-[10px] uppercase tracking-[0.18em]">
            <a
              href={contributionsSource}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[44px] items-center text-accent underline-offset-4 hover:underline"
            >
              Live pull request list <span aria-hidden>↗</span>
            </a>
            <a
              href="https://github.com/llvm/llvm-project"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[44px] items-center text-dim transition-colors hover:text-accent"
            >
              llvm/llvm-project <span aria-hidden>↗</span>
            </a>
            <span className="text-faint">{range}</span>
          </div>
        </div>
      </section>

      {amdgpuItems.length > 0 && (
        <section
          id="amdgpu"
          aria-labelledby="amdgpu-heading"
          className="scroll-mt-20 border-b border-edge bg-surface"
        >
          <div className="mx-auto w-full max-w-6xl px-5 py-9 sm:px-8 md:py-11">
            <div className="flex flex-wrap items-center justify-between gap-x-6 gap-y-2 font-mono text-[10px] uppercase tracking-[0.22em]">
              <p className="flex items-center gap-2 text-accent">
                <span aria-hidden className="inline-block h-1.5 w-1.5 bg-accent" />
                amdgpu · globalisel
              </p>
              <p className="text-faint">
                {amdgpuItems.length} AMDGPU{" "}
                {amdgpuItems.length === 1 ? "PR" : "PRs"}
              </p>
            </div>

            <div className="mt-5 grid gap-7 lg:grid-cols-[minmax(0,1.15fr)_minmax(0,1fr)] lg:items-start lg:gap-14">
              <div>
                <h2
                  id="amdgpu-heading"
                  className="max-w-xl font-display text-2xl font-medium uppercase leading-[1.02] tracking-[-0.01em] text-balance sm:text-3xl"
                >
                  Latest <span className="text-accent">work</span>.
                </h2>
                <p className="mt-3 max-w-xl text-sm leading-relaxed text-dim">
                  LLVM&apos;s GlobalISel pipeline has to respect the GPU&apos;s
                  split register file. I rebank constants consumed only by
                  divergent phis into VGPRs, and I keep max/min → fmed3 combines
                  from changing qNaN results when IEEE mode is off.
                </p>
              </div>

              <div>
                <p className="flex items-baseline justify-between gap-4 font-mono text-[9px] uppercase tracking-[0.18em] text-faint">
                  <span>Upstream</span>
                  <span>
                    {amdgpuMerged} merged · {amdgpuOpen} in review
                  </span>
                </p>
                <ol className="mt-2 border-t border-edge">
                  {amdgpuItems.map((pr) => {
                    const style = statusStyles[pr.status];
                    const isFeatured = pr.number === amdgpuFeature.number;
                    return (
                      <li key={pr.number} className="border-b border-edge">
                        <a
                          href={pr.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className={`group grid grid-cols-[auto_1fr_auto] items-baseline gap-x-3 gap-y-1 py-3 ${
                            isFeatured
                              ? "border-l-2 border-accent bg-accent/[0.05] pl-3 pr-2"
                              : ""
                          }`}
                        >
                          <span className="flex flex-col items-start gap-1">
                            <span className="font-mono text-[10px] text-faint">
                              #{pr.number}
                            </span>
                            {isFeatured && (
                              <span className="border border-accent/30 bg-accent/[0.08] px-1 py-0.5 font-mono text-[8px] uppercase tracking-[0.16em] text-accent">
                                focus
                              </span>
                            )}
                          </span>
                          <span className="min-w-0">
                            <span
                              className={`block text-sm leading-snug transition-colors first-letter:uppercase group-hover:text-accent ${
                                isFeatured ? "text-ink" : "text-dim"
                              }`}
                            >
                              {pr.title}
                            </span>
                            {isFeatured && (
                              <span className="mt-1 block text-xs leading-relaxed text-dim">
                                {amdgpuFeature.blurb}
                              </span>
                            )}
                          </span>
                          <span
                            className={`inline-flex shrink-0 items-center gap-1.5 font-mono text-[9px] uppercase tracking-[0.16em] ${style.text}`}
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
                <a
                  href="https://github.com/llvm/llvm-project/pulls?q=is%3Apr+author%3AStarOne01+label%3Abackend%3AAMDGPU"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-3 inline-flex min-h-[32px] items-center gap-1.5 font-mono text-[9px] uppercase tracking-[0.16em] text-accent underline-offset-4 hover:underline"
                >
                  All AMDGPU pulls <span aria-hidden>↗</span>
                </a>
              </div>
            </div>
          </div>
        </section>
      )}

      <nav aria-label="Jump to contribution group" className="border-b border-edge">
        <div className="mx-auto w-full max-w-6xl px-5 py-3 sm:px-8">
          <ul className="no-scrollbar -mx-1 flex gap-2 overflow-x-auto px-1 py-1">
            {groupsWithItems.map((group) => (
              <li key={group.id} className="shrink-0">
                <a
                  href={group.id === "amdgpu" ? "#amdgpu" : `#group-${group.id}`}
                  className="inline-flex min-h-[44px] items-center gap-2 rounded-sm border border-edge px-3 font-mono text-[9px] uppercase tracking-[0.16em] text-dim transition-colors hover:border-accent hover:text-accent"
                >
                  {group.label}
                  <span className="text-faint">({group.count})</span>
                </a>
              </li>
            ))}
            <li key="reviews" className="shrink-0">
              <a
                href="#review-requests"
                className="inline-flex min-h-[44px] items-center gap-2 rounded-sm border border-edge px-3 font-mono text-[9px] uppercase tracking-[0.16em] text-dim transition-colors hover:border-accent hover:text-accent"
              >
                Requested
                <span className="text-faint">({reviewRequests.length})</span>
              </a>
            </li>
          </ul>
        </div>
      </nav>

      {contributionGroups.map((group) => {
        if (group.id === "amdgpu") return null;
        const items = contributions.filter((c) => c.group === group.id);
        if (items.length === 0) return null;
        const groupMerged = items.filter((c) => c.status === "merged").length;

        return (
          <section
            key={group.id}
            aria-labelledby={`group-${group.id}`}
            className="border-b border-edge"
          >
            <div className="mx-auto w-full max-w-6xl px-5 py-12 sm:px-8 md:py-16">
              <div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-2">
                <h2
                  id={`group-${group.id}`}
                  className="font-display text-2xl font-medium tracking-tight text-ink"
                >
                  {group.label}
                </h2>
                <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-faint">
                  {items.length} {items.length === 1 ? "change" : "changes"}
                  <span aria-hidden className="px-1.5 text-accent/70">
                    ·
                  </span>
                  {groupMerged} merged
                </p>
              </div>

              <p className="mt-2 max-w-xl text-sm leading-relaxed text-dim">
                {group.blurb}
              </p>

              <ul className="mt-7 border-t border-edge">
                {items.map((pr) => {
                  const style = statusStyles[pr.status];
                  return (
                    <li key={pr.number} className="border-b border-edge">
                      <a
                        href={pr.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="group flex flex-col gap-1.5 py-4 sm:grid sm:grid-cols-[7rem_1fr_auto] sm:items-baseline sm:gap-5"
                      >
                        <span className="flex items-center justify-between gap-3 sm:contents">
                          <time
                            dateTime={pr.date}
                            className="font-mono text-[10px] uppercase tracking-[0.16em] text-faint sm:order-1"
                          >
                            {formatDate(pr.date)}
                          </time>

                          <span className="flex items-center gap-3 sm:order-3">
                            <span
                              className={`inline-flex items-center gap-1.5 rounded-sm border px-2 py-1 font-mono text-[9px] uppercase tracking-[0.16em] ${style.box} ${style.text}`}
                            >
                              <span
                                aria-hidden
                                className={`h-1 w-1 rounded-full ${style.dot}`}
                              />
                              {style.label}
                            </span>
                            <span
                              aria-hidden
                              className="hidden text-faint transition-colors group-hover:text-accent sm:inline"
                            >
                              ↗
                            </span>
                          </span>
                        </span>

                        <span className="flex min-w-0 items-baseline gap-2 text-sm leading-relaxed text-dim transition-colors group-hover:text-ink sm:order-2">
                          <span className="shrink-0 font-mono text-[11px] text-faint">
                            #{pr.number}
                          </span>
                          <span>{pr.title}</span>
                        </span>
                      </a>
                    </li>
                  );
                })}
              </ul>
            </div>
          </section>
        );
      })}

      <section
        id="review-requests"
        aria-labelledby="review-requests-heading"
        className="border-b border-edge"
      >
        <div className="mx-auto w-full max-w-6xl px-5 py-12 sm:px-8 md:py-16">
          <div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-2">
            <div>
              <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-accent">
                // review requests
              </p>
              <h2
                id="review-requests-heading"
                className="mt-3 font-display text-2xl font-medium tracking-tight text-ink"
              >
                Requested my review.
              </h2>
            </div>
            <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-faint">
              {reviewRequests.length} requests
              <span aria-hidden className="px-1.5 text-accent/70">
                ·
              </span>
              {reviewRequestsMerged} merged
              <span aria-hidden className="px-1.5 text-accent/70">
                ·
              </span>
              {reviewRequestsOpen} open
            </p>
          </div>

          <p className="mt-2 max-w-xl text-sm leading-relaxed text-dim">
            Pull requests by other contributors where my review was requested in
            llvm/llvm-project. Status reflects the PR today.
          </p>

          <ul className="mt-7 border-t border-edge">
            {reviewRequests.map((request) => {
              const style = statusStyles[request.status];
              return (
                <li key={request.number} className="border-b border-edge">
                  <a
                    href={request.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group grid grid-cols-[1fr_auto] gap-x-4 gap-y-1.5 py-4 sm:grid-cols-[6.5rem_1fr_auto_auto] sm:items-baseline sm:gap-5"
                  >
                    <time
                      dateTime={request.date}
                      className="order-1 font-mono text-[10px] uppercase tracking-[0.16em] text-faint sm:order-none"
                    >
                      {formatDate(request.date)}
                    </time>

                    <span className="order-3 col-span-2 flex min-w-0 items-baseline gap-2 text-sm leading-relaxed text-dim transition-colors group-hover:text-ink sm:order-none sm:col-span-1">
                      <span className="shrink-0 font-mono text-[11px] text-faint">
                        #{request.number}
                      </span>
                      <span>{request.title}</span>
                    </span>

                    <span className="order-4 font-mono text-[10px] text-faint sm:order-none">
                      @{request.author}
                    </span>

                    <span className="order-2 justify-self-end sm:order-none sm:justify-self-start">
                      <span
                        className={`inline-flex items-center gap-1.5 rounded-sm border px-2 py-1 font-mono text-[9px] uppercase tracking-[0.16em] ${style.box} ${style.text}`}
                      >
                        <span
                          aria-hidden
                          className={`h-1 w-1 rounded-full ${style.dot}`}
                        />
                        {reviewLabels[request.status]}
                      </span>
                    </span>
                  </a>
                </li>
              );
            })}
          </ul>

          <a
            href={reviewRequestsSource}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-8 inline-flex min-h-[44px] items-center gap-2 font-mono text-[10px] uppercase tracking-[0.18em] text-accent underline-offset-4 hover:underline"
          >
            Review activity on GitHub <span aria-hidden>↗</span>
          </a>
        </div>
      </section>

      <section>
        <div className="mx-auto w-full max-w-6xl px-5 py-14 sm:px-8">
          <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-accent">
            // the rest of it
          </p>
          <p className="mt-3 max-w-xl text-sm leading-relaxed text-dim">
            This page is a snapshot. GitHub keeps the live record, including
            review threads and the commits that landed.
          </p>
          <a
            href={contributionsSource}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-6 inline-flex min-h-[48px] items-center gap-2 rounded-sm border border-edge px-6 font-mono text-[11px] uppercase tracking-[0.18em] text-ink transition-colors hover:border-accent hover:text-accent"
          >
            All pull requests
            <span aria-hidden>↗</span>
          </a>
        </div>
      </section>

      <Footer />
    </main>
  );
}
