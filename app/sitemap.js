import process from 'node:process';
import { getProjectSlug, isPublishedProject, resolveProjectImage } from '../src/utils/projectSeo';

const baseUrl = 'https://www.shivavishwakarma.tech';
const apiBaseUrl = (process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5001/api').replace(/\/+$/, '');

export const dynamic = 'force-dynamic';

const toAbsoluteUrl = (pathOrUrl) => {
  if (!pathOrUrl) return null;
  try {
    const resolved = /^https?:\/\//i.test(pathOrUrl)
      ? pathOrUrl
      : new URL(pathOrUrl, baseUrl).toString();
    return resolved.replace(/&/g, '&amp;');
  } catch {
    return null;
  }
};

export default async function sitemap() {
  const defaultEntries = [
    {
      url: baseUrl,
      changeFrequency: 'weekly',
      priority: 1,
    },
  ];

  try {
    const response = await fetch(`${apiBaseUrl}/projects`, {
      cache: 'no-store',
      signal: AbortSignal.timeout(10000),
    });

    if (!response.ok) {
      throw new Error(`Projects endpoint returned HTTP ${response.status}`);
    }

    const result = await response.json();
    if (!Array.isArray(result?.data)) {
      throw new Error('Projects endpoint did not return a data array');
    }

    let latestTimestamp = 0;

    const projectEntries = result.data
      .filter(isPublishedProject)
      .filter((project) => project._id || project.id)
      .map((project) => {
        const lastModified = project.updatedAt ? new Date(project.updatedAt) : null;
        const hasValidDate = lastModified && Number.isFinite(lastModified.getTime());
        if (hasValidDate && lastModified.getTime() > latestTimestamp) {
          latestTimestamp = lastModified.getTime();
        }

        const id = project._id || project.id;
        const imageUrl = toAbsoluteUrl(resolveProjectImage(project));

        return {
          url: `${baseUrl}/projects/${getProjectSlug(project)}/${encodeURIComponent(id)}`,
          changeFrequency: 'monthly',
          priority: 0.7,
          ...(hasValidDate ? { lastModified } : {}),
          ...(imageUrl ? { images: [imageUrl] } : {}),
        };
      });

    const homeEntry = {
      url: baseUrl,
      changeFrequency: 'weekly',
      priority: 1,
      ...(latestTimestamp > 0 ? { lastModified: new Date(latestTimestamp) } : {}),
    };

    return [homeEntry, ...projectEntries];
  } catch (error) {
    console.warn('[SEO Sitemap] Could not load published projects for sitemap:', error);
    return defaultEntries;
  }
}
