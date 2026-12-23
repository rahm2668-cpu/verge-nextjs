'use client';

import { CheckCircle2 } from 'lucide-react';
import { useState, type FormEvent } from 'react';
import {
  buildBriefingPayload,
  extractUtmParams,
  validateBriefingForm,
  type BriefingFormInput,
} from '@/lib/briefing';
import { formatUsd, type CalculatedBuildSpec } from '@/lib/configurator';
import { Button } from './Button';

export function BriefingForm({ attachedSpec }: { attachedSpec: CalculatedBuildSpec }) {
  const [form, setForm] = useState<BriefingFormInput>({
    fullName: '',
    email: '',
    organization: '',
    fleetScale: '10-49',
  });
  const [errors, setErrors] = useState<Partial<Record<keyof BriefingFormInput, string>>>({});
  const [submitting, setSubmitting] = useState(false);
  const [submittedTier, setSubmittedTier] = useState<'Field' | 'Enterprise Fleet' | null>(null);
  const [submitError, setSubmitError] = useState<string | null>(null);

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSubmitError(null);

    const validation = validateBriefingForm(form);
    if (!validation.valid) {
      setErrors(validation.errors);
      return;
    }

    setErrors({});
    setSubmitting(true);

    const attribution =
      typeof window !== 'undefined'
        ? extractUtmParams(window.location.search, document.referrer)
        : extractUtmParams('');

    const payload = buildBriefingPayload(form, attachedSpec, attribution);
    const webhookUrl = process.env.NEXT_PUBLIC_WEBHOOK_URL;

    try {
      if (webhookUrl) {
        const res = await fetch(webhookUrl, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(payload),
        });
        if (!res.ok) {
          throw new Error(`Webhook returned ${res.status}`);
        }
      } else {
        await new Promise((r) => setTimeout(r, 350));
      }
      setSubmittedTier(payload.lead_tier);
    } catch {
      setSubmitError('Unable to deliver briefing request right now. Please try again.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section id="briefing" className="border-t border-[#262a33] bg-[#0c0e12] py-20 sm:py-24">
      <div className="mx-auto grid max-w-7xl gap-10 px-6 lg:grid-cols-[0.95fr_1.05fr]">
        <div>
          <h2 className="text-3xl font-semibold tracking-tight text-[#f4f4f5] sm:text-4xl">
            Schedule an engineering briefing
          </h2>
          <p className="mt-3 max-w-md text-base text-[#a1a7b3]">
            Submit your site parameters and active R-01 payload spec. Requests validate client-side and output tier-routed JSON ready for CRM webhooks.
          </p>

          <div className="mt-8 rounded-xl border border-[#262a33] bg-[#111317] p-5">
            <span className="font-mono-tabular text-[11px] uppercase tracking-wider text-[#767d8b]">
              Attached Configuration
            </span>
            <p className="mt-1.5 text-sm font-semibold text-[#f4f4f5]">
              {attachedSpec.sensorLabel} · {attachedSpec.computeLabel} · {attachedSpec.batteryLabel}
            </p>
            <p className="mt-1 font-mono-tabular text-xs text-[#f59e0b]">
              {formatUsd(attachedSpec.totalPriceUsd)} / unit · {attachedSpec.totalWeightKg.toFixed(2)} kg · {attachedSpec.enduranceMin} min
            </p>
          </div>
        </div>

        <div className="rounded-xl border border-[#262a33] bg-[#111317] p-6 sm:p-8">
          {submittedTier ? (
            <div className="flex flex-col items-start gap-3 py-6" role="status" aria-live="polite">
              <CheckCircle2 className="h-7 w-7 text-[#10b981]" aria-hidden="true" />
              <h3 className="text-xl font-semibold text-[#f4f4f5]">Briefing request captured</h3>
              <p className="text-sm text-[#a1a7b3]">
                Routed to the <strong>{submittedTier}</strong> engineering track with your{' '}
                {attachedSpec.sensorLabel} build ({formatUsd(attachedSpec.totalPriceUsd)}/unit).
                {process.env.NEXT_PUBLIC_WEBHOOK_URL ? '' : ' Running in local demo mode.'}
              </p>
              <Button variant="secondary" size="sm" onClick={() => setSubmittedTier(null)}>
                Submit another configuration
              </Button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} noValidate className="flex flex-col gap-4">
              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label htmlFor="briefing-name" className="mb-1.5 block text-xs font-medium text-[#a1a7b3]">
                    Full name
                  </label>
                  <input
                    id="briefing-name"
                    type="text"
                    value={form.fullName}
                    onChange={(e) => setForm({ ...form, fullName: e.target.value })}
                    placeholder="Elena Lindqvist"
                    className="h-11 w-full rounded-md border border-[#262a33] bg-[#090a0c] px-3 text-sm text-[#f4f4f5] placeholder:text-[#555c68] focus:border-[#f59e0b] focus:outline-none"
                  />
                  {errors.fullName ? (
                    <p role="alert" className="mt-1 text-xs text-[#ef4444]">
                      {errors.fullName}
                    </p>
                  ) : null}
                </div>

                <div>
                  <label htmlFor="briefing-email" className="mb-1.5 block text-xs font-medium text-[#a1a7b3]">
                    Work email
                  </label>
                  <input
                    id="briefing-email"
                    type="email"
                    value={form.email}
                    onChange={(e) => setForm({ ...form, email: e.target.value })}
                    placeholder="ops@company.com"
                    className="h-11 w-full rounded-md border border-[#262a33] bg-[#090a0c] px-3 text-sm text-[#f4f4f5] placeholder:text-[#555c68] focus:border-[#f59e0b] focus:outline-none"
                  />
                  {errors.email ? (
                    <p role="alert" className="mt-1 text-xs text-[#ef4444]">
                      {errors.email}
                    </p>
                  ) : null}
                </div>
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label htmlFor="briefing-org" className="mb-1.5 block text-xs font-medium text-[#a1a7b3]">
                    Organization
                  </label>
                  <input
                    id="briefing-org"
                    type="text"
                    value={form.organization}
                    onChange={(e) => setForm({ ...form, organization: e.target.value })}
                    placeholder="Helvetia Grid"
                    className="h-11 w-full rounded-md border border-[#262a33] bg-[#090a0c] px-3 text-sm text-[#f4f4f5] placeholder:text-[#555c68] focus:border-[#f59e0b] focus:outline-none"
                  />
                  {errors.organization ? (
                    <p role="alert" className="mt-1 text-xs text-[#ef4444]">
                      {errors.organization}
                    </p>
                  ) : null}
                </div>

                <div>
                  <label htmlFor="briefing-scale" className="mb-1.5 block text-xs font-medium text-[#a1a7b3]">
                    Estimated fleet size
                  </label>
                  <select
                    id="briefing-scale"
                    value={form.fleetScale}
                    onChange={(e) => setForm({ ...form, fleetScale: e.target.value })}
                    className="h-11 w-full rounded-md border border-[#262a33] bg-[#090a0c] px-3 text-sm text-[#f4f4f5] focus:border-[#f59e0b] focus:outline-none"
                  >
                    <option value="1-9">1–9 units (Field)</option>
                    <option value="10-49">10–49 units (Enterprise Fleet)</option>
                    <option value="50+">50+ units (Enterprise Fleet)</option>
                  </select>
                  {errors.fleetScale ? (
                    <p role="alert" className="mt-1 text-xs text-[#ef4444]">
                      {errors.fleetScale}
                    </p>
                  ) : null}
                </div>
              </div>

              {submitError ? (
                <p role="alert" className="text-xs text-[#ef4444]">
                  {submitError}
                </p>
              ) : null}

              <div className="pt-2">
                <Button type="submit" variant="primary" size="md" disabled={submitting} className="w-full">
                  {submitting ? 'Submitting briefing...' : 'Request engineering briefing'}
                </Button>
              </div>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}
