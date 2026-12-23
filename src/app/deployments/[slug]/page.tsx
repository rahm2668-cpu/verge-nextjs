import { ArrowLeft, ArrowUpRight } from 'lucide-react';
import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { LinkButton } from '@/components/Button';
import { getDeploymentBySlug, getDeployments, getDeploymentSlugs } from '@/lib/cms/client';
import { calculateBuildSpec, formatUsd } from '@/lib/configurator';

export async function generateStaticParams() {
  const slugs = await getDeploymentSlugs();
  return slugs.map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const deployment = await getDeploymentBySlug(slug);
  if (!deployment) {
    return { title: 'Deployment Not Found' };
  }

  return {
    title: deployment.seo.title,
    description: deployment.seo.description,
    openGraph: {
      title: deployment.seo.title,
      description: deployment.seo.description,
      type: 'article',
      publishedTime: deployment.publishedAt,
    },
  };
}

export default async function DeploymentPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const deployment = await getDeploymentBySlug(slug);

  if (!deployment) {
    notFound();
  }

  const { items: allDeployments } = await getDeployments();
  const related = allDeployments.filter((item) => item.slug !== deployment.slug).slice(0, 2);
  const spec = calculateBuildSpec(deployment.hardwareConfig);

  const articleSchema = {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: deployment.title,
    description: deployment.seo.description,
    datePublished: deployment.publishedAt,
    author: { '@type': 'Organization', name: 'VERGE Robotics' },
    publisher: { '@type': 'Organization', name: 'VERGE Robotics' },
  };

  return (
    <article className="bg-[#090a0c] py-14 sm:py-20">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema) }}
      />

      <div className="mx-auto max-w-4xl px-6">
        <Link
          href="/#deployments"
          className="inline-flex items-center gap-1.5 text-sm text-[#a1a7b3] transition-colors hover:text-[#f59e0b]"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          Back to deployments
        </Link>

        <div className="mt-6 flex flex-wrap items-center gap-x-4 gap-y-1 font-mono-tabular text-xs uppercase tracking-wider text-[#767d8b]">
          <span className="text-[#f59e0b]">{deployment.category}</span>
          <span>{deployment.client}</span>
          <span>{deployment.location}</span>
          <span>{deployment.publishedAt}</span>
        </div>

        <h1 className="mt-4 text-3xl font-semibold leading-tight tracking-tight text-[#f4f4f5] sm:text-4xl">
          {deployment.title}
        </h1>

        <p className="mt-4 text-base leading-relaxed text-[#a1a7b3] sm:text-lg">
          {deployment.summary}
        </p>

        <dl className="mt-10 grid gap-4 sm:grid-cols-3">
          {deployment.metrics.map((metric) => (
            <div
              key={metric.label}
              className="rounded-xl border border-[#262a33] bg-[#111317] p-5"
            >
              <dt className="text-xs text-[#767d8b]">{metric.label}</dt>
              <dd className="mt-1.5 font-mono-tabular text-3xl font-semibold text-[#10b981]">
                {metric.value}
              </dd>
              <span className="mt-0.5 block font-mono-tabular text-[11px] text-[#767d8b]">
                {metric.unit}
              </span>
            </div>
          ))}
        </dl>

        <div className="mt-12 space-y-10 border-t border-[#262a33] pt-10">
          <section>
            <h2 className="text-2xl font-semibold text-[#f4f4f5]">Operational challenge</h2>
            <p className="mt-3 text-base leading-relaxed text-[#a1a7b3]">{deployment.challenge}</p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-[#f4f4f5]">Autonomous deployment</h2>
            <p className="mt-3 text-base leading-relaxed text-[#a1a7b3]">{deployment.solution}</p>
          </section>

          <section className="rounded-xl border border-[#262a33] bg-[#111317] p-6">
            <h2 className="text-lg font-semibold text-[#f4f4f5]">Deployed R-01 payload stack</h2>
            <dl className="mt-4 grid gap-4 text-sm sm:grid-cols-2 lg:grid-cols-4">
              <div>
                <dt className="text-xs text-[#767d8b]">Sensor</dt>
                <dd className="mt-1 font-medium text-[#f4f4f5]">{spec.sensorLabel}</dd>
              </div>
              <div>
                <dt className="text-xs text-[#767d8b]">Compute</dt>
                <dd className="mt-1 font-medium text-[#f4f4f5]">{spec.computeLabel}</dd>
              </div>
              <div>
                <dt className="text-xs text-[#767d8b]">Battery</dt>
                <dd className="mt-1 font-medium text-[#f4f4f5]">{spec.batteryLabel}</dd>
              </div>
              <div>
                <dt className="text-xs text-[#767d8b]">Fleet Estimate</dt>
                <dd className="mt-1 font-mono-tabular font-semibold text-[#f59e0b]">
                  {deployment.hardwareConfig.unitCount} × {formatUsd(spec.totalPriceUsd)}
                </dd>
              </div>
            </dl>
            <div className="mt-6">
              <LinkButton href="/#configurator" variant="primary" size="sm">
                Customize this stack
              </LinkButton>
            </div>
          </section>
        </div>

        <section className="mt-14 border-t border-[#262a33] pt-10">
          <h2 className="text-lg font-semibold text-[#f4f4f5]">More field deployments</h2>
          <div className="mt-4 grid gap-4 sm:grid-cols-2">
            {related.map((item) => (
              <Link
                key={item.slug}
                href={`/deployments/${item.slug}`}
                className="group rounded-xl border border-[#262a33] bg-[#111317] p-5 transition-colors hover:border-[#373d4a]"
              >
                <span className="font-mono-tabular text-[11px] uppercase tracking-wider text-[#f59e0b]">
                  {item.category}
                </span>
                <p className="mt-2 text-sm font-semibold text-[#f4f4f5] group-hover:text-[#f59e0b]">
                  {item.title}
                </p>
                <span className="mt-3 inline-flex items-center gap-1 text-xs text-[#767d8b]">
                  Open case study
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </span>
              </Link>
            ))}
          </div>
        </section>
      </div>
    </article>
  );
}
