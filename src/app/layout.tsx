import type { Metadata } from 'next';
import type { ReactNode } from 'react';
import { MotionProvider } from '@/components/MotionProvider';
import { SiteFooter } from '@/components/SiteFooter';
import { SiteHeader } from '@/components/SiteHeader';
import './globals.css';

export const metadata: Metadata = {
  metadataBase: new URL('https://rahm2668-cpu.github.io/verge-nextjs/'),
  title: {
    default: 'VERGE R-01 — Autonomous Spatial Inspection Hardware',
    template: '%s | VERGE R-01',
  },
  description:
    'Sub-millimeter solid-state LiDAR, dual thermal optics, and GPS-denied edge autonomy built for offshore energy, substations, and hyperscale compute halls.',
  openGraph: {
    title: 'VERGE R-01 — Autonomous Spatial Inspection Hardware',
    description:
      'Explore the interactive 3D exploded CAD assembly, configure your R-01 payload stack, and review field deployments.',
    type: 'website',
    siteName: 'VERGE R-01',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'VERGE R-01 — Autonomous Spatial Inspection',
    description: 'Next.js App Router, TypeScript, Framer Motion, Three.js, and Headless CMS flagship.',
  },
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=JetBrains+Mono:wght@500;600&family=Space+Grotesk:wght@500;600;700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body>
        <a href="#main-content" className="skip-link">
          Skip to main content
        </a>
        <MotionProvider>
          <div className="flex min-h-screen flex-col">
            <SiteHeader />
            <main id="main-content" className="flex-1">
              {children}
            </main>
            <SiteFooter />
          </div>
        </MotionProvider>
      </body>
    </html>
  );
}
