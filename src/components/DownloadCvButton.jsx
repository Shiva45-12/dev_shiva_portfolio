'use client';

/* global process */

import { useEffect, useState } from 'react';
import { Download } from 'lucide-react';

export default function DownloadCvButton({ className = '' }) {
  const [cvDownloadUrl, setCvDownloadUrl] = useState('/Shiva_Vishwakarma_Resume.pdf');

  useEffect(() => {
    const apiBase = (process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5001/api').replace(/\/+$/, '');
    fetch(`${apiBase}/cv`)
      .then((res) => res.json())
      .then((data) => {
        if (data?.success && data.data) {
          if (data.data.cloudinaryUrl) {
            setCvDownloadUrl(data.data.cloudinaryUrl);
          } else if (data.data.fileUrl) {
            const origin = apiBase.replace(/\/api$/, '');
            setCvDownloadUrl(`${origin}${data.data.fileUrl}`);
          }
        }
      })
      .catch(() => {});
  }, []);

  return (
    <a
      href={cvDownloadUrl}
      download="Shiva_Vishwakarma_Resume.pdf"
      target="_blank"
      rel="noopener noreferrer"
      className={`group inline-flex items-center justify-center gap-2.5 rounded-full bg-black px-6 py-3 text-xs font-bold text-white shadow-[0_8px_22px_rgba(0,0,0,0.22)] transition-all hover:-translate-y-0.5 hover:bg-zinc-800 sm:text-sm ${className}`}
    >
      <span>Download CV</span>
      <Download
        aria-hidden="true"
        className="h-4 w-4 transition-transform duration-200 group-hover:translate-y-0.5"
      />
    </a>
  );
}
