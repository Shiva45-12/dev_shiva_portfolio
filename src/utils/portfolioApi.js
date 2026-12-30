import process from 'node:process';

const apiBaseUrl = (process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5001/api').replace(/\/+$/, '');

/**
 * Fetch an initial collection from the portfolio backend API with ISR caching
 * and a safe fallback to client-side loading when unavailable.
 */
export async function fetchInitialList(endpoint, revalidateSeconds = 300) {
  try {
    const response = await fetch(`${apiBaseUrl}/${endpoint}`, {
      next: { revalidate: revalidateSeconds },
      signal: AbortSignal.timeout(7000),
    });

    if (!response.ok) {
      console.warn(`[SEO SSR] ${endpoint} returned HTTP ${response.status}; using client loading fallback.`);
      return undefined;
    }

    const result = await response.json();
    if (!Array.isArray(result?.data)) {
      console.warn(`[SEO SSR] ${endpoint} response did not contain a data array; using client loading fallback.`);
      return undefined;
    }

    return result.data;
  } catch (error) {
    console.warn(`[SEO SSR] Could not fetch ${endpoint}; using client loading fallback.`, error);
    return undefined;
  }
}
