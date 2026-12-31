import { cache } from 'react';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import process from 'node:process';
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
  Code2,
  FolderKanban,
  Globe,
  Layers,
  Lightbulb,
  Sparkles,
  UserCheck,
  Wrench,
} from 'lucide-react';
import { SiGithub } from 'react-icons/si';
import Navbar from '../../../src/components/Navbar';
import Footer from '../../../src/components/Footer';
import {
  getProjectSlug,
  isPublishedProject,
  optimizeCloudinaryUrl,
  resolveProjectImage,
} from '../../../src/utils/projectSeo';

const siteUrl = 'https://www.shivavishwakarma.tech';
const apiBaseUrl = (process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5001/api').replace(
  /\/+$/,
  ''
);

export const revalidate = 60;

const getPublishedProjectsList = cache(async () => {
  try {
    const response = await fetch(`${apiBaseUrl}/projects`, {
      next: { revalidate: 60 },
      signal: AbortSignal.timeout(10000),
    });

    if (!response.ok) return [];
    const result = await response.json();
    if (!Array.isArray(result?.data)) return [];
    return result.data.filter(isPublishedProject);
  } catch (error) {
    console.warn('[Project Detail] Could not fetch projects list:', error?.message || error);
    return [];
  }
});

const getProjectBySlug = cache(async (slugParam) => {
  const decodedSlug = decodeURIComponent(String(slugParam || '')).trim().toLowerCase();
  if (!decodedSlug) return null;

  try {
    const response = await fetch(`${apiBaseUrl}/projects/public/${encodeURIComponent(decodedSlug)}`, {
      next: { revalidate: 60 },
      signal: AbortSignal.timeout(8000),
    });

    if (response.ok) {
      const result = await response.json();
      if (result?.data && isPublishedProject(result.data)) {
        return result.data;
      }
    }
  } catch (error) {
    console.warn(`[Project Detail] Direct lookup fallback for ${decodedSlug}:`, error?.message || error);
  }

  const allProjects = await getPublishedProjectsList();
  return (
    allProjects.find(
      (item) =>
        getProjectSlug(item).toLowerCase() === decodedSlug ||
        String(item._id || item.id) === decodedSlug
    ) || null
  );
});

const getProjectTechnologies = (project) => {
  const raw = project?.technologies?.length ? project.technologies : project?.tech || [];
  return (Array.isArray(raw) ? raw : String(raw).split(','))
    .map((item) => String(item).trim())
    .filter(Boolean);
};

const toAbsoluteUrl = (pathOrUrl) => {
  if (!pathOrUrl) return `${siteUrl}/og-image.png`;
  return /^https?:\/\//i.test(pathOrUrl) ? pathOrUrl : new URL(pathOrUrl, siteUrl).toString();
};

const splitParagraphs = (text) =>
  String(text || '')
    .split(/\r?\n\s*\r?\n/)
    .map((p) => p.trim())
    .filter(Boolean);

const cleanFeatureList = (rawFeatures) =>
  (Array.isArray(rawFeatures) ? rawFeatures : [])
    .map((f) => String(f).replace(/^[-•*]\s*/, '').trim())
    .filter((f) => f && f.toLowerCase() !== 'key features');

// eslint-disable-next-line react-refresh/only-export-components
export async function generateMetadata({ params }) {
  const { slug } = await params;
  const project = await getProjectBySlug(slug);

  if (!project) {
    return {
      title: 'Project Not Found | Shiva Vishwakarma',
      robots: { index: false, follow: true },
    };
  }

  const projectTitle = project.title || project.name || 'Portfolio Project';
  const projectSlug = getProjectSlug(project);
  const canonicalUrl = `${siteUrl}/projects/${encodeURIComponent(projectSlug)}`;
  const metaTitle = project.metaTitle || `${projectTitle} | Project Case Study`;
  const rawDesc =
    project.metaDescription ||
    project.description ||
    `${projectTitle} is a ${project.category || 'Full Stack'} project built by Shiva Vishwakarma in Lucknow.`;
  const metaDescription = String(rawDesc).trim().slice(0, 160);
  const imageUrl = toAbsoluteUrl(resolveProjectImage(project));
  const imageAlt = project.imageAlt || `${projectTitle} project preview`;

  return {
    title: metaTitle,
    description: metaDescription,
    alternates: {
      canonical: canonicalUrl,
    },
    openGraph: {
      type: 'article',
      locale: 'en_IN',
      url: canonicalUrl,
      title: metaTitle,
      description: metaDescription,
      siteName: 'Shiva Vishwakarma Portfolio',
      images: [{ url: imageUrl, alt: imageAlt }],
    },
    twitter: {
      card: 'summary_large_image',
      title: metaTitle,
      description: metaDescription,
      creator: '@Shiva_45_12',
      images: [imageUrl],
    },
    robots: { index: true, follow: true },
  };
}

