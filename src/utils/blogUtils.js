/* global process */

export const SITE_URL = 'https://www.shivavishwakarma.tech';

export const getApiBaseUrl = () =>
  (process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5001/api').replace(/\/+$/, '');

export const slugifyBlog = (value = '') =>
  String(value)
    .toLowerCase()
    .trim()
    .replace(/&/g, ' and ')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '') || 'blog-article';

export const getBlogSlug = (blog) => blog?.slug || slugifyBlog(blog?.title || 'blog-article');

export const isPublishedBlog = (blog) =>
  String(blog?.status || 'Published').toLowerCase() !== 'draft';

export const optimizeCloudinaryBlogUrl = (url, width = 1000) => {
  if (typeof url !== 'string' || !url.includes('res.cloudinary.com') || !url.includes('/image/upload/')) {
    return url;
  }
  if (/\/image\/upload\/[^/]*(f_auto|q_auto)/.test(url)) {
    return url;
  }
  return url.replace('/image/upload/', `/image/upload/f_auto,q_auto,w_${width}/`);
};

export const resolveBlogImage = (blog) => {
  const apiOrigin = getApiBaseUrl().replace(/\/api$/, '');
  const raw =
    blog?.coverImage || blog?.cloudinaryImage || blog?.localImage || blog?.image || '';

  if (!raw || typeof raw !== 'string') return '/og-image.png';
  if (/^https?:\/\//i.test(raw) || raw.startsWith('data:')) return optimizeCloudinaryBlogUrl(raw);
  if (raw.startsWith('/uploads/')) return `${apiOrigin}${raw}`;
  if (raw.startsWith('uploads/')) return `${apiOrigin}/${raw}`;
  if (raw.startsWith('/')) return raw;
  return `${apiOrigin}/${raw}`;
};

export const formatBlogDate = (dateInput) => {
  if (!dateInput) return 'Recent';
  try {
    const d = new Date(dateInput);
    if (Number.isNaN(d.getTime())) return 'Recent';
    return d.toLocaleDateString('en-US', {
      month: 'short',
      day: '2-digit',
      year: 'numeric',
    });
  } catch {
    return 'Recent';
  }
};

export const decodeBasicEntities = (text = '') =>
  String(text)
    .replace(/&amp;/gi, '&')
    .replace(/&lt;/gi, '<')
    .replace(/&gt;/gi, '>')
    .replace(/&quot;/gi, '"')
    .replace(/&#39;|&apos;/gi, "'")
    .replace(/&nbsp;/gi, ' ')
    .replace(/\s+/g, ' ')
    .trim();

export const stripHtmlTags = (html = '') =>
  decodeBasicEntities(String(html).replace(/<[^>]*>/g, ' '));

/**
 * Parse H2 and H3 headings from rich HTML content, inject deterministic unique IDs,
 * and return the updated HTML alongside the Table of Contents entries.
 */
export const extractHeadingsAndInjectIds = (html = '') => {
  if (!html || typeof html !== 'string') {
    return { processedHtml: '', headings: [] };
  }

  const headings = [];
  const usedIds = new Set();

  const processedHtml = html.replace(
    /<h([23])([^>]*)>([\s\S]*?)<\/h\1>/gi,
    (fullMatch, levelStr, attrs = '', innerHtml = '') => {
      const level = Number(levelStr);
      const cleanText = stripHtmlTags(innerHtml);
      if (!cleanText) return fullMatch;

      const existingIdMatch = attrs.match(/\bid\s*=\s*["']([^"']+)["']/i);
      const baseSlug = existingIdMatch?.[1] || slugifyBlog(cleanText);
      let uniqueId = baseSlug || `section-${headings.length + 1}`;
      let counter = 2;
      while (usedIds.has(uniqueId)) {
        uniqueId = `${baseSlug}-${counter}`;
        counter += 1;
      }
      usedIds.add(uniqueId);

      headings.push({
        id: uniqueId,
        text: cleanText,
        level,
      });

      const cleanedAttrs = attrs.replace(/\s*\bid\s*=\s*["'][^"']*["']/gi, '');
      return `<h${level}${cleanedAttrs} id="${uniqueId}">${innerHtml}</h${level}>`;
    }
  );

  return { processedHtml, headings };
};

export const formatBlogReadTime = (blog) => {
  const raw = String(blog?.readTime || '').trim();
  if (raw && !/^auto$/i.test(raw)) {
    return raw;
  }

  const text = stripHtmlTags(blog?.content || blog?.excerpt || '');
  if (!text) return '3 min read';
  const words = text.split(/\s+/).filter(Boolean).length;
  const mins = Math.max(1, Math.ceil(words / 200));
  return `${mins} min read`;
};

export async function fetchPublishedBlogs(revalidateSeconds = 300) {
  const apiBaseUrl = getApiBaseUrl();
  try {
    const fetchOptions =
      revalidateSeconds === 0
        ? { cache: 'no-store', signal: AbortSignal.timeout(7000) }
        : { next: { revalidate: revalidateSeconds }, signal: AbortSignal.timeout(7000) };

    const response = await fetch(`${apiBaseUrl}/blogs`, fetchOptions);

    if (!response.ok) {
      console.warn(`[Blog SSR] GET /blogs returned HTTP ${response.status}`);
      return undefined;
    }

    const result = await response.json();
    if (!Array.isArray(result?.data)) {
      return undefined;
    }
    return result.data.filter(isPublishedBlog);
  } catch (error) {
    console.warn('[Blog SSR] Could not fetch /blogs:', error?.message || error);
    return undefined;
  }
}

export async function fetchPublishedBlogBySlug(slugOrId, revalidateSeconds = 300) {
  const apiBaseUrl = getApiBaseUrl();
  const safeSlug = encodeURIComponent(String(slugOrId || '').trim());
  if (!safeSlug) return null;

  try {
    const response = await fetch(`${apiBaseUrl}/blogs/public/${safeSlug}`, {
      next: { revalidate: revalidateSeconds },
      signal: AbortSignal.timeout(7000),
    });

    if (response.status === 404) {
      return null;
    }

    if (!response.ok) {
      throw new Error(`HTTP ${response.status}`);
    }

    const result = await response.json();
    const blog = result?.data?.blog || null;
    const recentBlogs = Array.isArray(result?.data?.recentBlogs) ? result.data.recentBlogs : [];

    if (!blog || !isPublishedBlog(blog)) return null;
    return { blog, recentBlogs };
  } catch (error) {
    console.warn(`[Blog SSR] Fallback lookup for ${slugOrId}:`, error?.message || error);
    const list = await fetchPublishedBlogs(revalidateSeconds);
    if (!Array.isArray(list)) return null;
    const matched = list.find(
      (b) => getBlogSlug(b) === slugOrId || String(b._id || b.id) === String(slugOrId)
    );
    if (!matched) return null;
    const recentBlogs = list
      .filter((b) => String(b._id || b.id) !== String(matched._id || matched.id))
      .slice(0, 5);
    return { blog: matched, recentBlogs };
  }
}
