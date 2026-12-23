import { describe, expect, it } from 'vitest';
import {
  buildBriefingPayload,
  extractUtmParams,
  validateBriefingForm,
} from '@/lib/briefing';
import { calculateBuildSpec } from '@/lib/configurator';

describe('briefing validation and payload', () => {
  it('accepts valid briefing contact input', () => {
    const res = validateBriefingForm({
      fullName: 'Nadia Rahma',
      email: 'ops@helvetia.example',
      organization: 'Helvetia Grid',
      fleetScale: '10-49',
    });

    expect(res.valid).toBe(true);
    expect(res.errors).toEqual({});
  });

  it('rejects invalid email and blank organization', () => {
    const res = validateBriefingForm({
      fullName: 'A',
      email: 'not-an-email',
      organization: '',
      fleetScale: '',
    });

    expect(res.valid).toBe(false);
    expect(res.errors.fullName).toBeDefined();
    expect(res.errors.email).toBeDefined();
    expect(res.errors.organization).toBeDefined();
    expect(res.errors.fleetScale).toBeDefined();
  });

  it('parses UTM attribution parameters safely', () => {
    const utm = extractUtmParams(
      '?utm_source=linkedin&utm_medium=portfolio&utm_campaign=creative_dev',
      'https://github.com/'
    );

    expect(utm.utm_source).toBe('linkedin');
    expect(utm.utm_campaign).toBe('creative_dev');
    expect(utm.referrer).toBe('https://github.com/');
  });

  it('builds structured tier-routed JSON payload with hardware spec', () => {
    const spec = calculateBuildSpec({
      sensor: 'thermal-dual',
      compute: 'dual-neural',
      battery: 'extended-95',
    });
    const payload = buildBriefingPayload(
      {
        fullName: 'Nadia Rahma',
        email: 'ops@helvetia.example',
        organization: 'Helvetia Grid',
        fleetScale: '10-49',
      },
      spec,
      extractUtmParams('?utm_source=github'),
      '2026-12-24T00:00:00.000Z'
    );

    expect(payload.source).toBe('verge-nextjs');
    expect(payload.lead_tier).toBe('Enterprise Fleet');
    expect(payload.hardware_spec.unit_price_usd).toBe(spec.totalPriceUsd);
    expect(payload.attribution.utm_source).toBe('github');
  });
});
