#!/usr/bin/env node
/**
 * Regenerates src/data/contribs.ts from the GitHub REST API.
 *
 *   node scripts/sync-contribs.mjs            # unauthenticated (rate-limited)
 *   GITHUB_TOKEN=... node scripts/sync-contribs.mjs
 *
 * CI runs this before the build. The search endpoint returns every authored
 * PR in one paginated query, and the public membership endpoint verifies the
 * llvm organization badge.
 */

import fs from "node:fs";
import path from "node:path";

const AUTHOR = "StarOne01";
const ORG = "llvm";
const REPO = "llvm/llvm-project";
const SOURCE = `https://github.com/${REPO}/pulls?q=is%3Apr+author%3A${AUTHOR}`;
const REVIEW_REQUESTS_SOURCE = `https://github.com/${REPO}/pulls?q=is%3Apr+reviewed-by%3A${AUTHOR}`;
const OUT = path.join(process.cwd(), "src/data/contribs.ts");

const groups = [
  {
    id: "amdgpu",
    label: "LLVM · AMDGPU",
    tag: "codegen:amdgpu",
    blurb:
      "GlobalISel register banking and NaN-correct floating-point combines for the AMDGPU backend.",
  },
  {
    id: "nvptx",
    label: "LLVM · NVPTX",
    tag: "codegen:nvptx",
    blurb:
      "Rounding intrinsics for f16, bf16, f32, and f64, v2i32 bswap, and truncating stores.",
  },
  {
    id: "scf",
    label: "MLIR · SCF",
    tag: "mlir:scf",
    blurb:
      "Loop peeling, canonicalization, and specialization in the structured control flow dialect.",
  },
  {
    id: "mlir",
    label: "MLIR · Core",
    tag: "mlir",
    blurb: "Cross-cutting MLIR changes and lowering fixes.",
  },
  {
    id: "vector",
    label: "MLIR · Vector",
    tag: "mlir:vector",
    blurb:
      "Contraction and transpose lowering, VectorToSCF in-bounds checks, and mask verification.",
  },
  {
    id: "x86",
    label: "LLVM · X86",
    tag: "codegen:x86",
    blurb: "_Float16 lowering for FABS, FNEG, and FCOPYSIGN.",
  },
  {
    id: "clang",
    label: "Clang · Sema",
    tag: "clang",
    blurb: "Diagnostics for function-like macro references without parentheses.",
  },
  {
    id: "libc",
    label: "libc · Docs",
    tag: "libc",
    blurb: "POSIX header coverage for the libc implementation status docs.",
  },
  {
    id: "other",
    label: "llvm-project · Other",
    tag: "llvm",
    blurb: "Other fixes and reviews across the monorepo.",
  },
];

function groupFor(title, labels = []) {
  const t = title.toLowerCase();
  const tags = new Set(labels.map((label) => label.name.toLowerCase()));

  if (tags.has("backend:amdgpu") || t.includes("[amdgpu]")) return "amdgpu";
  if (tags.has("mlir:scf") || t.includes("[mlir][scf]")) return "scf";
  if (
    tags.has("mlir:vector") ||
    tags.has("mlir:vectorops") ||
    t.includes("[mlir][vector]")
  ) {
    return "vector";
  }
  if (tags.has("backend:nvptx") || t.includes("[nvptx]")) return "nvptx";
  if (tags.has("backend:x86") || t.includes("[x86]")) return "x86";
  if (tags.has("clang") || t.includes("[clang]")) return "clang";
  if (tags.has("libc") || t.includes("[libc]")) return "libc";
  if (tags.has("mlir") || t.includes("[mlir]")) return "mlir";
  return "other";
}

function cleanTitle(title) {
  return title
    .replace(/^(\s*\[[^\]]+\])+\s*/, "")
    .replace(/\s+/g, " ")
    .trim();
}

function apiHeaders() {
  const headers = {
    Accept: "application/vnd.github+json",
    "User-Agent": "starone01-portfolio-sync",
  };
  if (process.env.GITHUB_TOKEN) {
    headers.Authorization = `Bearer ${process.env.GITHUB_TOKEN}`;
  }
  return headers;
}

async function fetchSearch(query, page) {
  const url = new URL("https://api.github.com/search/issues");
  url.searchParams.set("q", query);
  url.searchParams.set("per_page", "100");
  url.searchParams.set("page", String(page));

  const res = await fetch(url, { headers: apiHeaders() });
  if (!res.ok) {
    throw new Error(`GitHub API ${res.status}: ${await res.text()}`);
  }
  return res.json();
}

async function isOrgMember() {
  const res = await fetch(
    `https://api.github.com/orgs/${ORG}/public_members/${AUTHOR}`,
    { headers: apiHeaders() }
  );
  if (res.status === 204) return true;
  if (res.status === 404) return false;
  throw new Error(`GitHub API ${res.status}: ${await res.text()}`);
}

