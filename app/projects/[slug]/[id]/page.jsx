import { cache } from 'react';
import { notFound, permanentRedirect } from 'next/navigation';
import process from 'node:process';
import { getProjectSlug, isPublishedProject } from '../../../../src/utils/projectSeo';

const apiBaseUrl = (process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5001/api').replace(
  /\/+$/,
  ''
);

const getProjectById = cache(async (id) => {
  try {
    const response = await fetch(`${apiBaseUrl}/projects/public/${encodeURIComponent(id)}`, {
      next: { revalidate: 300 },
      signal: AbortSignal.timeout(7000),
    });

    if (response.ok) {
      const result = await response.json();
      if (result?.data && isPublishedProject(result.data)) {
        return result.data;
      }
    }
  } catch {
    // Fallback to list lookup
  }

  try {
    const listResponse = await fetch(`${apiBaseUrl}/projects`, {
      next: { revalidate: 300 },
      signal: AbortSignal.timeout(7000),
    });
    if (!listResponse.ok) return null;
    const listResult = await listResponse.json();
    return Array.isArray(listResult?.data)
      ? listResult.data.find(
          (item) => String(item._id || item.id) === String(id) && isPublishedProject(item)
        ) || null
      : null;
  } catch {
    return null;
  }
});

export default async function LegacyProjectRedirectPage({ params }) {
  const { id } = await params;
  const project = await getProjectById(id);

  if (!project) {
    notFound();
  }

  const canonicalSlug = getProjectSlug(project);
  permanentRedirect(`/projects/${encodeURIComponent(canonicalSlug)}`);
}
