import Image from 'next/image';
import Link from 'next/link';
import { Send } from 'lucide-react';
import Navbar from '../../src/components/Navbar';
import Footer from '../../src/components/Footer';
import ContactPageClient from '../../src/components/ContactPageClient';
import heroLightBg from '../../src/assets/hero-light-bg.jpg';

const siteUrl = 'https://www.shivavishwakarma.tech';
const pageUrl = `${siteUrl}/contact`;
const pageTitle = 'Contact Shiva Vishwakarma | Hire MERN Stack & Software Developer in Lucknow';
const pageDescription =
  'Contact Shiva Vishwakarma, Software Developer and MERN Stack Specialist in Lucknow, India, for full-time developer roles, custom web applications, e-commerce websites, ERP/CRM dashboards, and REST APIs.';

// eslint-disable-next-line react-refresh/only-export-components
export const metadata = {
  title: {
    absolute: pageTitle,
  },
  description: pageDescription,
  alternates: {
    canonical: pageUrl,
  },
  openGraph: {
    type: 'website',
    locale: 'en_IN',
    url: pageUrl,
    title: pageTitle,
    description: pageDescription,
    siteName: 'Shiva Vishwakarma Portfolio',
    images: [
      {
        url: '/og-image.png',
        width: 1200,
        height: 630,
        alt: 'Contact Shiva Vishwakarma - Software & MERN Stack Developer in Lucknow',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: pageTitle,
    description: pageDescription,
    creator: '@Shiva_45_12',
    images: ['/og-image.png'],
  },
};

const structuredData = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'ContactPage',
      '@id': `${pageUrl}#contactpage`,
      url: pageUrl,
      name: pageTitle,
      description: pageDescription,
      inLanguage: 'en-IN',
      isPartOf: {
        '@id': `${siteUrl}/#website`,
      },
      mainEntity: {
        '@id': `${siteUrl}/#person`,
      },
    },
    {
      '@type': 'BreadcrumbList',
      '@id': `${pageUrl}#breadcrumb`,
      itemListElement: [
        {
          '@type': 'ListItem',
          position: 1,
          name: 'Home',
          item: `${siteUrl}/`,
        },
        {
          '@type': 'ListItem',
          position: 2,
          name: 'Contact',
          item: pageUrl,
        },
      ],
    },
  ],
};

