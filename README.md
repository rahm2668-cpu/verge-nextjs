# VERGE R-01 — Autonomous Spatial Inspection Hardware

- **Live Demo (GitHub Pages):** https://rahm2668-cpu.github.io/verge-nextjs/
- **Design System & Motion Tokens:** https://rahm2668-cpu.github.io/verge-nextjs/design-system/
- **Dynamic Headless CMS Case Study:** https://rahm2668-cpu.github.io/verge-nextjs/deployments/north-sea-offshore/
- **GitHub Repository:** https://github.com/rahm2668-cpu/verge-nextjs

Production-grade **Next.js (App Router) + React 19 + TypeScript (strict) + Tailwind CSS v4 + Framer Motion + Three.js + Headless CMS** launch site for an autonomous spatial inspection hardware product.

## Architecture Highlights
- **Interactive 3D Exploded CAD Viewer (`src/components/HardwareViewport.tsx`):** Instant isometric SVG schematic for fast LCP, lazy-loaded procedural **Three.js** R-01 pod with interactive `Assembled` / `Exploded` controls, radial separation slider, cursor parallax tilt, DPR cap (`<= 2`), `IntersectionObserver` + `visibilitychange` auto-pause, and full GPU disposal.
- **Disciplined Framer Motion System (`src/components/MotionProvider.tsx`):** `<LazyMotion features={domMax} strict>` + `<MotionConfig reducedMotion="user">`, exact `bounce: 0` springs, `0.96` button press scale, `useScroll`/`useTransform` hardware story depth bar, unique `layoutId` shared pills across Configurator & CMS archive, and `AnimatePresence` price swaps.
- **Typed Headless CMS Layer (`src/lib/cms/`):** Static export routes (`generateStaticParams`, dynamic `generateMetadata`, `Article` JSON-LD) backed by a unified adapter that switches seamlessly between **Sanity GROQ** (`NEXT_PUBLIC_SANITY_PROJECT_ID`) and typed local `content/deployments.json`.
- **Technical SEO & Pure Logic Testing:** `Organization` + `Product` + `Article` JSON-LD, static `robots.ts` & `sitemap.ts`, strict TypeScript (`tsc --noEmit`), **12/12 Vitest unit tests**, and automated GitHub Actions CI + GitHub Pages CD.

## Commands

```bash
npm install
npm run dev        # Local dev server
npm run typecheck  # Strict TypeScript check
npm test           # Run Vitest unit tests
npm run build      # Static export build into out/
```

> Note: Product data, metrics, and field deployments (VERGE R-01, Nordic Offshore Wind, Helvetia Grid, Andes Solar, Kanto Core) are fictional portfolio showcase datasets.
