# starone01.me

Source for [starone01.me](https://starone01.me), the portfolio and upstream log of Prashanth T. (@StarOne01). Current focus: AMDGPU GlobalISel, MLIR SCF/Vector, and NVPTX. See the [open-source log](https://starone01.me/opensource).

Built with Next.js, TypeScript, and Tailwind. Static export to GitHub Pages.

## Develop

```bash
bun install
bun run dev            # http://localhost:3000
bun run sync:contribs  # refresh LLVM PR data from the GitHub API
bun run build          # static export to dist/
```

`GITHUB_TOKEN=...` is optional locally, but authenticated calls get a higher rate limit. CI supplies the workflow token automatically.

Deployed from `main` to `starone01.me` via GitHub Pages. Analytics via Cloudflare Web Analytics (production only).
