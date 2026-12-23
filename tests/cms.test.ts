import { describe, expect, it } from 'vitest';
import {
  getDeploymentBySlug,
  getDeploymentSlugs,
  getLocalDeployments,
  validateDeployments,
} from '@/lib/cms/client';

describe('Headless CMS deployments', () => {
  it('validates all local deployment records cleanly', () => {
    const items = getLocalDeployments();
    const result = validateDeployments(items);

    expect(items.length).toBe(4);
    expect(result.valid).toBe(true);
    expect(result.errors).toEqual([]);
  });

  it('returns unique kebab-case slugs', async () => {
    const slugs = await getDeploymentSlugs();
    expect(new Set(slugs).size).toBe(slugs.length);
    for (const slug of slugs) {
      expect(slug).toMatch(/^[a-z0-9-]+$/);
    }
  });

  it('resolves known deployment slug and returns null for unknown slug', async () => {
    const found = await getDeploymentBySlug('north-sea-offshore');
    const missing = await getDeploymentBySlug('does-not-exist');

    expect(found?.client).toBe('Nordic Offshore Wind Consortium');
    expect(missing).toBeNull();
  });

  it('rejects duplicate slugs in validation', () => {
    const items = getLocalDeployments();
    const check = validateDeployments([items[0], items[0]]);

    expect(check.valid).toBe(false);
    expect(check.errors.some((e) => e.includes('Duplicate slug'))).toBe(true);
  });
});
