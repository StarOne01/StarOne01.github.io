export const site = {
  name: "Prashanth T.",
  handle: "StarOne01",
  role: "Systems Engineer",
  location: "Coimbatore, Tamil Nadu",
  bio: [
    "I'm Prashanth (StarOne01), a final-year EEE student working the gap between hardware and software: compilers, inference, and the systems that make AI run on real silicon. Self-taught, starting on a phone through Termux before I ever owned a laptop.",
    "Since then: a production multilingual clinical AI system, LLVM contributions, a film engine on custom embeddings, and multilingual LLM research. Now going deep on compiler internals and MLIR, the layer where models actually meet hardware.",
  ],
  tagline: "Systems engineer building at the intersection of hardware and AI.",
  typingLines: [
    "Systems engineer building at the intersection of hardware and AI.",
    "Compilers, embeddings, and the systems underneath them.",
    "EE fundamentals. Production AI systems. LLVM.",
  ],
  email: "ping@starone01.me",
  socials: {
    email: { label: "Email", value: "ping@starone01.me", href: "mailto:ping@starone01.me" },
    linkedin: { label: "LinkedIn", value: "in/StarOne01", href: "https://www.linkedin.com/in/StarOne01/" },
    github: { label: "GitHub", value: "@StarOne01", href: "https://github.com/StarOne01" },
    x: { label: "X", value: "@iamstarone01", href: "https://x.com/iamstarone01" },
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
      "Member of the llvm GitHub org. Merged work across MLIR SCF loop peeling and specialization, vector lowering fixes, the NVPTX and X86 backends, a Clang Sema diagnostic, and libc POSIX docs.",
  },
  {
    title: "Local & On-device AI",
    description:
      "Private inference without the cloud: local pipelines over open models with Ollama, quantization for constrained hardware, and on-device deployment.",
  },
  {
    title: "ML Systems & Inference",
    description:
      "Local LLM inference and deployment of open models in production. Fine-tuning (SFT, QLoRA) with hands-on failure-mode debugging, and CUDA fundamentals in progress.",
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
    period: "Present",
    status: "active" as const,
    href: "https://softwares.primesoma.com",
    description:
      "Coimbatore-based agency funding other ventures. High-end web projects, custom AI agent systems (WhatsApp bots), and enterprise software for real estate, studios, and manufacturing.",
  },
  {
    role: "Open Source Contributor",
    company: "LLVM",
    period: "Ongoing",
    status: "ongoing" as const,
    href: "/opensource",
    linkLabel: "PR log",
    description:
      "Member of the llvm GitHub org. MLIR SCF loop peeling and specialization, vector lowering fixes, NVPTX and X86 backend work, a Clang Sema diagnostic, and libc POSIX docs.",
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
  "Systems & Compilers": [{ name: "LLVM", note: "in progress" }, { name: "MLIR", note: "in progress" }, { name: "IREE", note: "in progress" }, "Compilers", "Local inference", { name: "CUDA", note: "in progress" }],
  "ML / AI": ["SFT / QLoRA", "ASR Pipelines", "Embeddings", "RAG", "PyTorch"],
  "Infra & Data": ["AWS", "GCP", "PostgreSQL", "Qdrant", "Docker", "Fedora"],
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
