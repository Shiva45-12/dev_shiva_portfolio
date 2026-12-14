import process from 'node:process';
import { getProjectSlug, isPublishedProject } from '../src/utils/projectSeo';

const baseUrl = 'https://www.shivavishwakarma.tech';
const apiBaseUrl = (process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5001/api').replace(/\/+$/, '');

export const dynamic = 'force-dynamic';

export default async function sitemap() {
  const entries = [
    {
      url: baseUrl,
      changeFrequency: 'weekly',
      priority: 1,
    },
  ];

  try {
    const response = await fetch(`${apiBaseUrl}/projects`, {
      cache: 'no-store',
      signal: AbortSignal.timeout(5000),
    });

    if (!response.ok) {
      throw new Error(`Projects endpoint returned HTTP ${response.status}`);
    }

    const result = await response.json();
    if (!Array.isArray(result?.data)) {
      throw new Error('Projects endpoint did not return a data array');
    }

    const projectEntries = result.data
      .filter(isPublishedProject)
      .filter((project) => project._id || project.id)
      .map((project) => {
        const lastModified = project.updatedAt ? new Date(project.updatedAt) : null;
        const id = project._id || project.id;

        return {
          url: `${baseUrl}/projects/${getProjectSlug(project)}/${encodeURIComponent(id)}`,
          changeFrequency: 'monthly',
          priority: 0.7,
          ...(lastModified && Number.isFinite(lastModified.getTime()) ? { lastModified } : {}),
        };
      });

    return [...entries, ...projectEntries];
  } catch (error) {
    console.warn('[SEO Sitemap] Could not load published projects for sitemap:', error);
    return entries;
  }
}
