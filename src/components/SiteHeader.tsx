import Link from 'next/link';
import { LinkButton } from './Button';

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-40 border-b border-[#262a33]/90 bg-[#090a0c]/88 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-6">
        <Link
          href="/"
          className="inline-flex items-center gap-2.5 text-[#f4f4f5] transition-colors hover:text-[#f59e0b]"
          aria-label="VERGE Home"
        >
          <svg
            width="24"
            height="24"
            viewBox="0 0 24 24"
            fill="none"
            aria-hidden="true"
            className="shrink-0"
          >
            <rect width="24" height="24" rx="4" fill="#181b21" stroke="#373d4a" />
            <path d="M6.5 7L12 17L17.5 7" stroke="#f59e0b" strokeWidth="2.2" strokeLinecap="square" />
          </svg>
          <span className="font-mono-tabular text-sm font-semibold tracking-[0.16em]">VERGE</span>
        </Link>

        <nav className="hidden items-center gap-7 md:flex" aria-label="Primary navigation">
          <Link href="/#hardware" className="text-sm text-[#a1a7b3] transition-colors hover:text-[#f4f4f5]">
            Hardware
          </Link>
          <Link href="/#configurator" className="text-sm text-[#a1a7b3] transition-colors hover:text-[#f4f4f5]">
            Configurator
          </Link>
          <Link href="/#deployments" className="text-sm text-[#a1a7b3] transition-colors hover:text-[#f4f4f5]">
            Deployments
          </Link>
          <Link href="/design-system" className="text-sm text-[#a1a7b3] transition-colors hover:text-[#f4f4f5]">
            Design System
          </Link>
        </nav>

        <LinkButton href="/#briefing" variant="primary" size="sm">
          Request Briefing
        </LinkButton>
      </div>
    </header>
  );
}
