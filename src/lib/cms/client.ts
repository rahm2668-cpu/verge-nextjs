import rawDeployments from '../../../content/deployments.json';
import { fetchDeploymentsFromSanity } from './sanity';
import type { CmsSourceMeta, Deployment, DeploymentCategory } from './types';

const VALID_CATEGORIES = new Set<DeploymentCategory>(['energy', 'infrastructure', 'datacenter']);
const SLUG_PATTERN = /^[a-z0-9-]+$/;

export function validateDeployments(items: Deployment[]): { valid: boolean; errors: string[] } {
  const errors: string[] = [];
  const seenSlugs = new Set<string>();

  for (const item of items) {
    if (!SLUG_PATTERN.test(item.slug)) {
      errors.push(`Invalid kebab-case slug: "${item.slug}"`);
    }
    if (seenSlugs.has(item.slug)) {
      errors.push(`Duplicate slug: "${item.slug}"`);
    }
    seenSlugs.add(item.slug);

    if (!VALID_CATEGORIES.has(item.category)) {
      errors.push(`Invalid category "${item.category}" on "${item.slug}"`);
    }
    if (!item.title.trim() || !item.client.trim() || !item.summary.trim()) {
      errors.push(`Missing required text fields on "${item.slug}"`);
    }
    if (!Array.isArray(item.metrics) || item.metrics.length !== 3) {
      errors.push(`Expected exactly 3 KPI metrics on "${item.slug}"`);
    }
    if (!item.seo?.title?.trim() || !item.seo?.description?.trim()) {
      errors.push(`Missing SEO metadata on "${item.slug}"`);
    }
  }

  return { valid: errors.length === 0, errors };
}

export function getLocalDeployments(): Deployment[] {
  return rawDeployments as Deployment[];
}

export async function getDeployments(): Promise<{ items: Deployment[]; meta: CmsSourceMeta }> {
  const remote = await fetchDeploymentsFromSanity();
  if (remote) {
    const check = validateDeployments(remote);
    if (check.valid) {
      return {
        items: remote,
        meta: { provider: 'sanity', totalRecords: remote.length },
      };
    }
  }

  const local = getLocalDeployments();
  return {
    items: local,
    meta: { provider: 'local-json', totalRecords: local.length },
  };
}

export async function getDeploymentBySlug(slug: string): Promise<Deployment | null> {
  const { items } = await getDeployments();
  return items.find((item) => item.slug === slug) ?? null;
}

export async function getDeploymentSlugs(): Promise<string[]> {
  const { items } = await getDeployments();
  return items.map((item) => item.slug);
}
