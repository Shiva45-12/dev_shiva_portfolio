'use client';

import { useEffect, useState } from 'react';
import { Download } from 'lucide-react';
import { DEFAULT_CV_URL, getActiveCvUrl } from '../utils/cvClient';

export default function DownloadCvButton({ className = '' }) {
  const [cvDownloadUrl, setCvDownloadUrl] = useState(DEFAULT_CV_URL);

  useEffect(() => {
    let active = true;
    getActiveCvUrl().then((url) => {
      if (active && url) setCvDownloadUrl(url);
    });
    return () => {
      active = false;
    };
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
