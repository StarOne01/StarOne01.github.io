import { contributions, reviewRequests } from "@/data/contribs";
import { featuredWork, site, stack, type StackItem } from "@/data/site";

const merged = contributions.filter((item) => item.status === "merged").length;
const open = contributions.filter((item) => item.status === "open").length;
const closed = contributions.filter((item) => item.status === "closed").length;
const reviewsMerged = reviewRequests.filter((item) => item.status === "merged").length;
const reviewsOpen = reviewRequests.filter((item) => item.status === "open").length;

const formatStackItem = (item: StackItem) => {
  if (typeof item === "string") return item;
  if (item.fav) return `${item.name} (favorite)`;
  return item.note ? `${item.name} (${item.note})` : item.name;
};

const stackSummary = Object.entries(stack)
  .map(([group, items]) => `${group}: ${items.map(formatStackItem).join(", ")}`)
  .join("\n");

const projectSummary = featuredWork
  .map((item) => `${item.name} (${item.tag.toLowerCase()})`)
  .join(" · ");

const opensourceSummary = [
  "https://starone01.me/opensource",
  "LLVM member",
  `${contributions.length} PRs (${merged} merged, ${open} open, ${closed} closed)`,
  `${reviewRequests.length} review requests (${reviewsMerged} merged, ${reviewsOpen} open)`,
  "NVPTX, MLIR SCF, AMDGPU GlobalISel, MLIR Core/Vector, X86, Clang, libc",
].join(" · ");

export const terminalCommands: Record<string, string> = {
  help: "available: about, work, projects, stack, blog, llms, opensource (alias: contribs), contact, whoami, ls, clear, sudo, exit",
  about: `${site.name} · ${site.role} · ${site.location} · final-year EEE. Hardware-software gap: compilers, inference, and the systems underneath.`,
  work: "LLVM upstream (ongoing) · MoviesLikeThis (in production) · earlier: founder & founding engineer (agency, primesoma, Medclara).",
  projects: projectSummary,
  stack: stackSummary,
  blog: `${site.blog} · Notes from the machine room · latest: bfloat16: 16 bits, same range; Building this blog`,
  llms: "portfolio: https://starone01.me/llms.txt · https://starone01.me/llms-full.txt\nblog: https://blog.starone01.me/llms.txt · https://blog.starone01.me/llms-full.txt",
  opensource: opensourceSummary,
  contribs: opensourceSummary,
  contact: `${site.email}  ·  linkedin.com/in/${site.handle}  ·  github.com/${site.handle}`,
  whoami: "guest@starone01.me, you are not logged in. (this is a portfolio, not a server.)",
  ls: "about.md  work.md  projects.md  stack.md  blog.md  opensource.md  contact.txt  llms.txt",
  sudo: "nice try.",
  exit: "you can't exit a portfolio. keep scrolling.",
};
