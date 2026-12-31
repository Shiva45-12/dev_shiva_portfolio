import { cache } from 'react';
import { notFound, redirect } from 'next/navigation';
import process from 'node:process';
import {
  getProjectSlug,
  isPublishedProject,
  resolveProjectImage,
} from '../../../../src/utils/projectSeo';

const siteUrl = 'https://www.shivavishwakarma.tech';
const apiBaseUrl = (process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5001/api').replace(/\/+$/, '');

export const revalidate = 300;

const getProject = cache(async (id) => {
  const response = await fetch(`${apiBaseUrl}/projects/public/${encodeURIComponent(id)}`, {
    next: { revalidate: 300 },
    signal: AbortSignal.timeout(7000),
  });

  if (response.status === 404) {
    const listResponse = await fetch(`${apiBaseUrl}/projects`, {
      next: { revalidate: 300 },
      signal: AbortSignal.timeout(7000),
    });

    if (!listResponse.ok) {
      throw new Error(`Projects endpoint returned HTTP ${listResponse.status}`);
    }

    const listResult = await listResponse.json();
    const project = Array.isArray(listResult?.data)
      ? listResult.data.find(
          (item) => String(item._id || item.id) === String(id) && isPublishedProject(item)
        )
      : null;
    return project || null;
  }
  if (!response.ok) {
    throw new Error(`Project endpoint returned HTTP ${response.status}`);
  }

  const result = await response.json();
  return result?.data || null;
});

const getProjectDescription = (project) => {
  const description = project.metaDescription || project.description || '';
  return String(description).trim().slice(0, 160);
};

const getProjectImageUrl = (project) => {
  const image = resolveProjectImage(project);
  return /^https?:\/\//i.test(image) ? image : new URL(image, siteUrl).toString();
};

const getProjectTechnologies = (project) => {
  const rawTechnologies = project.technologies || project.tech || [];
  return (Array.isArray(rawTechnologies) ? rawTechnologies : String(rawTechnologies).split(','))
    .map((technology) => String(technology).trim())
    .filter(Boolean);
};

// Next.js requires metadata generation to be exported from the route module.
// eslint-disable-next-line react-refresh/only-export-components
export async function generateMetadata({ params }) {
  const { id } = await params;
  const project = await getProject(id);

  if (!project) {
    return {
      title: 'Project not found',
      robots: { index: false, follow: true },
    };
  }

  const projectTitle = project.title || project.name || 'Portfolio project';
  const projectSlug = getProjectSlug(project);
  const canonicalUrl = `${siteUrl}/projects/${projectSlug}/${encodeURIComponent(id)}`;
  const description =
    getProjectDescription(project) ||
    `${projectTitle} is a ${project.category || 'software'} project by Shiva Vishwakarma.`;
  const imageUrl = getProjectImageUrl(project);
  const imageAlt = project.imageAlt || `${projectTitle} project preview`;

  return {
    title: project.metaTitle || projectTitle,
    description,
    alternates: { canonical: canonicalUrl },
    openGraph: {
      type: 'article',
      url: canonicalUrl,
      title: project.metaTitle || projectTitle,
      description,
      images: [{ url: imageUrl, alt: imageAlt }],
    },
    twitter: {
      card: 'summary_large_image',
      title: project.metaTitle || projectTitle,
      description,
      images: [imageUrl],
    },
    robots: { index: true, follow: true },
  };
}

export default async function ProjectDetailPage({ params }) {
  const { slug, id } = await params;
  const project = await getProject(id);
  if (!project) notFound();

  const projectSlug = getProjectSlug(project);
  if (slug !== projectSlug) {
    redirect(`/projects/${projectSlug}/${encodeURIComponent(id)}`);
  }

  const projectTitle = project.title || project.name || 'Portfolio project';
  const description =
    String(project.description || project.metaDescription || '').trim() ||
    `${projectTitle} is a ${project.category || 'software'} project by Shiva Vishwakarma.`;
  const projectImage = resolveProjectImage(project);
  const projectImageAlt = project.imageAlt || `${projectTitle} project preview`;
  const projectUrl = project.liveUrl || project.url || project.link || '';
  const githubUrl = project.githubUrl || '';
  const technologies = getProjectTechnologies(project);
  const canonicalUrl = `${siteUrl}/projects/${projectSlug}/${encodeURIComponent(id)}`;
  const absoluteImageUrl = getProjectImageUrl(project);

  const structuredData = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'CreativeWork',
        '@id': `${canonicalUrl}#project`,
        name: projectTitle,
        headline: project.metaTitle || projectTitle,
        description,
        image: absoluteImageUrl,
        url: canonicalUrl,
        creator: {
          '@type': 'Person',
          name: 'Shiva Vishwakarma',
          url: `${siteUrl}/`,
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

  const structuredDataJson = JSON.stringify(structuredData).replace(/</g, '\\u003c');

  return (
    <main className="min-h-screen bg-white px-4 py-8 text-zinc-900 sm:px-6 sm:py-12">
      <article className="mx-auto max-w-5xl">
        <nav aria-label="Breadcrumb" className="mb-8 text-sm text-slate-500">
          <ol className="flex flex-wrap items-center gap-2">
            <li>
              <a href="/" className="font-medium hover:text-zinc-900">
                Home
              </a>
            </li>
            <li aria-hidden="true">/</li>
            <li>
              <a href="/projects" className="font-medium hover:text-zinc-900">
                Projects
              </a>
            </li>
            <li aria-hidden="true">/</li>
            <li aria-current="page" className="max-w-[16rem] truncate text-zinc-800">
              {projectTitle}
            </li>
          </ol>
        </nav>

        <header className="max-w-3xl">
          {project.category && (
            <p className="mb-3 inline-flex rounded-full border border-slate-200 bg-slate-50 px-3 py-1 text-xs font-bold text-slate-600">
              {project.category}
            </p>
          )}
          <h1 className="text-4xl font-black leading-tight tracking-tight text-black sm:text-5xl">
            {projectTitle}
          </h1>
          <p className="mt-5 text-base leading-relaxed text-zinc-600 sm:text-lg">{description}</p>

          {technologies.length > 0 && (
            <ul aria-label="Technologies used" className="mt-6 flex flex-wrap gap-2">
              {technologies.map((technology, index) => (
                <li
                  key={`${technology}-${index}`}
                  className="rounded-full border border-slate-200 bg-slate-50 px-3 py-1.5 text-xs font-semibold text-slate-700"
                >
                  {technology}
                </li>
              ))}
            </ul>
          )}
        </header>

        <figure className="mt-10 overflow-hidden rounded-3xl border border-slate-200 bg-slate-100 shadow-[0_16px_48px_rgba(15,23,42,0.1)]">
          <img
            src={projectImage}
            alt={projectImageAlt}
            className="h-auto max-h-[70vh] w-full object-contain"
            fetchPriority="high"
          />
        </figure>

        <nav aria-label="Project links" className="mt-8 flex flex-wrap gap-3">
          {projectUrl && (
            <a
              href={projectUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-full bg-black px-5 py-3 text-sm font-bold text-white transition-colors hover:bg-zinc-800"
            >
              Visit live project
            </a>
          )}
          {githubUrl && (
            <a
              href={githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-full border border-slate-300 px-5 py-3 text-sm font-bold text-zinc-800 transition-colors hover:border-zinc-900 hover:text-black"
            >
              View source code
            </a>
          )}
          <a
            href="/projects"
            className="rounded-full border border-slate-300 px-5 py-3 text-sm font-bold text-zinc-800 transition-colors hover:border-zinc-900 hover:text-black"
          >
            Back to all projects
          </a>
          <a
            href="/contact"
            className="rounded-full border border-slate-300 px-5 py-3 text-sm font-bold text-zinc-800 transition-colors hover:border-zinc-900 hover:text-black"
          >
            Discuss a similar project
          </a>
        </nav>
      </article>

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: structuredDataJson }}
      />
    </main>
  );
}
