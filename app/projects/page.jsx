import Link from 'next/link';
import { ArrowRight, FolderKanban } from 'lucide-react';
import { SiGithub } from 'react-icons/si';
import Navbar from '../../src/components/Navbar';
import Footer from '../../src/components/Footer';
import ProjectsArchive from '../../src/components/ProjectsArchive';
import { fetchInitialList } from '../../src/utils/portfolioApi';
import { getProjectSlug, isPublishedProject } from '../../src/utils/projectSeo';

const siteUrl = 'https://www.shivavishwakarma.tech';
const pageUrl = `${siteUrl}/projects`;
const pageTitle = 'Projects | Shiva Vishwakarma – MERN Stack, Next.js & Flutter Portfolio';
const pageDescription =
  'Explore live e-commerce websites, ERP and CRM software, admin dashboards, REST API platforms, and Flutter mobile applications built by Shiva Vishwakarma in Lucknow.';

export const revalidate = 300;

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
        alt: 'Projects built by Shiva Vishwakarma - Software & MERN Stack Developer',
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

export default async function ProjectsPage() {
  const fetchedProjects = await fetchInitialList('projects');
  const initialProjects = fetchedProjects?.filter(isPublishedProject);

  const itemListElements = (initialProjects || [])
    .filter((p) => p._id || p.id)
    .map((project, index) => {
      const id = project._id || project.id;
      const slug = getProjectSlug(project);
      return {
        '@type': 'ListItem',
        position: index + 1,
        name: project.title || project.name || 'Portfolio project',
        url: `${siteUrl}/projects/${slug}/${encodeURIComponent(id)}`,
      };
    });

  const structuredData = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'CollectionPage',
        '@id': `${pageUrl}#collection`,
        url: pageUrl,
        name: pageTitle,
        description: pageDescription,
        inLanguage: 'en-IN',
        isPartOf: {
          '@id': `${siteUrl}/#website`,
        },
        author: {
          '@id': `${siteUrl}/#person`,
        },
      },
      ...(itemListElements.length > 0
        ? [
            {
              '@type': 'ItemList',
              '@id': `${pageUrl}#itemlist`,
              numberOfItems: itemListElements.length,
              itemListElement: itemListElements,
            },
          ]
        : []),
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
            name: 'Projects',
            item: pageUrl,
          },
        ],
      },
    ],
  };

  return (
    <div className="min-h-screen bg-[#fcfcfd] text-zinc-900 selection:bg-black selection:text-white">
      <Navbar />

      <main className="relative overflow-hidden pt-24 pb-16 sm:pt-28 sm:pb-24">
        {/* Subtle Ambient Light Glows */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-20 -left-24 h-80 w-80 rounded-full bg-gradient-to-br from-slate-200/45 via-slate-100/25 to-transparent blur-2xl"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute top-20 -right-24 h-96 w-96 rounded-full bg-gradient-to-bl from-slate-200/40 via-slate-100/20 to-transparent blur-2xl"
        />

        <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          {/* Breadcrumb */}
          <nav aria-label="Breadcrumb" className="mb-8 text-xs text-slate-500 sm:text-sm">
            <ol className="flex flex-wrap items-center gap-2">
              <li>
                <Link href="/" className="font-medium hover:text-black transition-colors">
                  Home
                </Link>
              </li>
              <li aria-hidden="true">/</li>
              <li aria-current="page" className="font-semibold text-zinc-900">
                Projects
              </li>
            </ol>
          </nav>

          {/* Header */}
          <header className="mb-10 flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <div className="max-w-3xl">
              <div className="inline-flex items-center gap-2 rounded-full border border-slate-200/90 bg-white px-4 py-1.5 text-xs font-semibold text-zinc-800 shadow-2xs">
                <FolderKanban aria-hidden="true" className="h-3.5 w-3.5 text-zinc-900" />
                <span>Portfolio Showcase · Live &amp; Production</span>
              </div>

              <h1 className="mt-4 text-3xl font-black leading-[1.12] tracking-tight text-black sm:text-4xl lg:text-[46px]">
                Projects &amp; Web Applications
                <span className="mt-2 block text-lg font-extrabold text-zinc-800 sm:text-xl lg:text-2xl">
                  – MERN Stack, Next.js, ERP/CRM &amp; Flutter Apps
                </span>
              </h1>

              <p className="mt-3.5 text-sm leading-relaxed text-zinc-600 sm:text-base">
                Browse real-world e-commerce websites, healthcare portals, college ERP systems, admin dashboards, and Android applications built with React.js, Next.js, Node.js, Express.js, MongoDB, and Flutter.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3 shrink-0">
              <a
                href="https://github.com/Shiva45-12"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white px-5 py-3 text-xs font-bold text-zinc-900 shadow-2xs transition-all hover:-translate-y-0.5 hover:border-black sm:text-sm"
              >
                <SiGithub aria-hidden="true" className="h-4 w-4" />
                <span>GitHub Profile</span>
              </a>
              <Link
                href="/contact"
                className="group inline-flex items-center gap-2 rounded-full bg-black px-5 py-3 text-xs font-bold text-white shadow-md transition-all hover:-translate-y-0.5 hover:bg-zinc-800 sm:text-sm"
              >
                <span>Start a Project</span>
                <ArrowRight
                  aria-hidden="true"
                  className="h-4 w-4 transition-transform group-hover:translate-x-1"
                />
              </Link>
            </div>
          </header>

          {/* Filterable & Searchable Dynamic Projects Grid */}
          <ProjectsArchive initialProjects={initialProjects} />

          {/* Bottom Navigation CTA */}
          <section
            aria-labelledby="projects-cta-heading"
            className="mt-14 rounded-[32px] border border-slate-200/90 bg-white p-7 shadow-[0_10px_34px_rgba(15,23,42,0.05)] sm:p-10"
          >
            <div className="flex flex-col items-start justify-between gap-6 lg:flex-row lg:items-center">
              <div className="max-w-2xl">
                <h2
                  id="projects-cta-heading"
                  className="text-2xl font-black tracking-tight text-black sm:text-3xl"
                >
                  Want to build a custom website, ERP, or mobile app?
                </h2>
                <p className="mt-2 text-sm leading-relaxed text-zinc-600 sm:text-base">
                  Learn more about my engineering background or reach out directly to discuss your next web or software project.
                </p>
              </div>
              <div className="flex flex-wrap items-center gap-3 shrink-0">
                <Link
                  href="/about"
                  className="inline-flex items-center gap-2 rounded-full border border-slate-200 bg-slate-50 px-5 py-3 text-xs font-bold text-zinc-900 transition-colors hover:border-black hover:bg-white sm:text-sm"
                >
                  <span>About Shiva</span>
                </Link>
                <Link
                  href="/contact"
                  className="inline-flex items-center gap-2 rounded-full bg-black px-6 py-3 text-xs font-bold text-white shadow-md transition-all hover:-translate-y-0.5 hover:bg-zinc-800 sm:text-sm"
                >
                  <span>Contact Me</span>
                  <ArrowRight aria-hidden="true" className="h-4 w-4" />
                </Link>
              </div>
            </div>
          </section>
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
