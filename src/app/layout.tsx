import type { Metadata, Viewport } from "next";
import Script from "next/script";
import { Inter, Space_Grotesk, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import Nav from "@/components/ui/navbar";
import ScrollProgress from "@/components/ui/scroll-progress";
import Terminal from "@/components/ui/terminal";
import SideNotes from "@/components/ui/side-notes";
import { currentYear, site, stack, experience, expertise, featuredWork } from "@/data/site";
import { contributions } from "@/data/contribs";
import { llvmDiscourseProfile } from "@/data/upstream";

const inter = Inter({ subsets: ["latin"], variable: "--font-sans" });
const display = Space_Grotesk({ subsets: ["latin"], variable: "--font-display" });
const mono = JetBrains_Mono({ subsets: ["latin"], variable: "--font-mono" });

const SITE_URL = "https://starone01.me";
const FULL_NAME = "Prashanth T.";
const MERGED_PRS = contributions.filter((c) => c.status === "merged").length;
const SEO_TITLE = `Prashanth T (@${site.handle}) · AI Compiler Engineer | LLVM & MLIR`;
const SEO_DESCRIPTION = `Prashanth T (@${site.handle}) is an AI compiler engineer and LLVM GitHub org member working on MLIR, AMDGPU GlobalISel, and NVPTX.`;

const STACK_FLAT = Object.values(stack)
  .flat()
  .map((i) => (typeof i === "string" ? i : i.name));

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: dark)", color: "#080A08" },
    { media: "(prefers-color-scheme: light)", color: "#080A08" },
  ],
  width: "device-width",
  initialScale: 1,
  colorScheme: "dark",
};

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: SEO_TITLE,
    template: `%s | ${FULL_NAME}`,
  },
  applicationName: `${site.handle} portfolio`,
  description: SEO_DESCRIPTION,
  keywords: [
    "Prashanth",
    "StarOne01",
    "AI Compiler Engineer",
    "Systems Engineer",
    "ML Systems Engineer",
    "LLVM",
    "LLVM GitHub org member",
    "AMDGPU",
    "GlobalISel",
    "NVPTX",
    "MLIR",
    "Compiler",
    "ASR",
    "Automatic Speech Recognition",
    "IndicConformer",
    "Clinical AI",
    "QLoRA",
    "Fine-tuning",
    "Embeddings",
    "RAG",
    "Qdrant",
    "Ollama",
    "llama.cpp",
    "Unsloth",
    "Podman",
    "OpenCode",
    "CUDA",
    "Go",
    "C++",
    "Python",
    "TypeScript",
    "AWS",
    "Coimbatore",
    "Tamil Nadu",
  ],
  authors: [{ name: FULL_NAME, url: SITE_URL }],
  creator: FULL_NAME,
  publisher: FULL_NAME,
  category: "technology",
  classification: "Portfolio",
  alternates: {
    canonical: "/",
  },
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  referrer: "origin-when-cross-origin",
  openGraph: {
    type: "profile",
    siteName: `${FULL_NAME}, Portfolio`,
    locale: "en_US",
    url: SITE_URL,
    title: SEO_TITLE,
    description: SEO_DESCRIPTION,
    firstName: site.name,
    lastName: "T.",
    username: site.handle,
    emails: [site.email],
    countryName: "India",
  },
  twitter: {
    card: "summary_large_image",
    title: SEO_TITLE,
    description: SEO_DESCRIPTION,
    creator: `@${site.handle}`,
  },
  robots: {
    index: true,
    follow: true,
    nocache: false,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
  icons: {
    icon: [
      { url: "/favicon.ico", sizes: "16x16 32x32 48x48", type: "image/x-icon" },
      { url: "/icon.svg", type: "image/svg+xml" },
    ],
    shortcut: "/favicon.ico",
    apple: [{ url: "/apple-icon.png", sizes: "180x180", type: "image/png" }],
  },
  manifest: "/manifest.webmanifest",
  other: {
    "geo.region": "IN-TN",
    "geo.placename": "Coimbatore",
    "geo.position": "11.0168;76.9558",
    ICBM: "11.0168, 76.9558",
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Person",
      "@id": `${SITE_URL}#person`,
      name: FULL_NAME,
      alternateName: [site.handle, site.name],
      givenName: site.name,
      familyName: "T.",
      additionalName: site.handle,
      jobTitle: site.role,
      description: `AI Compiler Engineer and LLVM GitHub org member based in Coimbatore, Tamil Nadu. Works on MLIR, AMDGPU GlobalISel, and NVPTX, with a background in production clinical AI (IndicConformer) and local LLM inference.`,
      url: SITE_URL,
      email: `mailto:${site.email}`,
      image: `${SITE_URL}/opengraph-image`,
      address: {
        "@type": "PostalAddress",
        addressLocality: "Coimbatore",
        addressRegion: "Tamil Nadu",
        addressCountry: "IN",
      },
      homeLocation: {
        "@type": "Place",
        name: "Coimbatore, Tamil Nadu, India",
      },
      nationality: {
        "@type": "Country",
        name: "India",
      },
      knowsAbout: [
        "Automatic Speech Recognition",
        "Conformer",
        "RNN-T",
        "Connectionist Temporal Classification (CTC)",
        "Whisper fine-tuning",
        "QLoRA",
        "PEFT",
        "Speaker diarization",
        "Local LLM inference",
        "Ollama",
        "llama.cpp",
        "Unsloth",
        "Podman",
        "OpenCode",
        "LLVM",
        "AMDGPU",
        "AMDGPU GlobalISel",
        "GlobalISel",
        "NVPTX",
        "MLIR",
        "Compiler design",
        "AST transformations",
        "Distributed systems",
        "Privacy by design",
        "GDPR Article 9",
        "GDPR Article 22",
        "India DPDP Act",
        "CCPA",
        "CPRA",
        "End-to-end encryption",
        "Argon2id",
        "Go",
        "C++",
        "Python",
        "TypeScript",
        "JavaScript",
        "Dart",
        "Flutter",
        "Next.js",
        "React",
        "Tailwind CSS",
        "Framer Motion",
        "AWS",
        "GCP",
        "Docker",
        "Redis",
        "PostgreSQL",
        "Vector databases",
        "System design",
        "Production AI deployment",
        "Unreal Engine 5",
        "DaVinci Resolve",
      ],
      hasOccupation: {
        "@type": "Occupation",
        name: site.role,
        occupationLocation: {
          "@type": "City",
          name: "Coimbatore",
          containedInPlace: {
            "@type": "State",
            name: "Tamil Nadu",
            containedInPlace: {
              "@type": "Country",
              name: "India",
            },
          },
        },
        skills: STACK_FLAT,
        description: "Building production ML systems, compilers, and distributed infrastructure.",
      },
      worksFor: experience
        .filter((e) => e.status === "active" || e.status === "development" || e.status === "ongoing")
        .map((e) => ({
          "@type": "Organization",
          name: e.company,
          description: e.description,
        })),
      sameAs: [
        site.socials.linkedin.href,
        site.socials.github.href,
        llvmDiscourseProfile,
        site.blog,
      ],
    },
    {
      "@type": "WebSite",
      "@id": `${SITE_URL}#website`,
      url: SITE_URL,
      name: `${FULL_NAME}, Portfolio`,
      description: `Personal portfolio of Prashanth T. (${site.handle}), AI Compiler Engineer and LLVM GitHub org member based in Coimbatore, India.`,
      inLanguage: "en-US",
      author: { "@id": `${SITE_URL}#person` },
      publisher: { "@id": `${SITE_URL}#person` },
      copyrightHolder: { "@id": `${SITE_URL}#person` },
      copyrightYear: currentYear,
    },
    {
      "@type": "ProfilePage",
      "@id": `${SITE_URL}#profile`,
      url: SITE_URL,
      name: SEO_TITLE,
      description:
        "AI Compiler Engineer and LLVM GitHub org member working on MLIR, AMDGPU GlobalISel, NVPTX, and production AI systems.",
      mainEntity: { "@id": `${SITE_URL}#person` },
      about: { "@id": `${SITE_URL}#person` },
      isPartOf: { "@id": `${SITE_URL}#website` },
      inLanguage: "en-US",
      keywords: STACK_FLAT.join(", "),
      primaryImageOfPage: {
        "@type": "ImageObject",
        url: `${SITE_URL}/opengraph-image`,
        width: 1200,
        height: 630,
      },
    },
    {
      "@type": "ItemList",
      name: `${FULL_NAME}, Selected Work`,
      itemListElement: featuredWork.map((work, i) => ({
        "@type": "ListItem",
        position: i + 1,
        item: {
          "@type": "CreativeWork",
          name: work.name,
          description: work.description,
          url: work.href,
          keywords: work.tag,
          author: { "@id": `${SITE_URL}#person` },
        },
      })),
    },
    {
      "@type": "FAQPage",
      mainEntity: [
        {
          "@type": "Question",
          name: `Who is ${site.name}?`,
          acceptedAnswer: {
            "@type": "Answer",
            text: `${site.name} (${site.handle}) is an AI compiler engineer and LLVM GitHub org member with ${MERGED_PRS} merged pull requests, based in ${site.location}. He is a final-year Electrical & Electronics Engineering student and self-taught programmer working on MLIR, AMDGPU GlobalISel, NVPTX, production ML pipelines, and distributed systems.`,
          },
        },
        {
          "@type": "Question",
          name: `What does ${site.name} work on?`,
          acceptedAnswer: {
            "@type": "Answer",
            text: `He works on MLIR, AMDGPU GlobalISel register banking and floating-point combines, NVPTX backend changes, and LLVM X86/Clang/libc fixes, with ${MERGED_PRS} merged PRs in llvm/llvm-project. He also works on production Automatic Speech Recognition (ASR), Conformer, RNN-T, CTC, and Whisper fine-tuning with QLoRA, plus local LLM inference with Ollama, llama.cpp, and Unsloth, and OpenCode inside rootless, read-only Podman sandboxes. He founded Medclara (clinical documentation, past), the Software Development Agency, and primesoma (wellness ecosystem, past).`,
          },
        },
        {
          "@type": "Question",
          name: `What technologies does ${site.name} use?`,
          acceptedAnswer: {
            "@type": "Answer",
            text: `Go, Python, TypeScript, JavaScript, C++ (favorite), Dart. Compilers: LLVM, MLIR, AMDGPU GlobalISel, NVPTX, compiler internals. ASR tooling: Whisper, IndicConformer, PEFT / QLoRA. Local AI: Ollama, llama.cpp, Unsloth, OpenCode, Podman. Cloud: AWS, GCP, Docker, Redis, PostgreSQL. Frontend: Next.js, React, Tailwind, Framer Motion.`,
          },
        },
        {
          "@type": "Question",
          name: `How do you contact ${site.name}?`,
          acceptedAnswer: {
            "@type": "Answer",
            text: `Email: ${site.email}. LinkedIn: linkedin.com/in/${site.handle}. GitHub: github.com/${site.handle}.`,
          },
        },
      ],
    },
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${inter.variable} ${display.variable} ${mono.variable}`}>
      <head>
        <link rel="me" href={site.socials.linkedin.href} />
        <link rel="me" href={site.socials.github.href} />
        <link rel="me" href={llvmDiscourseProfile} />
        <link rel="me" href={site.blog} />
        <link rel="alternate" type="text/plain" href="/llms.txt" title="LLM-readable summary" />
        <meta name="google-site-verification" content="M6nxCCzJ_3vuz-HM6P0E9M_uDE5wv1IgOT72IqJ5mGY" />
        <meta name="author" content={FULL_NAME} />
        <meta name="designer" content={FULL_NAME} />
        <meta name="owner" content={FULL_NAME} />
        <meta name="subject" content={`${site.role} portfolio`} />
        <meta name="rating" content="General" />
        <meta name="distribution" content="Global" />
        <meta name="revisit-after" content="7 days" />
        <meta name="theme-color" content="#080A08" />
        {/* LCP: hero image discovered in <head> with the same srcset the
            <img> uses, so mobile preloads the 800w file instead of the
            1920w one (avoids a double download). */}
        <link
          rel="preload"
          as="image"
          href="/electric-green-aurora-storm-mountains.webp"
          imageSrcSet="/hero-sm.webp 800w, /electric-green-aurora-storm-mountains.webp 1920w"
          imageSizes="100vw"
          fetchPriority="high"
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        {/* Analytics, production only. lazyOnload injects the beacon during
            browser idle time, so it never competes on the critical path. */}
        {process.env.NODE_ENV === "production" && (
          <Script
            src="https://static.cloudflareinsights.com/beacon.min.js"
            data-cf-beacon='{"token": "fab21eca730a430f8e5f7b324ac3e2cc", "spa": true}'
            strategy="lazyOnload"
          />
        )}
      </head>
      <body className="font-sans bg-bg text-ink antialiased">
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[100] focus:px-4 focus:py-2 focus:bg-accent focus:text-black focus:rounded-sm focus:font-mono focus:text-xs focus:tracking-widest focus:uppercase"
        >
          Skip to content
        </a>
        <ScrollProgress />
        <Nav />
        <Terminal />
        <SideNotes />
        <div className="site-shift">{children}</div>
      </body>
    </html>
  );
}
