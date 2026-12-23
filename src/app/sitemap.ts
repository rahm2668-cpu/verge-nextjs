import type { MetadataRoute } from 'next';
import { getDeploymentSlugs } from '@/lib/cms/client';

export const dynamic = 'force-static';

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const baseUrl = 'https://rahm2668-cpu.github.io/verge-nextjs';
  const slugs = await getDeploymentSlugs();

  return [
    {
      url: `${baseUrl}/`,
      changeFrequency: 'weekly',
      priority: 1,
    },
    {
      url: `${baseUrl}/design-system/`,
      changeFrequency: 'monthly',
      priority: 0.7,
    },
    ...slugs.map((slug) => ({
      url: `${baseUrl}/deployments/${slug}/`,
      changeFrequency: 'monthly' as const,
      priority: 0.8,
    })),
  ];
}