function statusFor(item) {
  if (item.pull_request?.merged_at) return "merged";
  return item.state === "open" ? "open" : "closed";
}

function dateFor(item) {
  const date =
    item.pull_request?.merged_at ?? item.closed_at ?? item.created_at;
  return date.slice(0, 10);
}

const authoredQuery = `repo:${REPO} is:pr author:${AUTHOR}`;
const reviewedQuery = `repo:${REPO} is:pr reviewed-by:${AUTHOR}`;

const [authoredFirst, reviewedFirst, member] = await Promise.all([
  fetchSearch(authoredQuery, 1),
  fetchSearch(reviewedQuery, 1),
  isOrgMember(),
]);

async function collect(first, query) {
  const items = [...first.items];
  for (let page = 2; page <= Math.ceil(first.total_count / 100); page += 1) {
    const next = await fetchSearch(query, page);
    items.push(...next.items);
  }
  return items;
}

const [items, reviewedItems] = await Promise.all([
  collect(authoredFirst, authoredQuery),
  collect(reviewedFirst, reviewedQuery),
]);

const seen = new Set();
const contributions = items
  .filter((item) => {
    if (seen.has(item.number)) return false;
    seen.add(item.number);
    return true;
  })
  .map((item) => ({
    number: item.number,
    title: cleanTitle(item.title),
    date: dateFor(item),
    status: statusFor(item),
    group: groupFor(item.title, item.labels),
    url: item.html_url,
  }))
  .sort((a, b) => b.date.localeCompare(a.date) || b.number - a.number);

const seenReviews = new Set();
const reviewRequests = reviewedItems
  .filter((item) => item.user.login.toLowerCase() !== AUTHOR.toLowerCase())
  .filter((item) => {
    if (seenReviews.has(item.number)) return false;
    seenReviews.add(item.number);
    return true;
  })
  .map((item) => ({
    number: item.number,
    title: cleanTitle(item.title),
    author: item.user.login,
    date: (item.updated_at ?? item.created_at).slice(0, 10),
    status: statusFor(item),
    url: item.html_url,
  }))
  .sort((a, b) => b.date.localeCompare(a.date) || b.number - a.number);

const lines = contributions.map(
  (c) =>
    `  { number: ${c.number}, title: ${JSON.stringify(c.title)}, date: ${JSON.stringify(
      c.date
    )}, status: ${JSON.stringify(c.status)}, group: ${JSON.stringify(c.group)}, url: ${JSON.stringify(
      c.url
    )} },`
);

const reviewLines = reviewRequests.map(
  (r) =>
    `  { number: ${r.number}, title: ${JSON.stringify(r.title)}, author: ${JSON.stringify(
      r.author
    )}, date: ${JSON.stringify(r.date)}, status: ${JSON.stringify(
      r.status
    )}, url: ${JSON.stringify(r.url)} },`
);

const file = `// Generated by scripts/sync-contribs.mjs - do not edit by hand.
// Source: ${SOURCE}
// Review requests: ${REVIEW_REQUESTS_SOURCE}
// Membership: https://api.github.com/orgs/${ORG}/public_members/${AUTHOR}
// Synced: ${new Date().toISOString().slice(0, 10)}

export const contributionsSource = ${JSON.stringify(SOURCE)};
export const reviewRequestsSource = ${JSON.stringify(REVIEW_REQUESTS_SOURCE)};

export const llvmOrg = {
  name: ${JSON.stringify(ORG)},
  url: ${JSON.stringify(`https://github.com/${ORG}`)},
  member: ${member},
} as const;

export type ContributionStatus = "merged" | "open" | "closed";
export type ContributionGroupId = ${groups.map((g) => JSON.stringify(g.id)).join(" | ")};

export type Contribution = {
  number: number;
  title: string;
  date: string;
  status: ContributionStatus;
  group: ContributionGroupId;
  url: string;
};

export const contributionGroups = [
${groups
  .map(
    (g) =>
      `  { id: ${JSON.stringify(g.id)}, label: ${JSON.stringify(
        g.label
      )}, tag: ${JSON.stringify(g.tag)}, blurb: ${JSON.stringify(
        g.blurb
      )} },`
  )
  .join("\n")}
] as const;

export const contributions: readonly Contribution[] = [
${lines.join("\n")}
];

export type ReviewRequest = {
  number: number;
  title: string;
  author: string;
  date: string;
  status: ContributionStatus;
  url: string;
};

export const reviewRequests: readonly ReviewRequest[] = [
${reviewLines.join("\n")}
];
`;

fs.writeFileSync(OUT, file);
console.log(
  `Wrote ${contributions.length} contributions and ${reviewRequests.length} review requests to ${path.relative(
    process.cwd(),
    OUT
  )} (${ORG} member: ${member})`
);
