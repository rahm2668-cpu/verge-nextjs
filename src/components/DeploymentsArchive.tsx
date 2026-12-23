'use client';

import { m } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import Link from 'next/link';
import { useState } from 'react';
import type { CmsSourceMeta, Deployment, DeploymentCategory } from '@/lib/cms/types';

type FilterValue = 'all' | DeploymentCategory;

const FILTERS: Array<{ id: FilterValue; label: string }> = [
  { id: 'all', label: 'All Deployments' },
  { id: 'energy', label: 'Energy' },
  { id: 'infrastructure', label: 'Infrastructure' },
  { id: 'datacenter', label: 'Datacenter' },
];

export function DeploymentsArchive({
  deployments,
  meta,
}: {
  deployments: Deployment[];
  meta: CmsSourceMeta;
}) {
  const [filter, setFilter] = useState<FilterValue>('all');
  const visible =
    filter === 'all' ? deployments : deployments.filter((item) => item.category === filter);

  return (
    <section id="deployments" className="border-t border-[#262a33] bg-[#090a0c] py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-6">
        <div className="mb-8 flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <h2 className="text-3xl font-semibold tracking-tight text-[#f4f4f5] sm:text-4xl">
              Field deployments backed by typed Headless CMS
            </h2>
            <p className="mt-3 text-base text-[#a1a7b3]">
              Statically generated dynamic routes (<code>/deployments/[slug]</code>) fed by a typed adapter supporting local JSON and Sanity GROQ.
            </p>
          </div>
          <span className="font-mono-tabular self-start rounded border border-[#262a33] bg-[#111317] px-2.5 py-1 text-[11px] uppercase tracking-wider text-[#767d8b] lg:self-auto">
            Source: {meta.provider} · {meta.totalRecords} entries
          </span>
        </div>

        <div
          role="group"
          aria-label="Filter deployments by sector"
          className="mb-8 flex flex-wrap gap-2"
        >
          {FILTERS.map((tab) => {
            const active = filter === tab.id;
            const count =
              tab.id === 'all'
                ? deployments.length
                : deployments.filter((d) => d.category === tab.id).length;

            return (
              <button
                key={tab.id}
                type="button"
                aria-pressed={active}
                onClick={() => setFilter(tab.id)}
                className={`relative cursor-pointer rounded-md border px-3.5 py-2 text-xs font-medium transition-colors ${
                  active
                    ? 'border-[#f59e0b]/70 text-[#090a0c]'
                    : 'border-[#262a33] bg-[#111317] text-[#a1a7b3] hover:border-[#373d4a] hover:text-[#f4f4f5]'
                }`}
              >
                {active ? (
                  <m.span
                    layoutId="deployment-filter-pill"
                    transition={{ type: 'spring', duration: 0.35, bounce: 0 }}
                    className="pointer-events-none absolute inset-0 rounded-[5px] bg-[#f59e0b]"
                    aria-hidden="true"
                  />
                ) : null}
                <span className="relative z-10 inline-flex items-center gap-1.5">
                  {tab.label}
                  <span className="font-mono-tabular opacity-75">({count})</span>
                </span>
              </button>
            );
          })}
        </div>

        <div className="grid gap-5 md:grid-cols-2">
          {visible.map((item) => (
            <m.article
              layout
              key={item.slug}
              transition={{ type: 'spring', duration: 0.35, bounce: 0 }}
              className="group flex flex-col justify-between rounded-xl border border-[#262a33] bg-[#111317] p-6 transition-colors hover:border-[#373d4a]"
            >
              <div>
                <div className="mb-4 flex items-center justify-between font-mono-tabular text-[11px] uppercase tracking-wider text-[#767d8b]">
                  <span className="text-[#f59e0b]">{item.category}</span>
                  <span>{item.location}</span>
                </div>

                <h3 className="text-xl font-semibold leading-snug text-[#f4f4f5]">
                  {item.title}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-[#a1a7b3]">{item.summary}</p>
              </div>

              <div className="mt-6">
                <div className="grid grid-cols-3 gap-3 border-t border-[#262a33] pt-4">
                  {item.metrics.map((metric) => (
                    <div key={metric.label}>
                      <span className="block font-mono-tabular text-base font-semibold text-[#f4f4f5]">
                        {metric.value}
                      </span>
                      <span className="block text-[11px] text-[#767d8b]">{metric.label}</span>
                    </div>
                  ))}
                </div>

                <Link
                  href={`/deployments/${item.slug}`}
                  className="mt-5 inline-flex items-center gap-1.5 text-sm font-medium text-[#f59e0b] transition-colors hover:text-[#fbbf24]"
                >
                  Read deployment log
                  <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden="true" />
                </Link>
              </div>
            </m.article>
          ))}
        </div>
      </div>
    </section>
  );
}
