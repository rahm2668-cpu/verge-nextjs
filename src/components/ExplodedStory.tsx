'use client';

import { m, useReducedMotion, useScroll, useTransform } from 'framer-motion';
import { useRef, useState } from 'react';

interface StoryStage {
  index: string;
  label: string;
  title: string;
  description: string;
  specKey: string;
  specValue: string;
}

const STAGES: StoryStage[] = [
  {
    index: '01',
    label: 'Chassis',
    title: 'Anodized titanium monocoque rated IP67',
    description:
      'CNC-machined magnesium-titanium core resists salt spray, freezing rain, and high-voltage EMI inside energized substations and offshore turbine nacelles.',
    specKey: 'Dry Frame Mass',
    specValue: '2.40 kg',
  },
  {
    index: '02',
    label: 'Optics',
    title: 'Solid-state LiDAR locked to dual thermal arrays',
    description:
      'Synchronized 1.8M points/second optical ring rotates on zero-contact bearings, pairing sub-millimeter geometry with 0.1°C radiometric heat signatures.',
    specKey: 'Capture Tolerance',
    specValue: '1.2 mm RMSE',
  },
  {
    index: '03',
    label: 'Edge Core',
    title: 'GPS-denied SLAM and on-device anomaly inference',
    description:
      'Dual Orin-class neural modules diff each pass against baseline CAD twins directly inside the pod—zero cloud upload latency before flagging fractures.',
    specKey: 'Edge Throughput',
    specValue: '275 TOPS',
  },
];

export function ExplodedStory() {
  const sectionRef = useRef<HTMLDivElement | null>(null);
  const prefersReduced = useReducedMotion();
  const [activeIdx, setActiveIdx] = useState(0);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start 75%', 'end 35%'],
  });

  const barScaleX = useTransform(scrollYProgress, [0, 1], [0.12, 1]);

  return (
    <section
      id="hardware"
      ref={sectionRef}
      className="border-t border-[#262a33] bg-[#090a0c] py-20 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-6">
        <div className="mb-10 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div className="max-w-2xl">
            <h2 className="text-3xl font-semibold tracking-tight text-[#f4f4f5] sm:text-4xl">
              Three engineered layers built for hostile field audits
            </h2>
            <p className="mt-3 text-base text-[#a1a7b3]">
              Every R-01 pod ships modular from chassis to optical turret so crews swap payloads in under two minutes without recalibrating SLAM.
            </p>
          </div>
          <div className="w-full max-w-[200px]">
            <div className="mb-1.5 flex items-center justify-between font-mono-tabular text-[11px] uppercase tracking-wider text-[#767d8b]">
              <span>Scroll Depth</span>
              <span>0{activeIdx + 1} / 03</span>
            </div>
            <div className="h-1 w-full overflow-hidden rounded-full bg-[#181b21]">
              <m.div
                style={{ scaleX: prefersReduced ? 1 : barScaleX, transformOrigin: '0% 50%' }}
                className="h-full w-full bg-[#f59e0b]"
              />
            </div>
          </div>
        </div>

        <div className="grid gap-4 md:grid-cols-3">
          {STAGES.map((stage, idx) => {
            const isActive = activeIdx === idx;
            return (
              <m.article
                key={stage.index}
                initial={prefersReduced ? { opacity: 1 } : { opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{ duration: 0.3, ease: 'easeOut', delay: prefersReduced ? 0 : idx * 0.08 }}
                onMouseEnter={() => setActiveIdx(idx)}
                onFocus={() => setActiveIdx(idx)}
                tabIndex={0}
                className={`flex flex-col justify-between rounded-xl border p-6 transition-colors ${
                  isActive
                    ? 'border-[#f59e0b]/60 bg-[#14171d]'
                    : 'border-[#262a33] bg-[#111317] hover:border-[#373d4a]'
                }`}
              >
                <div>
                  <div className="mb-5 flex items-center justify-between font-mono-tabular text-xs uppercase tracking-wider">
                    <span className={isActive ? 'text-[#f59e0b]' : 'text-[#767d8b]'}>
                      {stage.index} / {stage.label}
                    </span>
                    <span className="h-1.5 w-1.5 rounded-full bg-[#373d4a]" aria-hidden="true" />
                  </div>
                  <h3 className="text-xl font-semibold leading-snug text-[#f4f4f5]">
                    {stage.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-[#a1a7b3]">
                    {stage.description}
                  </p>
                </div>

                <div className="mt-8 flex items-baseline justify-between border-t border-[#262a33] pt-4">
                  <span className="text-xs text-[#767d8b]">{stage.specKey}</span>
                  <span className="font-mono-tabular text-sm font-semibold text-[#f4f4f5]">
                    {stage.specValue}
                  </span>
                </div>
              </m.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
