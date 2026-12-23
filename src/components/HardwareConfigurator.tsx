'use client';

import { AnimatePresence, m } from 'framer-motion';
import {
  BATTERY_OPTIONS,
  COMPUTE_OPTIONS,
  SENSOR_OPTIONS,
  calculateBuildSpec,
  formatUsd,
  type CalculatedBuildSpec,
  type ConfigOption,
  type HardwareSelection,
} from '@/lib/configurator';
import { Button } from './Button';

interface OptionGroupProps<T extends string> {
  legend: string;
  groupId: string;
  options: ConfigOption<T>[];
  selected: T;
  onSelect: (id: T) => void;
}

function OptionGroup<T extends string>({
  legend,
  groupId,
  options,
  selected,
  onSelect,
}: OptionGroupProps<T>) {
  return (
    <fieldset className="flex flex-col gap-2.5">
      <legend className="font-mono-tabular text-xs uppercase tracking-wider text-[#a1a7b3]">
        {legend}
      </legend>
      <div className="grid gap-2 sm:grid-cols-2 lg:grid-cols-3">
        {options.map((opt) => {
          const isSelected = opt.id === selected;
          return (
            <button
              key={opt.id}
              type="button"
              onClick={() => onSelect(opt.id)}
              aria-pressed={isSelected}
              className={`relative flex cursor-pointer flex-col items-start rounded-lg border p-3.5 text-left transition-colors ${
                isSelected
                  ? 'border-[#f59e0b]/70 text-[#f4f4f5]'
                  : 'border-[#262a33] bg-[#111317] text-[#a1a7b3] hover:border-[#373d4a] hover:text-[#f4f4f5]'
              }`}
            >
              {isSelected ? (
                <m.span
                  layoutId={groupId}
                  transition={{ type: 'spring', duration: 0.35, bounce: 0 }}
                  className="pointer-events-none absolute inset-0 rounded-lg bg-[#181b21]"
                  aria-hidden="true"
                />
              ) : null}
              <span className="relative z-10 text-sm font-semibold">{opt.label}</span>
              <span className="relative z-10 mt-1 text-xs text-[#767d8b]">{opt.spec}</span>
              <span className="relative z-10 mt-2 font-mono-tabular text-xs text-[#f59e0b]">
                +{formatUsd(opt.priceUsd)}
              </span>
            </button>
          );
        })}
      </div>
    </fieldset>
  );
}

interface HardwareConfiguratorProps {
  selection: HardwareSelection;
  onChange: (next: HardwareSelection) => void;
  onLockSpec: (spec: CalculatedBuildSpec) => void;
}

export function HardwareConfigurator({
  selection,
  onChange,
  onLockSpec,
}: HardwareConfiguratorProps) {
  const spec = calculateBuildSpec(selection);

  const handleLock = () => {
    onLockSpec(spec);
    const el = document.getElementById('briefing');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section id="configurator" className="border-t border-[#262a33] bg-[#0c0e12] py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-6">
        <div className="mb-10 max-w-2xl">
          <h2 className="text-3xl font-semibold tracking-tight text-[#f4f4f5] sm:text-4xl">
            Configure your R-01 payload stack
          </h2>
          <p className="mt-3 text-base text-[#a1a7b3]">
            Weight, endurance, and fleet routing update deterministically as you swap optical, compute, and battery modules.
          </p>
        </div>

        <div className="grid gap-8 lg:grid-cols-[1.5fr_0.9fr]">
          <div className="flex flex-col gap-6">
            <OptionGroup
              legend="Optical Payload"
              groupId="config-sensor-pill"
              options={SENSOR_OPTIONS}
              selected={selection.sensor}
              onSelect={(sensor) => onChange({ ...selection, sensor })}
            />
            <OptionGroup
              legend="Edge Compute"
              groupId="config-compute-pill"
              options={COMPUTE_OPTIONS}
              selected={selection.compute}
              onSelect={(compute) => onChange({ ...selection, compute })}
            />
            <OptionGroup
              legend="Battery Pack"
              groupId="config-battery-pill"
              options={BATTERY_OPTIONS}
              selected={selection.battery}
              onSelect={(battery) => onChange({ ...selection, battery })}
            />
          </div>

          <aside className="flex flex-col justify-between rounded-xl border border-[#262a33] bg-[#111317] p-6">
            <div>
              <div className="flex items-center justify-between border-b border-[#262a33] pb-4">
                <span className="font-mono-tabular text-xs uppercase tracking-wider text-[#767d8b]">
                  Unit Estimate
                </span>
                <span className="font-mono-tabular rounded border border-[#262a33] bg-[#181b21] px-2 py-0.5 text-[11px] font-medium text-[#10b981]">
                  {spec.tier}
                </span>
              </div>

              <div className="mt-5 min-h-[52px]">
                <AnimatePresence initial={false} mode="wait">
                  <m.p
                    key={spec.totalPriceUsd}
                    initial={{ opacity: 0, y: 4 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -4 }}
                    transition={{ duration: 0.16, ease: 'easeOut' }}
                    className="font-mono-tabular text-4xl font-semibold tracking-tight text-[#f4f4f5]"
                  >
                    {formatUsd(spec.totalPriceUsd)}
                  </m.p>
                </AnimatePresence>
              </div>
              <p className="mt-1 text-xs text-[#767d8b]">Base R-01 chassis ($14,900) included</p>

              <dl className="mt-6 flex flex-col gap-3 border-t border-[#262a33] pt-5 text-sm">
                <div className="flex items-center justify-between">
                  <dt className="text-[#a1a7b3]">Payload Weight</dt>
                  <dd className="font-mono-tabular font-semibold text-[#f4f4f5]">
                    {spec.totalWeightKg.toFixed(2)} kg
                  </dd>
                </div>
                <div className="flex items-center justify-between">
                  <dt className="text-[#a1a7b3]">Nominal Endurance</dt>
                  <dd className="font-mono-tabular font-semibold text-[#f4f4f5]">
                    {spec.enduranceMin} min
                  </dd>
                </div>
                <div className="flex items-center justify-between">
                  <dt className="text-[#a1a7b3]">Primary Tolerance</dt>
                  <dd className="font-mono-tabular font-semibold text-[#10b981]">
                    {spec.accuracyLabel}
                  </dd>
                </div>
              </dl>
            </div>

            <div className="mt-8">
              <Button variant="primary" size="md" className="w-full" onClick={handleLock}>
                Attach spec to briefing
              </Button>
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
}
