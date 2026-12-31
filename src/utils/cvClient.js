'use client';

const DEFAULT_CV_URL = '/Shiva_Vishwakarma_Resume.pdf';

let cachedCvUrl = null;
let inflightCvPromise = null;

/**
 * Deduplicates and resolves the active CV download URL through the same-origin
 * Next.js /api/cv proxy (preventing client-side Render cold-start ERR_TIMED_OUT).
 */
export async function getActiveCvUrl() {
  if (cachedCvUrl) return cachedCvUrl;
  if (inflightCvPromise) return inflightCvPromise;

  inflightCvPromise = (async () => {
    try {
      const response = await fetch('/api/cv', {
        signal:
          typeof AbortSignal !== 'undefined' && typeof AbortSignal.timeout === 'function'
            ? AbortSignal.timeout(6000)
            : undefined,
      });

      if (!response.ok) {
        console.warn(`[CV Client] /api/cv returned HTTP ${response.status}; using local resume fallback.`);
        return DEFAULT_CV_URL;
      }

      const data = await response.json();
      if (data?.success && typeof data.url === 'string' && data.url.trim()) {
        cachedCvUrl = data.url.trim();
        return cachedCvUrl;
      }

      return DEFAULT_CV_URL;
    } catch (error) {
      console.warn('[CV Client] Failed to resolve active CV URL; using local fallback.', error);
      return DEFAULT_CV_URL;
    } finally {
      inflightCvPromise = null;
    }
  })();

  return inflightCvPromise;
}

export { DEFAULT_CV_URL };
