import fs from 'node:fs';
import path from 'node:path';
import process from 'node:process';
import { NextResponse } from 'next/server';

const FALLBACK_CV_PATH = '/Shiva_Vishwakarma_Resume.pdf';

const hasLocalFallbackPdf = () => {
  try {
    return fs.existsSync(path.join(process.cwd(), 'public', 'Shiva_Vishwakarma_Resume.pdf'));
  } catch {
    return false;
  }
};

export async function GET() {
  const apiBase = (process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5001/api').replace(
    /\/+$/,
    ''
  );
  const backendOrigin = apiBase.replace(/\/api$/, '');
  const fallbackAvailable = hasLocalFallbackPdf();
  const fallbackUrl = fallbackAvailable ? FALLBACK_CV_PATH : '';

  try {
    const response = await fetch(`${apiBase}/cv`, {
      next: { revalidate: 300 },
      signal: AbortSignal.timeout(4500),
    });

    if (!response.ok) {
      console.warn(`[CV Proxy] Backend /api/cv returned HTTP ${response.status}`);
      return NextResponse.json(
        {
          success: Boolean(fallbackUrl),
          url: fallbackUrl,
          source: 'fallback',
          message: `Backend returned HTTP ${response.status}`,
        },
        {
          status: fallbackUrl ? 200 : 502,
          headers: { 'Cache-Control': 'public, max-age=60, stale-while-revalidate=300' },
        }
      );
    }

    const payload = await response.json();
    const cv = payload?.data;

    if (payload?.success && cv) {
      if (cv.cloudinaryUrl && /^https?:\/\//i.test(cv.cloudinaryUrl)) {
        return NextResponse.json(
          { success: true, url: cv.cloudinaryUrl, source: 'cloudinary' },
          { headers: { 'Cache-Control': 'public, max-age=300, stale-while-revalidate=600' } }
        );
      }

      if (cv.fileUrl && cv.fileAvailable !== false) {
        const candidateUrl = /^https?:\/\//i.test(cv.fileUrl)
          ? cv.fileUrl
          : `${backendOrigin}${cv.fileUrl.startsWith('/') ? '' : '/'}${cv.fileUrl}`;

        try {
          const headCheck = await fetch(candidateUrl, {
            method: 'HEAD',
            signal: AbortSignal.timeout(2500),
          });
          if (headCheck.ok) {
            return NextResponse.json(
              { success: true, url: candidateUrl, source: 'backend' },
              { headers: { 'Cache-Control': 'public, max-age=300, stale-while-revalidate=600' } }
            );
          }
          console.warn(`[CV Proxy] Backend CV file returned HTTP ${headCheck.status}; falling back to local resume PDF.`);
        } catch (headErr) {
          console.warn('[CV Proxy] Backend CV file check failed:', headErr?.message || headErr);
        }
      }
    }
  } catch (error) {
    console.warn('[CV Proxy] Backend /api/cv request timed out or failed:', error?.message || error);
  }

  return NextResponse.json(
    {
      success: Boolean(fallbackUrl),
      url: fallbackUrl,
      source: 'fallback',
    },
    {
      status: fallbackUrl ? 200 : 503,
      headers: { 'Cache-Control': 'public, max-age=60, stale-while-revalidate=300' },
    }
  );
}
