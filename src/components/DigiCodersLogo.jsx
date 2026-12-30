import Image from 'next/image';

/**
 * Official DigiCoders Technologies (P) Ltd. logo using the real brand image
 * clipped cleanly into a circle to remove outer square corners.
 */
export function DigiCodersLogo({ variant = 'light', className = 'w-44 h-44' }) {
  const isDark = variant === 'dark';

  return (
    <div
      className={`relative overflow-hidden rounded-full ${
        isDark ? 'bg-[#0B0B0F]' : 'bg-white'
      } ${className}`}
    >
      <Image
        src="/assets/digicoders-real-logo.jpg"
        alt="DigiCoder Technology Pvt. Ltd. logo"
        fill
        sizes="(max-width: 640px) 160px, 180px"
        quality={85}
        className="rounded-full object-cover scale-[1.01]"
      />
    </div>
  );
}

/**
 * Clean Laptop + Graduation Cap illustration for Summer Training card
 */
export function SummerTrainingIcon({ className = 'w-14 h-14' }) {
  return (
    <svg
      viewBox="0 0 80 80"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      className={className}
    >
      <rect width="80" height="80" rx="18" fill="#F8FAFC" />
      {/* Code Document Card */}
      <rect x="18" y="22" width="44" height="30" rx="4" fill="#1E293B" />
      <rect x="21" y="25" width="38" height="24" rx="2" fill="#0F172A" />
      {/* Code Symbol </> */}
      <path
        d="M35 33L30 37L35 41M45 33L50 37L45 41M41.5 31.5L38.5 42.5"
        stroke="#E2E8F0"
        strokeWidth="2.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      {/* Laptop Base */}
      <path
        d="M12 53H68L64 59H16L12 53Z"
        fill="#CBD5E1"
        stroke="#1E293B"
        strokeWidth="1.6"
        strokeLinejoin="round"
      />
      <rect x="34" y="54.5" width="12" height="2" rx="1" fill="#64748B" />
      {/* Graduation Cap Floating Top Right */}
      <path d="M54 14L69 20L54 26L39 20L54 14Z" fill="#0F172A" stroke="#FFFFFF" strokeWidth="1.2" />
      <path d="M45 22.5V29C45 29 49 32 54 32C59 32 63 29 63 29V22.5" fill="#1E293B" />
      <path d="M67 21V29" stroke="#F59E0B" strokeWidth="1.8" strokeLinecap="round" />
      <circle cx="67" cy="30" r="1.5" fill="#F59E0B" />
    </svg>
  );
}

export default DigiCodersLogo;
