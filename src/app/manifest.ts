import type { MetadataRoute } from 'next';

export const dynamic = 'force-static';

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Prashanth T. (@StarOne01), AI Compiler Engineer",
    short_name: "StarOne01",
    description: "AI Compiler Engineer and LLVM GitHub org member in Coimbatore. AMDGPU GlobalISel, MLIR, and NVPTX.",
    start_url: "/",
    display: "standalone",
    background_color: "#080A08",
    theme_color: "#080A08",
    orientation: "portrait-primary",
    lang: "en-US",
    icons: [
      {
        src: "/icon-192.png",
        sizes: "192x192",
        type: "image/png",
        purpose: "any",
      },
      {
        src: "/icon-512.png",
        sizes: "512x512",
        type: "image/png",
        purpose: "any",
      },
      {
        src: "/icon-maskable-512.png",
        sizes: "512x512",
        type: "image/png",
        purpose: "maskable",
      },
    ],
    categories: ["technology", "developer", "portfolio"],
  };
}
