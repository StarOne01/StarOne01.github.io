export const site = {
  name: "Prashanth T.",
  handle: "StarOne01",
  role: "AI Compiler Engineer",
  location: "Coimbatore, Tamil Nadu",
  bio: [
    "I'm Prashanth (StarOne01), a final-year EEE student working the gap between hardware and software: compilers, inference, and the systems that make AI run on real silicon. Self-taught, starting on a phone through Termux before I ever owned a laptop.",
    "Since then: a production multilingual clinical AI system, LLVM GitHub org membership with merged AMDGPU GlobalISel, NVPTX, and MLIR work, a film engine on custom embeddings, and multilingual LLM research. Now working where MLIR, vector lowering, and GPU backends meet real hardware.",
  ],
  tagline: "AI compiler engineer building at the intersection of hardware and AI.",
  typingLines: [
    "AI compiler engineer building at the intersection of hardware and AI.",
    "Compilers, embeddings, and the systems underneath them.",
    "EE fundamentals. Production AI systems. LLVM.",
  ],
  email: "ping@starone01.me",
  socials: {
    email: { label: "Email", value: "ping@starone01.me", href: "mailto:ping@starone01.me" },
    linkedin: { label: "LinkedIn", value: "in/StarOne01", href: "https://www.linkedin.com/in/StarOne01/" },
    github: { label: "GitHub", value: "@StarOne01", href: "https://github.com/StarOne01" },
  },
  nav: [
    { label: "Open Source", id: "opensource" },
    { label: "Experience", id: "experience" },
    { label: "Stack", id: "stack" },
    { label: "Contact", id: "contact" },
  ],
} as const;

export const expertise = [
  {
    title: "Compilers & LLVM",
    description:
      "Member of the llvm GitHub org. AMDGPU GlobalISel register banking and floating-point combines, MLIR SCF loop peeling and specialization, vector lowering fixes, the NVPTX and X86 backends, a Clang Sema diagnostic, and libc POSIX docs.",
  },
  {
    title: "Local & On-device AI",
    description:
      "Local AI setup: Ollama, llama.cpp (including PrismML's fork serving Ternary-Bonsai-2.5-27B-PTQ1_0.gguf), and Unsloth; OpenCode connected natively to localhost llama-server and inside rootless, read-only Podman sandboxes.",
  },
  {
    title: "ML Systems & Inference",
    description:
      "Local LLM inference and deployment of open models in production. Fine-tuning (SFT, QLoRA) with hands-on failure-mode debugging, and CUDA fundamentals.",
  },
  {
    title: "Embeddings & Retrieval",
    description:
      "Custom embedding and content-fingerprinting techniques for recommendation, plus RAG pipelines over Qdrant. Built to solve matching problems genre tags can't.",
  },
] as const;

export type ExperienceItem = {
  role: string;
  company: string;
  period: string;
  status: "active" | "upcoming" | "development" | "ongoing" | "past";
  href?: string;
  linkLabel?: string;
  description: string;
};

export const experience: readonly ExperienceItem[] = [
  {
    role: "Open Source Contributor",
    company: "LLVM",
    period: "Ongoing",
    status: "ongoing" as const,
    href: "/opensource",
    linkLabel: "PR log",
    description:
      "Member of the llvm GitHub org. AMDGPU GlobalISel register banking and FP combines, MLIR SCF loop peeling and specialization, vector lowering fixes, NVPTX and X86 backend work, a Clang Sema diagnostic, and libc POSIX docs.",
  },
  {
    role: "Creator",
    company: "MoviesLikeThis",
    period: "In production",
    status: "active" as const,
    href: "https://movieslikethis.starone01.me",
    description:
      "The films that stay with you. Not “more sci-fi.” Not “another action movie.” Same feeling, different film: matched by emotional experience, not genre.",
  },
  {
    role: "Founder",
    company: "Software Development Agency",
    period: "Past",
    status: "past" as const,
    href: "https://softwares.primesoma.com",
    description:
      "Coimbatore-based agency that funded other ventures. High-end web projects, custom AI agent systems (WhatsApp bots), and enterprise software for real estate, studios, and manufacturing.",
  },
  {
    role: "Founder",
    company: "primesoma",
    period: "Past",
    status: "past" as const,
    description:
      "Vertically integrated wellness ecosystem, food, groceries, farms, fitness, health. Owning the entire stack end-to-end.",
  },
  {
    role: "Founding Engineer",
    company: "Medclara",
    period: "Past",
    status: "past" as const,
    description:
      "Founding engineer and technical lead. IndicConformer ASR plus a fine-tuned Gemma model for clinical notes, covering architecture, infra, and compliance solo.",
  },
] as const;

export type StackItem = string | { name: string; fav?: boolean; note?: string };

export const stack: Record<string, readonly StackItem[]> = {
  Languages: ["Go", "Python", { name: "C++", fav: true }, "TypeScript / Next.js"],
  "Systems & Compilers": ["LLVM", "MLIR", "Compilers", "Local inference", "CUDA"],
  "ML / AI": ["SFT / QLoRA", "ASR Pipelines", "Embeddings", "RAG", "PyTorch", "Ollama", "llama.cpp", "Unsloth", "OpenCode"],
  "Infra & Data": ["AWS", "GCP", "PostgreSQL", "Qdrant", "Docker", "Podman", "Fedora"],
};

export type WorkItem = {
  name: string;
  tag: string;
  description: string;
  href?: string;
};

export const featuredWork: readonly WorkItem[] = [
  {
    name: "Medclara",
    tag: "Clinical AI · Founding Engineer",
    description:
      "Voice-first multilingual clinical documentation. IndicConformer for speech recognition with a fine-tuned Gemma model for clinical note generation, covering architecture, infra, and compliance solo.",
  },
  {
    name: "MoviesLikeThis",
    tag: "Embeddings · Full Stack",
    description:
      "The films that stay with you. Not “more sci-fi.” Not “another action movie.” Same feeling, different film: matched by emotional experience, not genre.",
    href: "https://movieslikethis.starone01.me",
  },
  {
    name: "Sherlock SFT",
    tag: "Fine-Tuning",
    description:
      "Fine-tuned a character-consistent language model via supervised fine-tuning, iterating on training data quality and debugging a QLoRA NaN loss down to root cause.",
  },
  {
    name: "bfloat16",
    tag: "Open Source · Numerics",
    description:
      "A lightweight C++ implementation of Google Brain's bfloat16 format. Same 8-bit exponent as FP32 with a 7-bit mantissa, the number format ML hardware actually speaks.",
    href: "https://github.com/StarOne01/bfloat16",
  },
];
