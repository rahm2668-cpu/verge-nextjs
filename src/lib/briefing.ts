import type { CalculatedBuildSpec } from './configurator';

export interface BriefingFormInput {
  fullName: string;
  email: string;
  organization: string;
  fleetScale: string;
}

export interface BriefingValidationResult {
  valid: boolean;
  errors: Partial<Record<keyof BriefingFormInput, string>>;
}

export interface UtmAttribution {
  utm_source: string;
  utm_medium: string;
  utm_campaign: string;
  utm_content: string;
  referrer: string;
}

export interface BriefingPayload {
  submitted_at: string;
  source: 'verge-nextjs';
  lead_tier: 'Field' | 'Enterprise Fleet';
  contact: BriefingFormInput;
  hardware_spec: {
    sensor: string;
    compute: string;
    battery: string;
    unit_price_usd: number;
    weight_kg: number;
    endurance_min: number;
  };
  attribution: UtmAttribution;
}

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export function validateBriefingForm(input: BriefingFormInput): BriefingValidationResult {
  const errors: Partial<Record<keyof BriefingFormInput, string>> = {};

  if (input.fullName.trim().length < 2) {
    errors.fullName = 'Enter your full name.';
  }
  if (!EMAIL_PATTERN.test(input.email.trim())) {
    errors.email = 'Enter a valid work email address.';
  }
  if (input.organization.trim().length < 2) {
    errors.organization = 'Enter your organization or team name.';
  }
  if (!input.fleetScale.trim()) {
    errors.fleetScale = 'Select an estimated fleet scale.';
  }

  return {
    valid: Object.keys(errors).length === 0,
    errors,
  };
}

export function extractUtmParams(search: string, referrer = ''): UtmAttribution {
  const params = new URLSearchParams(search);
  return {
    utm_source: params.get('utm_source')?.trim() ?? '',
    utm_medium: params.get('utm_medium')?.trim() ?? '',
    utm_campaign: params.get('utm_campaign')?.trim() ?? '',
    utm_content: params.get('utm_content')?.trim() ?? '',
    referrer: referrer.trim(),
  };
}

export function buildBriefingPayload(
  contact: BriefingFormInput,
  spec: CalculatedBuildSpec,
  attribution: UtmAttribution,
  timestamp = new Date().toISOString()
): BriefingPayload {
  const isEnterpriseScale = contact.fleetScale === '10-49' || contact.fleetScale === '50+';

  return {
    submitted_at: timestamp,
    source: 'verge-nextjs',
    lead_tier: isEnterpriseScale || spec.tier === 'Enterprise Fleet' ? 'Enterprise Fleet' : 'Field',
    contact: {
      fullName: contact.fullName.trim(),
      email: contact.email.trim(),
      organization: contact.organization.trim(),
      fleetScale: contact.fleetScale,
    },
    hardware_spec: {
      sensor: spec.selection.sensor,
      compute: spec.selection.compute,
      battery: spec.selection.battery,
      unit_price_usd: spec.totalPriceUsd,
      weight_kg: spec.totalWeightKg,
      endurance_min: spec.enduranceMin,
    },
    attribution,
  };
}
