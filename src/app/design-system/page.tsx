import type { Metadata } from 'next';
import { Button, LinkButton } from '@/components/Button';

export const metadata: Metadata = {
  title: 'Design System & Motion Tokens',
  description:
    'VERGE R-01 color variables, typography scale, interactive press-feedback components, spring motion specs, and typed Headless CMS schema.',
};

const COLORS = [
  { name: '--color-ground', hex: '#090a0c', role: 'Primary obsidian canvas' },
  { name: '--color-surface', hex: '#111317', role: 'Cards & control bars' },
  { name: '--color-elevated', hex: '#181b21', role: 'Active pills & hover states' },
  { name: '--color-border', hex: '#262a33', role: '1px structural hairlines' },
  { name: '--color-ink', hex: '#f4f4f5', role: 'Headlines & primary copy' },
  { name: '--color-ink-secondary', hex: '#a1a7b3', role: 'Body paragraphs' },
  { name: '--color-amber', hex: '#f59e0b', role: 'Primary signal accent' },
  { name: '--color-emerald', hex: '#10b981', role: 'Verified telemetry status' },
];

export default function DesignSystemPage() {
  return (
    <div className="bg-[#090a0c] py-14 sm:py-20">
      <div className="mx-auto max-w-7xl px-6">
        <div className="max-w-2xl">
          <span className="font-mono-tabular text-xs uppercase tracking-wider text-[#f59e0b]">
            System Documentation
          </span>
          <h1 className="mt-2 text-4xl font-semibold tracking-tight text-[#f4f4f5]">
            VERGE Design System &amp; Motion Tokens
          </h1>
          <p className="mt-3 text-base text-[#a1a7b3]">
            Industrial matte-obsidian palette, exact spring parameters, accessible components, and typed CMS interfaces powering every route.
          </p>
        </div>

        {/* Color Tokens */}
        <section className="mt-14">
          <h2 className="text-xl font-semibold text-[#f4f4f5]">Color tokens</h2>
          <div className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {COLORS.map((swatch) => (
              <div
                key={swatch.name}
                className="overflow-hidden rounded-xl border border-[#262a33] bg-[#111317]"
              >
                <div
                  className="h-16 border-b border-[#262a33]"
                  style={{ backgroundColor: swatch.hex }}
                />
                <div className="p-3.5">
                  <p className="font-mono-tabular text-xs font-semibold text-[#f4f4f5]">
                    {swatch.name}
                  </p>
                  <p className="font-mono-tabular text-xs text-[#f59e0b]">{swatch.hex}</p>
                  <p className="mt-1 text-xs text-[#767d8b]">{swatch.role}</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Typography */}
        <section className="mt-14">
          <h2 className="text-xl font-semibold text-[#f4f4f5]">Typography scale</h2>
          <div className="mt-5 flex flex-col gap-5 rounded-xl border border-[#262a33] bg-[#111317] p-6">
            <div>
              <span className="font-mono-tabular text-[11px] uppercase tracking-wider text-[#767d8b]">
                Space Grotesk · Display 600
              </span>
              <p className="mt-1 text-3xl font-semibold tracking-tight text-[#f4f4f5] sm:text-4xl">
                Autonomous spatial inspection
              </p>
            </div>
            <div>
              <span className="font-mono-tabular text-[11px] uppercase tracking-wider text-[#767d8b]">
                Inter · Body 400
              </span>
              <p className="mt-1 max-w-2xl text-base text-[#a1a7b3]">
                High-contrast readable body copy paired with disciplined hairline borders and generous vertical rhythm.
              </p>
            </div>
            <div>
              <span className="font-mono-tabular text-[11px] uppercase tracking-wider text-[#767d8b]">
                JetBrains Mono · Tabular Specs
              </span>
              <p className="mt-1 font-mono-tabular text-lg font-semibold text-[#10b981]">
                $26,500 · 4.19 kg · 94 min · 1.2 mm RMSE
              </p>
            </div>
          </div>
        </section>

        {/* Interactive Components & Motion */}
        <section className="mt-14 grid gap-6 lg:grid-cols-2">
          <div className="rounded-xl border border-[#262a33] bg-[#111317] p-6">
            <h2 className="text-xl font-semibold text-[#f4f4f5]">Button variants (0.96 press)</h2>
            <p className="mt-1.5 text-sm text-[#a1a7b3]">
              Every interactive button uses exact <code>scale: 0.96</code> tactile press feedback with disabled exclusion and named color transitions.
            </p>
            <div className="mt-6 flex flex-wrap items-center gap-3">
              <Button variant="primary">Primary Action</Button>
              <Button variant="secondary">Secondary Action</Button>
              <Button variant="ghost">Ghost</Button>
              <Button variant="primary" disabled>
                Disabled
              </Button>
              <LinkButton href="/#configurator" variant="secondary" size="sm">
                Compact Link
              </LinkButton>
            </div>
          </div>

          <div className="rounded-xl border border-[#262a33] bg-[#111317] p-6">
            <h2 className="text-xl font-semibold text-[#f4f4f5]">Motion contract</h2>
            <dl className="mt-4 flex flex-col gap-3 text-sm">
              <div className="flex justify-between border-b border-[#262a33] pb-2.5">
                <dt className="text-[#a1a7b3]">Feature Bundle</dt>
                <dd className="font-mono-tabular text-[#f4f4f5]">LazyMotion (domMax, strict)</dd>
              </div>
              <div className="flex justify-between border-b border-[#262a33] pb-2.5">
                <dt className="text-[#a1a7b3]">Shared Spring</dt>
                <dd className="font-mono-tabular text-[#f4f4f5]">duration: 0.35, bounce: 0</dd>
              </div>
              <div className="flex justify-between border-b border-[#262a33] pb-2.5">
                <dt className="text-[#a1a7b3]">Press Scale</dt>
                <dd className="font-mono-tabular text-[#f59e0b]">0.96 / 150ms ease-out</dd>
              </div>
              <div className="flex justify-between">
                <dt className="text-[#a1a7b3]">Reduced Motion</dt>
                <dd className="font-mono-tabular text-[#10b981]">MotionConfig reducedMotion=&quot;user&quot;</dd>
              </div>
            </dl>
          </div>
        </section>
      </div>
    </div>
  );
}