export default async function ProjectSlugPage({ params }) {
  const { slug } = await params;
  const [project, allProjects] = await Promise.all([
    getProjectBySlug(slug),
    getPublishedProjectsList(),
  ]);

  if (!project) {
    notFound();
  }

  const projectTitle = project.title || project.name || 'Portfolio Project';
  const projectSlug = getProjectSlug(project);
  const canonicalUrl = `${siteUrl}/projects/${encodeURIComponent(projectSlug)}`;
  const description = String(project.description || '').trim();
  const overviewText = String(project.overview || '').trim() || description;
  const problemText = String(project.problem || '').trim();
  const solutionText = String(project.solution || '').trim();
  const roleText = String(project.role || '').trim();
  const challengesText = String(project.challenges || '').trim();
  const features = cleanFeatureList(project.features);
  const galleryImages = Array.isArray(project.galleryImages)
    ? project.galleryImages.map((img) => String(img).trim()).filter(Boolean)
    : [];

  const mainImageRaw = resolveProjectImage(project);
  const mainImage = mainImageRaw ? optimizeCloudinaryUrl(mainImageRaw, 1400) : '';
  const hasRealImage = Boolean(mainImage && mainImage !== '/hero-light-bg.jpg');
  const mainImageAlt = project.imageAlt || `${projectTitle} project preview`;
  const liveUrl = String(project.liveUrl || project.url || project.link || '').trim();
  const githubUrl = String(project.githubUrl || '').trim();
  const domainLabel =
    String(project.domain || '').trim() ||
    (liveUrl ? liveUrl.replace(/^https?:\/\//, '').split('/')[0] : '');
  const technologies = getProjectTechnologies(project);

  // Pick up to 3 related published projects (same category prioritized, excluding current)
  const currentId = String(project._id || project.id || projectSlug);
  const relatedProjects = allProjects
    .filter(
      (item) =>
        String(item._id || item.id || getProjectSlug(item)) !== currentId &&
        getProjectSlug(item) !== projectSlug
    )
    .sort((a, b) => {
      const aMatch = (a.category || '').toLowerCase() === (project.category || '').toLowerCase() ? 0 : 1;
      const bMatch = (b.category || '').toLowerCase() === (project.category || '').toLowerCase() ? 0 : 1;
      return aMatch - bMatch;
    })
    .slice(0, 3);

  const structuredData = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'CreativeWork',
        '@id': `${canonicalUrl}#project`,
        name: projectTitle,
        headline: project.metaTitle || projectTitle,
        description: project.metaDescription || overviewText || projectTitle,
        image: toAbsoluteUrl(mainImage),
        url: canonicalUrl,
        creator: {
          '@id': `${siteUrl}/#person`,
        },
        inLanguage: 'en-IN',
        ...(project.createdAt ? { dateCreated: project.createdAt } : {}),
        ...(project.updatedAt ? { dateModified: project.updatedAt } : {}),
        ...(project.category ? { genre: project.category } : {}),
        ...(technologies.length ? { keywords: technologies } : {}),
      },
      {
        '@type': 'BreadcrumbList',
        '@id': `${canonicalUrl}#breadcrumb`,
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
            item: `${siteUrl}/projects`,
          },
          {
            '@type': 'ListItem',
            position: 3,
            name: projectTitle,
            item: canonicalUrl,
          },
        ],
      },
    ],
  };

  return (
    <div className="min-h-screen bg-[#fcfcfd] text-zinc-900 selection:bg-black selection:text-white">
      <Navbar />

      <main className="relative overflow-hidden pt-24 pb-16 sm:pt-28 sm:pb-24">
        {/* Ambient Light Accents */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-24 -left-24 h-80 w-80 rounded-full bg-gradient-to-br from-slate-200/45 via-slate-100/20 to-transparent blur-2xl"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute top-24 -right-24 h-96 w-96 rounded-full bg-gradient-to-bl from-slate-200/35 via-slate-100/20 to-transparent blur-2xl"
        />

        <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          {/* Breadcrumb */}
          <nav aria-label="Breadcrumb" className="mb-8 text-xs text-slate-600 sm:text-sm">
            <ol className="flex flex-wrap items-center gap-2">
              <li>
                <Link href="/" className="font-medium transition-colors hover:text-black">
                  Home
                </Link>
              </li>
              <li aria-hidden="true">/</li>
              <li>
                <Link href="/projects" className="font-medium transition-colors hover:text-black">
                  Projects
                </Link>
              </li>
              <li aria-hidden="true">/</li>
              <li aria-current="page" className="max-w-[18rem] truncate font-semibold text-zinc-900">
                {projectTitle}
              </li>
            </ol>
          </nav>

          {/* 1. PROJECT HEADER & PRIMARY ACTIONS */}
          <header className="max-w-4xl">
            <div className="flex flex-wrap items-center gap-2.5">
              {project.category && (
                <span className="inline-flex items-center gap-1.5 rounded-full border border-slate-200/90 bg-white px-3.5 py-1.5 text-xs font-bold text-zinc-800 shadow-2xs">
                  <FolderKanban aria-hidden="true" className="h-3.5 w-3.5 text-zinc-900" />
                  <span>{project.category}</span>
                </span>
              )}
              {domainLabel && (
                <span className="inline-flex items-center gap-1.5 rounded-full border border-slate-200/90 bg-slate-50 px-3.5 py-1.5 text-xs font-semibold text-slate-700">
                  <Globe aria-hidden="true" className="h-3.5 w-3.5 text-zinc-700" />
                  <span>{domainLabel}</span>
                </span>
              )}
            </div>

            <h1 className="mt-4 text-3xl font-black leading-[1.1] tracking-tight text-black sm:text-4xl lg:text-5xl">
              {projectTitle}
            </h1>

            {description && (
              <p className="mt-4 whitespace-pre-line text-base leading-relaxed text-zinc-600 sm:text-lg">
                {description}
              </p>
            )}

            <div className="mt-6 flex flex-wrap items-center gap-3">
              {liveUrl && (
                <a
                  href={liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full bg-black px-6 py-3 text-xs font-bold text-white shadow-[0_6px_20px_rgba(0,0,0,0.18)] transition-all hover:-translate-y-0.5 hover:bg-zinc-800 sm:text-sm"
                >
                  <span>
                    {liveUrl.includes('play.google.com') ? 'View on Play Store' : 'Live Demo'}
                  </span>
                  <ArrowUpRight aria-hidden="true" className="h-4 w-4" />
                </a>
              )}

              {githubUrl && (
                <a
                  href={githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white px-5 py-3 text-xs font-bold text-zinc-900 shadow-2xs transition-all hover:-translate-y-0.5 hover:border-black sm:text-sm"
                >
                  <SiGithub aria-hidden="true" className="h-4 w-4" />
                  <span>GitHub Repository</span>
                </a>
              )}

              <Link
                href="/projects"
                className="inline-flex items-center gap-2 rounded-full border border-slate-200 bg-slate-50 px-5 py-3 text-xs font-bold text-zinc-800 transition-colors hover:border-black hover:bg-white sm:text-sm"
              >
                <ArrowLeft aria-hidden="true" className="h-4 w-4" />
                <span>Back to Projects</span>
              </Link>
            </div>
          </header>

          {/* 2. MAIN PROJECT SCREENSHOT / PREVIEW */}
          {hasRealImage && (
            <figure className="mt-9 overflow-hidden rounded-[28px] border border-slate-200/90 bg-white p-2 shadow-[0_18px_50px_rgba(15,23,42,0.08)] sm:p-3">
              <div className="overflow-hidden rounded-[20px] bg-slate-100">
                <img
                  src={mainImage}
                  alt={mainImageAlt}
                  width={1400}
                  height={788}
                  fetchPriority="high"
                  decoding="async"
                  className="h-auto max-h-[72vh] w-full object-contain"
                />
              </div>
              <figcaption className="px-3 pt-3 pb-1 text-center text-xs font-medium text-slate-600">
                {mainImageAlt}
              </figcaption>
            </figure>
          )}

          {/* 3. DETAIL GRID: CASE STUDY CONTENT + TECH SIDEBAR */}
          <div className="mt-10 grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-10">
            {/* LEFT CONTENT COLUMN */}
            <div className="space-y-8 lg:col-span-8">
              {/* Project Overview */}
              <section
                aria-labelledby="overview-heading"
                className="rounded-3xl border border-slate-200/90 bg-white p-6 shadow-[0_6px_24px_rgba(15,23,42,0.04)] sm:p-8"
              >
                <div className="flex items-center gap-2.5">
                  <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-black text-white">
                    <Layers aria-hidden="true" className="h-4 w-4" />
                  </span>
                  <h2 id="overview-heading" className="text-xl font-black text-black sm:text-2xl">
                    Project Overview
                  </h2>
                </div>
                <div className="mt-4 space-y-3 text-sm leading-relaxed text-zinc-700 sm:text-[15.5px] sm:leading-7">
                  {splitParagraphs(overviewText).map((para, idx) => (
                    <p key={idx} className="whitespace-pre-line">
                      {para}
                    </p>
                  ))}
                </div>
              </section>

              {/* Problem & Solution (shown when documented in project data) */}
              {(problemText || solutionText) && (
                <section
                  aria-labelledby="problem-solution-heading"
                  className="rounded-3xl border border-slate-200/90 bg-white p-6 shadow-[0_6px_24px_rgba(15,23,42,0.04)] sm:p-8"
                >
                  <div className="flex items-center gap-2.5">
                    <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-black text-white">
                      <Lightbulb aria-hidden="true" className="h-4 w-4" />
                    </span>
                    <h2
                      id="problem-solution-heading"
                      className="text-xl font-black text-black sm:text-2xl"
                    >
                      Problem &amp; Solution
                    </h2>
                  </div>

                  <div className="mt-5 grid grid-cols-1 gap-5 sm:grid-cols-2">
                    {problemText && (
                      <div className="rounded-2xl border border-slate-200/80 bg-slate-50/70 p-5">
                        <h3 className="text-xs font-extrabold uppercase tracking-wider text-zinc-800">
                          Problem
                        </h3>
                        <div className="mt-2 space-y-2.5 text-sm leading-relaxed text-zinc-700">
                          {splitParagraphs(problemText).map((para, idx) => (
                            <p key={idx} className="whitespace-pre-line">
                              {para}
                            </p>
                          ))}
                        </div>
                      </div>
                    )}
                    {solutionText && (
                      <div className="rounded-2xl border border-slate-200/80 bg-slate-50/70 p-5">
                        <h3 className="text-xs font-extrabold uppercase tracking-wider text-zinc-800">
                          Solution Implemented
                        </h3>
                        <div className="mt-2 space-y-2.5 text-sm leading-relaxed text-zinc-700">
                          {splitParagraphs(solutionText).map((para, idx) => (
                            <p key={idx} className="whitespace-pre-line">
                              {para}
                            </p>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>
                </section>
              )}

              {/* Key Features (shown when documented in project data) */}
              {features.length > 0 && (
                <section
                  aria-labelledby="features-heading"
                  className="rounded-3xl border border-slate-200/90 bg-white p-6 shadow-[0_6px_24px_rgba(15,23,42,0.04)] sm:p-8"
                >
                  <div className="flex items-center gap-2.5">
                    <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-black text-white">
                      <CheckCircle2 aria-hidden="true" className="h-4 w-4" />
                    </span>
                    <h2 id="features-heading" className="text-xl font-black text-black sm:text-2xl">
                      Key Features
                    </h2>
                  </div>

                  <ul className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-2">
                    {features.map((feat, idx) => (
                      <li
                        key={`${feat}-${idx}`}
                        className="flex items-start gap-2.5 rounded-2xl border border-slate-200/75 bg-slate-50/60 p-4 text-sm font-medium text-zinc-800"
                      >
                        <CheckCircle2
                          aria-hidden="true"
                          className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600"
                        />
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>
                </section>
              )}

              {/* My Role & Contribution (shown when documented in project data) */}
              {roleText && (
                <section
                  aria-labelledby="role-heading"
                  className="rounded-3xl border border-slate-200/90 bg-white p-6 shadow-[0_6px_24px_rgba(15,23,42,0.04)] sm:p-8"
                >
                  <div className="flex items-center gap-2.5">
                    <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-black text-white">
                      <UserCheck aria-hidden="true" className="h-4 w-4" />
                    </span>
                    <h2 id="role-heading" className="text-xl font-black text-black sm:text-2xl">
                      My Role &amp; Contribution
                    </h2>
                  </div>
                  <div className="mt-4 space-y-3 text-sm leading-relaxed text-zinc-700 sm:text-[15.5px] sm:leading-7">
                    {splitParagraphs(roleText).map((para, idx) => (
                      <p key={idx} className="whitespace-pre-line">
                        {para}
                      </p>
                    ))}
                  </div>
                </section>
              )}

              {/* Development Challenges & Solutions (shown when documented) */}
              {challengesText && (
                <section
                  aria-labelledby="challenges-heading"
                  className="rounded-3xl border border-slate-200/90 bg-white p-6 shadow-[0_6px_24px_rgba(15,23,42,0.04)] sm:p-8"
                >
                  <div className="flex items-center gap-2.5">
                    <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-black text-white">
                      <Wrench aria-hidden="true" className="h-4 w-4" />
                    </span>
                    <h2 id="challenges-heading" className="text-xl font-black text-black sm:text-2xl">
                      Development Challenges &amp; Solutions
                    </h2>
                  </div>
                  <div className="mt-4 space-y-3 text-sm leading-relaxed text-zinc-700 sm:text-[15.5px] sm:leading-7">
                    {splitParagraphs(challengesText).map((para, idx) => (
                      <p key={idx} className="whitespace-pre-line">
                        {para}
                      </p>
                    ))}
                  </div>
                </section>
              )}

              {/* Additional Screenshots / UI Previews (shown when documented) */}
              {galleryImages.length > 0 && (
                <section
                  aria-labelledby="gallery-heading"
                  className="rounded-3xl border border-slate-200/90 bg-white p-6 shadow-[0_6px_24px_rgba(15,23,42,0.04)] sm:p-8"
                >
                  <h2 id="gallery-heading" className="text-xl font-black text-black sm:text-2xl">
                    Additional UI Previews
                  </h2>
                  <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2">
                    {galleryImages.map((imgUrl, idx) => (
                      <figure
                        key={`${imgUrl}-${idx}`}
                        className="overflow-hidden rounded-2xl border border-slate-200 bg-slate-50"
                      >
                        <img
                          src={optimizeCloudinaryUrl(imgUrl, 900)}
                          alt={`${projectTitle} additional interface preview ${idx + 1}`}
                          loading="lazy"
                          decoding="async"
                          className="h-56 w-full object-cover object-top"
                        />
                      </figure>
                    ))}
                  </div>
                </section>
              )}
            </div>

            {/* RIGHT SIDEBAR */}
            <aside className="space-y-6 lg:col-span-4">
              {/* Technologies Used */}
              {technologies.length > 0 && (
                <section
                  aria-labelledby="tech-heading"
                  className="rounded-3xl border border-slate-200/90 bg-white p-6 shadow-[0_6px_24px_rgba(15,23,42,0.04)]"
                >
                  <div className="flex items-center gap-2">
                    <Code2 aria-hidden="true" className="h-4 w-4 text-zinc-900" />
                    <h2 id="tech-heading" className="text-base font-extrabold text-black">
                      Technologies Used
                    </h2>
                  </div>

                  <ul aria-label="Technologies used" className="mt-4 flex flex-wrap gap-2">
                    {technologies.map((tech, idx) => (
                      <li
                        key={`${tech}-${idx}`}
                        className="rounded-full border border-slate-200 bg-slate-50 px-3.5 py-1.5 text-xs font-semibold text-zinc-800"
                      >
                        {tech}
                      </li>
                    ))}
                  </ul>
                </section>
              )}

              {/* Project Information Card */}
              <section
                aria-labelledby="specs-heading"
                className="rounded-3xl border border-slate-200/90 bg-white p-6 shadow-[0_6px_24px_rgba(15,23,42,0.04)]"
              >
                <h2 id="specs-heading" className="text-base font-extrabold text-black">
                  Project Details
                </h2>

                <dl className="mt-4 divide-y divide-slate-100 text-xs sm:text-sm">
                  <div className="flex items-center justify-between gap-3 py-2.5">
                    <dt className="font-medium text-slate-600">Category</dt>
                    <dd className="font-bold text-zinc-900">{project.category || 'Full Stack'}</dd>
                  </div>
                  <div className="flex items-center justify-between gap-3 py-2.5">
                    <dt className="font-medium text-slate-600">Developer</dt>
                    <dd className="font-bold text-zinc-900">
                      <Link href="/about" className="hover:underline">
                        Shiva Vishwakarma
                      </Link>
                    </dd>
                  </div>
                  {domainLabel && (
                    <div className="flex items-center justify-between gap-3 py-2.5">
                      <dt className="font-medium text-slate-600">Domain</dt>
                      <dd className="truncate font-bold text-zinc-900">{domainLabel}</dd>
                    </div>
                  )}
                  <div className="flex items-center justify-between gap-3 py-2.5">
                    <dt className="font-medium text-slate-600">Status</dt>
                    <dd className="font-bold text-emerald-700">{project.status || 'Published'}</dd>
                  </div>
                </dl>

                {(liveUrl || githubUrl) && (
                  <div className="mt-4 flex flex-col gap-2.5 border-t border-slate-100 pt-4">
                    {liveUrl && (
                      <a
                        href={liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex w-full items-center justify-center gap-2 rounded-full bg-black px-4 py-2.5 text-xs font-bold text-white transition-colors hover:bg-zinc-800"
                      >
                        <span>
                          {liveUrl.includes('play.google.com')
                            ? 'Open on Play Store'
                            : 'Visit Live Demo'}
                        </span>
                        <ArrowUpRight aria-hidden="true" className="h-3.5 w-3.5" />
                      </a>
                    )}
                    {githubUrl && (
                      <a
                        href={githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex w-full items-center justify-center gap-2 rounded-full border border-slate-200 bg-slate-50 px-4 py-2.5 text-xs font-bold text-zinc-900 transition-colors hover:border-black hover:bg-white"
                      >
                        <SiGithub aria-hidden="true" className="h-3.5 w-3.5" />
                        <span>View GitHub Code</span>
                      </a>
                    )}
                  </div>
                )}
              </section>

              {/* Contact CTA Card */}
              <div className="rounded-3xl bg-gradient-to-br from-zinc-950 via-zinc-900 to-slate-900 p-6 text-white shadow-[0_14px_34px_rgba(15,23,42,0.18)]">
                <div className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/10 px-3 py-1 text-[11px] font-semibold text-zinc-100">
                  <Sparkles aria-hidden="true" className="h-3 w-3" />
                  <span>Available for Work</span>
                </div>
                <h2 className="mt-3 text-lg font-black tracking-tight text-white">
                  Need a Similar Solution?
                </h2>
                <p className="mt-1.5 text-xs leading-relaxed text-zinc-300">
                  Looking to build a custom web platform, e-commerce store, ERP dashboard, or
                  Flutter mobile app with React, Next.js, and Node.js?
                </p>
                <div className="mt-4 flex flex-col gap-2.5">
                  <Link
                    href="/contact"
                    className="flex w-full items-center justify-center gap-2 rounded-full bg-white px-4 py-2.5 text-xs font-extrabold text-black transition-colors hover:bg-zinc-100"
                  >
                    <span>Discuss Your Project</span>
                    <ArrowRight aria-hidden="true" className="h-3.5 w-3.5" />
                  </Link>
                </div>
              </div>
            </aside>
          </div>

          {/* 4. RELATED PROJECTS */}
          {relatedProjects.length > 0 && (
            <section aria-labelledby="related-projects-heading" className="mt-14 border-t border-slate-200/80 pt-12">
              <div className="flex flex-wrap items-end justify-between gap-4">
                <div>
                  <h2
                    id="related-projects-heading"
                    className="text-2xl font-black tracking-tight text-black sm:text-3xl"
                  >
                    Related Projects
                  </h2>
                  <p className="mt-1 text-sm text-zinc-600">
                    Explore other live web applications and software builds in my portfolio.
                  </p>
                </div>
                <Link
                  href="/projects"
                  className="inline-flex items-center gap-1.5 text-sm font-bold text-zinc-900 hover:underline"
                >
                  <span>View all projects</span>
                  <ArrowRight aria-hidden="true" className="h-4 w-4" />
                </Link>
              </div>

              <ul className="mt-7 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
                {relatedProjects.map((rel) => {
                  const relTitle = rel.title || rel.name || 'Portfolio Project';
                  const relSlug = getProjectSlug(rel);
                  const relImage = resolveProjectImage(rel);
                  const relTech = getProjectTechnologies(rel).slice(0, 3);

                  return (
                    <li key={rel._id || relSlug} className="min-w-0">
                      <article className="group relative flex h-full flex-col overflow-hidden rounded-[22px] border border-slate-200/90 bg-white shadow-[0_6px_22px_rgba(15,23,42,0.045)] transition-all duration-300 hover:-translate-y-1 hover:border-slate-300 hover:shadow-[0_14px_32px_rgba(15,23,42,0.09)]">
                        <div className="relative aspect-[16/9] w-full overflow-hidden bg-slate-100">
                          <img
                            src={relImage}
                            alt={rel.imageAlt || `${relTitle} project preview`}
                            width={640}
                            height={360}
                            loading="lazy"
                            decoding="async"
                            className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                          />
                          {rel.category && (
                            <span className="absolute top-3 left-3 rounded-full border border-white/50 bg-white/95 px-2.5 py-1 text-[11px] font-bold text-zinc-900 shadow-2xs">
                              {rel.category}
                            </span>
                          )}
                        </div>
                        <div className="flex flex-1 flex-col p-5">
                          <h3 className="text-base font-extrabold text-zinc-900 group-hover:text-black">
                            <Link
                              href={`/projects/${encodeURIComponent(relSlug)}`}
                              className="after:absolute after:inset-0"
                            >
                              {relTitle}
                            </Link>
                          </h3>
                          {rel.description && (
                            <p className="mt-1.5 line-clamp-2 text-xs leading-relaxed text-zinc-600">
                              {rel.description}
                            </p>
                          )}
                          {relTech.length > 0 && (
                            <div className="mt-3 flex flex-wrap gap-1.5">
                              {relTech.map((t, idx) => (
                                <span
                                  key={`${t}-${idx}`}
                                  className="rounded-full border border-slate-200 bg-slate-50 px-2.5 py-0.5 text-[11px] font-semibold text-slate-700"
                                >
                                  {t}
                                </span>
                              ))}
                            </div>
                          )}
                        </div>
                      </article>
                    </li>
                  );
                })}
              </ul>
            </section>
          )}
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
