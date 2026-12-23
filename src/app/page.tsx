import { LinkButton } from '@/components/Button';
import { DeploymentsArchive } from '@/components/DeploymentsArchive';
import { ExplodedStory } from '@/components/ExplodedStory';
import { HardwareViewport } from '@/components/HardwareViewport';
import { VergeConfigAndBriefing } from '@/components/VergeExperience';
import { getDeployments } from '@/lib/cms/client';

const BENCHMARKS = [
  { label: 'Capture Density', value: '1.8M pts/s' },
  { label: 'Thermal Sensitivity', value: '0.1°C NETD' },
  { label: 'Ingress Rating', value: 'IP67' },
  { label: 'Edge Inference', value: '275 TOPS' },
];

export default async function HomePage() {
  const { items: deployments, meta } = await getDeployments();

  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Organization',
        name: 'VERGE Robotics',
        url: 'https://rahm2668-cpu.github.io/verge-nextjs/',
      },
      {
        '@type': 'Product',
        name: 'VERGE R-01 Spatial Inspection Pod',
        description:
          'Autonomous solid-state LiDAR and thermal inspection platform rated IP67 for hostile industrial environments.',
        brand: { '@type': 'Brand', name: 'VERGE' },
        offers: {
          '@type': 'AggregateOffer',
          priceCurrency: 'USD',
          lowPrice: '26500',
          highPrice: '34900',
          offerCount: '12',
        },
      },
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      {/* Hero Section */}
      <section className="bg-[#090a0c] py-14 sm:py-20">
        <div className="mx-auto grid max-w-7xl items-center gap-10 px-6 lg:grid-cols-[1.05fr_1fr] lg:gap-14">
          <div className="flex flex-col items-start">
            <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-[#262a33] bg-[#111317] px-3 py-1 font-mono-tabular text-[11px] uppercase tracking-wider text-[#a1a7b3]">
              <span className="h-1.5 w-1.5 rounded-full bg-[#f59e0b]" aria-hidden="true" />
              R-01 Production Batch · Q1 Dispatch
            </div>

            <h1 className="text-4xl font-semibold leading-[1.04] tracking-tight text-[#f4f4f5] sm:text-5xl lg:text-[3.5rem]">
              Autonomous spatial inspection built for hostile terrain
            </h1>

            <p className="mt-5 max-w-xl text-base leading-relaxed text-[#a1a7b3] sm:text-lg">
              VERGE R-01 fuses sub-millimeter solid-state LiDAR, dual radiometric thermal optics, and 275 TOPS edge compute into a modular 2.4 kg titanium airframe.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3">
              <LinkButton href="/#configurator" variant="primary" size="md">
                Configure R-01
              </LinkButton>
              <LinkButton href="/#deployments" variant="secondary" size="md">
                View field logs
              </LinkButton>
            </div>

            <dl className="mt-10 grid w-full grid-cols-2 gap-x-8 gap-y-5 border-t border-[#262a33] pt-6 sm:grid-cols-4">
              {BENCHMARKS.map((stat) => (
                <div key={stat.label}>
                  <dt className="text-xs text-[#767d8b]">{stat.label}</dt>
                  <dd className="mt-1 font-mono-tabular text-base font-semibold text-[#f4f4f5]">
                    {stat.value}
                  </dd>
                </div>
              ))}
            </dl>
          </div>

          <HardwareViewport />
        </div>
      </section>

      <ExplodedStory />
      <VergeConfigAndBriefing />
      <DeploymentsArchive deployments={deployments} meta={meta} />
    </>
  );
}
