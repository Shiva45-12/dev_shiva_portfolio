import process from 'node:process';
import { getProjectSlug, isPublishedProject, resolveProjectImage } from '../src/utils/projectSeo';
import { getBlogSlug, isPublishedBlog, resolveBlogImage } from '../src/utils/blogUtils';

const baseUrl = 'https://www.shivavishwakarma.tech';
const homeUrl = `${baseUrl}/`;
const aboutUrl = `${baseUrl}/about`;
const projectsUrl = `${baseUrl}/projects`;
const blogsUrl = `${baseUrl}/blogs`;
const contactUrl = `${baseUrl}/contact`;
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
  const staticEntries = [
    {
      url: homeUrl,
      changeFrequency: 'weekly',
      priority: 1,
      images: [`${baseUrl}/og-image.png`],
    },
    {
      url: aboutUrl,
      changeFrequency: 'monthly',
      priority: 0.9,
      images: [
        `${baseUrl}/shiva-vishwakarma-digicoders.png`,
        `${baseUrl}/assets/digicoders-building.jpg`,
      ],
    },
    {
      url: projectsUrl,
      changeFrequency: 'weekly',
      priority: 0.9,
    },
    {
      url: blogsUrl,
      changeFrequency: 'weekly',
      priority: 0.9,
    },
    {
      url: contactUrl,
      changeFrequency: 'monthly',
      priority: 0.8,
      images: [`${baseUrl}/og-image.png`],
    },
  ];

  let latestProjectTimestamp = 0;
  let latestBlogTimestamp = 0;
  let projectEntries = [];
  let blogEntries = [];

  const [projectsResult, blogsResult] = await Promise.allSettled([
    fetch(`${apiBaseUrl}/projects`, {
      cache: 'no-store',
      signal: AbortSignal.timeout(25000),
    }),
    fetch(`${apiBaseUrl}/blogs`, {
      cache: 'no-store',
      signal: AbortSignal.timeout(25000),
    }),
  ]);

  if (projectsResult.status === 'fulfilled' && projectsResult.value.ok) {
    try {
      const result = await projectsResult.value.json();
      if (Array.isArray(result?.data)) {
        projectEntries = result.data
          .filter(isPublishedProject)
          .filter((project) => project._id || project.id)
          .map((project) => {
            const lastModified = project.updatedAt ? new Date(project.updatedAt) : null;
            const hasValidDate = lastModified && Number.isFinite(lastModified.getTime());
            if (hasValidDate && lastModified.getTime() > latestProjectTimestamp) {
              latestProjectTimestamp = lastModified.getTime();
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
      }
    } catch (error) {
      console.warn('[SEO Sitemap] Could not parse projects payload:', error);
    }
  } else {
    console.warn('[SEO Sitemap] Projects endpoint unavailable for sitemap.');
  }

  if (blogsResult.status === 'fulfilled' && blogsResult.value.ok) {
    try {
      const result = await blogsResult.value.json();
      if (Array.isArray(result?.data)) {
        blogEntries = result.data
          .filter(isPublishedBlog)
          .map((blog) => {
            const dateCandidate = blog.updatedAt || blog.publishedAt || blog.createdAt;
            const lastModified = dateCandidate ? new Date(dateCandidate) : null;
            const hasValidDate = lastModified && Number.isFinite(lastModified.getTime());
            if (hasValidDate && lastModified.getTime() > latestBlogTimestamp) {
              latestBlogTimestamp = lastModified.getTime();
            }

            const imageUrl = toAbsoluteUrl(resolveBlogImage(blog));

            return {
              url: `${baseUrl}/blogs/${encodeURIComponent(getBlogSlug(blog))}`,
              changeFrequency: 'weekly',
              priority: 0.8,
              ...(hasValidDate ? { lastModified } : {}),
              ...(imageUrl ? { images: [imageUrl] } : {}),
            };
          });
      }
    } catch (error) {
      console.warn('[SEO Sitemap] Could not parse blogs payload:', error);
    }
  } else {
    console.warn('[SEO Sitemap] Blogs endpoint unavailable for sitemap.');
  }

  const maxTimestamp = Math.max(latestProjectTimestamp, latestBlogTimestamp);

  const homeEntry = {
    url: homeUrl,
    changeFrequency: 'weekly',
    priority: 1,
    images: [`${baseUrl}/og-image.png`],
    ...(maxTimestamp > 0 ? { lastModified: new Date(maxTimestamp) } : {}),
  };

  const projectsIndexEntry = {
    url: projectsUrl,
    changeFrequency: 'weekly',
    priority: 0.9,
    ...(latestProjectTimestamp > 0 ? { lastModified: new Date(latestProjectTimestamp) } : {}),
  };

  const blogsIndexEntry = {
    url: blogsUrl,
    changeFrequency: 'weekly',
    priority: 0.9,
    ...(latestBlogTimestamp > 0 ? { lastModified: new Date(latestBlogTimestamp) } : {}),
  };

  const allEntries = [
    homeEntry,
    staticEntries[1],
    projectsIndexEntry,
    blogsIndexEntry,
    staticEntries[4],
    ...projectEntries,
    ...blogEntries,
  ];

  const seenUrls = new Set();
  return allEntries.filter((entry) => {
    if (!entry?.url || seenUrls.has(entry.url)) return false;
    seenUrls.add(entry.url);
    return true;
  });
}
