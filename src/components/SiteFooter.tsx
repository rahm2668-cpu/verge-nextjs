import Link from 'next/link';

export function SiteFooter() {
  return (
    <footer className="border-t border-[#262a33] bg-[#090a0c]">
      <div className="mx-auto flex max-w-7xl flex-col gap-6 px-6 py-10 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex flex-col gap-1">
          <span className="font-mono-tabular text-xs font-semibold tracking-[0.16em] text-[#f4f4f5]">
            VERGE R-01
          </span>
          <span className="text-xs text-[#767d8b]">
            Autonomous Spatial Inspection Hardware — Next.js App Router, TypeScript, Framer Motion &amp; Three.js Showcase.
          </span>
        </div>

        <nav className="flex flex-wrap items-center gap-6 text-xs text-[#a1a7b3]" aria-label="Footer navigation">
          <Link href="/" className="transition-colors hover:text-[#f4f4f5]">
            Overview
          </Link>
          <Link href="/deployments/north-sea-offshore" className="transition-colors hover:text-[#f4f4f5]">
            Case Study
          </Link>
          <Link href="/design-system" className="transition-colors hover:text-[#f4f4f5]">
            Design System
          </Link>
          <a
            href="https://github.com/rahm2668-cpu/verge-nextjs"
            target="_blank"
            rel="noreferrer"
            className="transition-colors hover:text-[#f59e0b]"
          >
            GitHub
          </a>
        </nav>
      </div>
    </footer>
  );
}