export default function ContactPage() {
  return (
    <div className="min-h-screen bg-[#f8f9fb] text-zinc-900 selection:bg-black selection:text-white">
      <Navbar />

      <main className="relative overflow-hidden">
        {/* ============================================================== */}
        {/* 1. LIGHT CLAYMORPHIC HEADER BANNER WITH HANDWRITING & ENVELOPE */}
        {/* ============================================================== */}
        <section
          aria-labelledby="contact-page-heading"
          className="relative overflow-hidden bg-[#f6f7fa] pt-24 pb-20 sm:pt-28 sm:pb-24"
        >
          {/* Ambient Light Backdrop */}
          <div className="pointer-events-none absolute inset-0 select-none overflow-hidden">
            <Image
              src={heroLightBg}
              alt=""
              fill
              priority
              sizes="100vw"
              quality={75}
              className="object-cover object-center opacity-80"
            />
            <div className="absolute inset-0 bg-gradient-to-b from-white/55 via-white/30 to-[#f8f9fb]" />
          </div>

          <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            {/* Breadcrumb */}
            <nav aria-label="Breadcrumb" className="mb-6 text-xs text-slate-500 sm:text-sm">
              <ol className="flex flex-wrap items-center gap-2">
                <li>
                  <Link href="/" className="font-medium transition-colors hover:text-black">
                    Home
                  </Link>
                </li>
                <li aria-hidden="true">/</li>
                <li aria-current="page" className="font-semibold text-zinc-900">
                  Contact
                </li>
              </ol>
            </nav>

            {/* Centered Hero with Left Handwriting + Right Envelope Accent */}
            <div className="relative flex flex-col items-center justify-center py-4 text-center sm:py-6">
              {/* Left Handwriting Graphic (md+) */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute top-1/2 left-4 hidden -translate-y-1/2 -rotate-12 select-none md:block lg:left-10"
              >
                <p className="font-handwriting text-3xl font-bold text-zinc-800 lg:text-4xl">
                  Let&apos;s Connect
                </p>
                <svg
                  viewBox="0 0 180 18"
                  className="mt-1 h-4 w-36 text-zinc-700"
                  fill="none"
                >
                  <path
                    d="M4 12C50 4 122 4 176 11"
                    stroke="currentColor"
                    strokeWidth="2.2"
                    strokeLinecap="round"
                  />
                </svg>
              </div>

              {/* Center Heading */}
              <div className="max-w-xl">
                <div className="inline-flex items-center gap-2 rounded-full border border-slate-200/90 bg-white px-4 py-1.5 text-xs font-bold text-zinc-800 shadow-2xs">
                  <Send aria-hidden="true" className="h-3.5 w-3.5 text-zinc-900" />
                  <span>Get In Touch</span>
                </div>

                <h1
                  id="contact-page-heading"
                  className="mt-4 text-4xl font-black tracking-tight text-black sm:text-5xl lg:text-[54px]"
                >
                  Contact Me
                </h1>

                <p className="mt-3 text-sm leading-relaxed text-zinc-600 sm:text-base">
                  Have a project in mind? Let&apos;s discuss how we can work together across web,
                  MERN Stack, e-commerce, ERP dashboards, and Flutter apps.
                </p>

                <div
                  aria-hidden="true"
                  className="mx-auto mt-4 h-1.5 w-1.5 rounded-full bg-zinc-900"
                />
              </div>

              {/* Right 3D Envelope Graphic (md+) */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute top-1/2 right-4 hidden -translate-y-1/2 rotate-6 select-none md:block lg:right-10"
              >
                <svg
                  viewBox="0 0 160 120"
                  className="h-24 w-32 drop-shadow-[0_18px_28px_rgba(15,23,42,0.12)] lg:h-28 lg:w-36"
                  fill="none"
                >
                  {/* Motion Lines */}
                  <path
                    d="M12 42 L24 46 M10 58 L22 57 M18 72 L27 66"
                    stroke="#18181b"
                    strokeWidth="2.5"
                    strokeLinecap="round"
                  />
                  {/* Envelope Body */}
                  <rect
                    x="34"
                    y="22"
                    width="112"
                    height="76"
                    rx="12"
                    fill="url(#envGrad)"
                    stroke="#e2e8f0"
                    strokeWidth="2"
                  />
                  {/* Envelope Flap V-lines */}
                  <path
                    d="M38 26 L90 66 L142 26"
                    stroke="#cbd5e1"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                  {/* Center Black Paper Plane Emblem */}
                  <path
                    d="M106 38 L78 52 L89 56 L93 67 Z"
                    fill="#09090b"
                    stroke="#09090b"
                    strokeWidth="1.5"
                    strokeLinejoin="round"
                  />
                  <defs>
                    <linearGradient
                      id="envGrad"
                      x1="34"
                      y1="22"
                      x2="146"
                      y2="98"
                      gradientUnits="userSpaceOnUse"
                    >
                      <stop stopColor="#ffffff" />
                      <stop offset="1" stopColor="#e2e8f0" />
                    </linearGradient>
                  </defs>
                </svg>
              </div>
            </div>
          </div>
        </section>

        {/* ============================================================== */}
        {/* MAIN CONTENT AREA OVERLAPPING HERO SLIGHTLY */}
        {/* ============================================================== */}
        <div className="relative z-20 mx-auto -mt-10 max-w-7xl px-4 pb-16 sm:-mt-12 sm:px-6 sm:pb-20 lg:px-8">
          <ContactPageClient />
        </div>
      </main>

      <Footer />

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(structuredData).replace(/</g, '\\u003c'),
        }}
      />
    </div>
  );
}
