# VERGE R-01 — Next.js Engineering Guardrails

- **Stack:** Next.js App Router (`output: 'export'`), React 19, strict TypeScript (`strict: true`), Tailwind CSS v4, Framer Motion (`LazyMotion` + `domMax` + `m.*`), Three.js (dynamic import), Vitest.
- **Palette:** Matte Obsidian (`#090a0c`), Surface (`#111317`), Elevated (`#181b21`), Hairline (`#262a33`), Ink (`#f4f4f5`), Muted (`#9ca3af`), Signal Amber (`#f59e0b`), Emerald (`#10b981`). No purple/neon AI gradients.
- **Motion Contract:**
  - Always wrap in `<LazyMotion features={domMax} strict><MotionConfig reducedMotion="user">`.
  - Springs always use `bounce: 0`.
  - Button press scale is exact `0.96` (excluded when disabled).
  - Never use `transition-all` / `transition: all`; name exact properties.
  - Unique `layoutId` per shared pill group; no `initial`/`exit` on `layoutId` nodes.
- **Core Web Vitals:** Instant CAD SVG schematic inside the 3D viewport before lazy `import('three')`. Cap DPR at `2`, pause rendering via `IntersectionObserver` and `visibilitychange`, dispose GPU assets on unmount.
- **Headless CMS:** Keep `content/deployments.json` schema aligned with `src/lib/cms/types.ts` and `src/lib/cms/sanity.ts`.
