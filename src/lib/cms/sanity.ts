import type { Deployment } from './types';

const SANITY_QUERY = `*[_type == "deployment"] | order(publishedAt desc) {
  "slug": slug.current,
  title,
  client,
  category,
  location,
  publishedAt,
  summary,
  challenge,
  solution,
  metrics,
  hardwareConfig,
  seo
}`;

/**
 * Drop-in Sanity Headless CMS adapter.
 * Returns null cleanly when Sanity env vars are unset so local/CI static exports use typed local content.
 */
export async function fetchDeploymentsFromSanity(): Promise<Deployment[] | null> {
  const projectId = process.env.NEXT_PUBLIC_SANITY_PROJECT_ID;
  const dataset = process.env.NEXT_PUBLIC_SANITY_DATASET || 'production';

  if (!projectId) {
    return null;
  }

  const encoded = encodeURIComponent(SANITY_QUERY);
  const url = `https://${projectId}.api.sanity.io/v2024-01-01/data/query/${dataset}?query=${encoded}`;

  try {
    const res = await fetch(url, { cache: 'force-cache' });
    if (!res.ok) return null;
    const data = (await res.json()) as { result?: Deployment[] };
    return Array.isArray(data.result) && data.result.length > 0 ? data.result : null;
  } catch {
    return null;
  }
}
