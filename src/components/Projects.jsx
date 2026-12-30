'use client';
/* global process */

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { ArrowRight, ArrowUpRight, FolderKanban } from 'lucide-react';
import Reveal from './Reveal';
import { getProjectSlug, isPublishedProject } from '../utils/projectSeo';

export default function Projects({ initialProjects }) {
  const hasInitialProjects = Array.isArray(initialProjects);
  const [projectsList, setProjectsList] = useState(initialProjects || []);
  const [isLoading, setIsLoading] = useState(!hasInitialProjects);

  // Fetch live projects dynamically from backend API
  useEffect(() => {
    if (hasInitialProjects) return;

    const fetchProjects = async () => {
      setIsLoading(true);
      const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5001/api';
      try {
        let res;
        try {
          res = await fetch(`${API_URL}/projects`);
        } catch {
          // Port 5000 fallback if port 5001 fails
          res = await fetch('http://localhost:5000/api/projects');
        }

        if (res.ok) {
          const data = await res.json();
          if (data?.data && Array.isArray(data.data)) {
            setProjectsList(data.data.filter(isPublishedProject));
          } else {
            setProjectsList([]);
          }
        } else {
          setProjectsList([]);
        }
      } catch (err) {
        console.warn('[Projects API] Offline or unavailable:', err);
        setProjectsList([]);
      } finally {
        setIsLoading(false);
      }
    };

    fetchProjects();
  }, [hasInitialProjects]);

  // Helper to resolve image URL cleanly
  const resolveProjectImage = (proj) => {
    // 1. Cloudinary Image URL
    if (proj.cloudinaryImage && (proj.cloudinaryImage.startsWith('http://') || proj.cloudinaryImage.startsWith('https://'))) {
      return proj.cloudinaryImage;
    }

    // 2. Direct Web URL (http/https) in image or localImage
    const raw = proj.image?.src || proj.image || proj.localImage || '';
    if (typeof raw === 'string' && (raw.startsWith('http://') || raw.startsWith('https://'))) {
      return raw;
    }

    const backendBase = process.env.NEXT_PUBLIC_API_URL?.replace('/api', '') || 'http://localhost:5001';

    // 3. Local backend upload path (/uploads/...)
    const localImg = proj.localImage || (typeof raw === 'string' && raw.startsWith('/uploads') ? raw : '');
    if (localImg && localImg.startsWith('/uploads')) {
      return `${backendBase}${localImg}`;
    }

    // 4. Relative paths (/projects/..., /assets/...)
    if (typeof raw === 'string' && raw.length > 0) {
      if (raw.startsWith('/projects/')) {
        return raw;
      }
      if (raw.startsWith('/assets/')) {
        return raw;
      }
      return `/assets/${raw.replace(/^\//, '')}`;
    }

    return '/hero-light-bg.jpg';
  };

  return (
    <section
      id="projects"
      aria-labelledby="projects-heading"
      className="relative bg-white text-zinc-900 py-16 sm:py-20 lg:py-24 border-t border-slate-200/80 overflow-hidden"
    >
      {/* Subtle Ambient Radial Glows */}
      <div className="absolute top-1/4 left-10 w-[450px] h-[450px] bg-slate-100/70 rounded-full blur-[110px] pointer-events-none -z-10"></div>
      <div className="absolute bottom-10 right-10 w-[380px] h-[380px] bg-slate-100/50 rounded-full blur-[90px] pointer-events-none -z-10"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 xl:px-12 relative z-10">
        <div className="mb-9 sm:mb-12 flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6">
          <div className="max-w-2xl">
            <Reveal animation="fade-up" delay={50}>
              <div className="inline-flex items-center gap-2.5 text-xs sm:text-sm font-bold tracking-wide text-zinc-800">
                <span aria-hidden="true" className="h-[2px] w-8 rounded-full bg-zinc-900" />
                <span>Selected Projects</span>
              </div>
            </Reveal>

            <Reveal animation="fade-up" delay={100}>
              <h2
                id="projects-heading"
                className="mt-3 text-3xl sm:text-4xl lg:text-5xl font-black text-black tracking-tight leading-tight"
              >
                Projects &amp; Web Applications
              </h2>
            </Reveal>

            <Reveal animation="fade-up" delay={150}>
              <p className="mt-3 max-w-2xl text-sm sm:text-base text-zinc-600 leading-relaxed">
                Explore real-world e-commerce websites, ERP and CRM software, admin dashboards, and custom web and mobile applications built with React, Next.js, Node.js, MongoDB, and Flutter.
              </p>
            </Reveal>
          </div>

          <Reveal animation="fade-up" delay={200} className="flex flex-wrap items-center gap-3 shrink-0">
            <Link
              href="/projects"
              className="group inline-flex items-center gap-2 rounded-full bg-black px-5 py-3 text-sm font-bold text-white shadow-[0_6px_20px_rgba(0,0,0,0.16)] transition-all hover:-translate-y-0.5 hover:bg-zinc-800 hover:shadow-[0_10px_26px_rgba(0,0,0,0.2)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-zinc-900"
            >
              <span>All Projects</span>
              <ArrowRight aria-hidden="true" className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </Link>
            <a
              href="https://github.com/Shiva45-12"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white px-5 py-3 text-sm font-bold text-zinc-900 shadow-2xs transition-all hover:-translate-y-0.5 hover:border-black"
            >
              <span>GitHub</span>
              <ArrowUpRight aria-hidden="true" className="h-4 w-4" />
            </a>
          </Reveal>
        </div>

        <div>
            {isLoading ? (
              // Loading Skeleton
              <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-4 sm:gap-5 lg:gap-6">
                {[1, 2, 3].map((n) => (
                  <div
                    key={n}
                    className="w-full rounded-[24px] bg-slate-50 border border-slate-200/60 p-4 flex flex-col gap-3 animate-pulse"
                  >
                    <div className="w-full aspect-[16/10] bg-slate-200/80 rounded-2xl"></div>
                    <div className="h-4 bg-slate-200/80 rounded w-2/3 mt-2"></div>
                    <div className="h-3 bg-slate-200/60 rounded w-1/2"></div>
                  </div>
                ))}
              </div>
            ) : projectsList.length === 0 ? (
              // Empty State (No hardcoded dummy data)
              <div className="flex flex-col items-center justify-center rounded-[28px] border border-dashed border-slate-200 bg-slate-50/50 p-10 sm:p-12 text-center">
                <FolderKanban className="w-10 h-10 text-slate-400 mb-3" />
                <h3 className="text-base font-bold text-zinc-800">No Projects Found</h3>
                <p className="text-xs sm:text-sm text-zinc-500 max-w-sm mt-1">
                  Projects added from the Admin Panel will appear here automatically.
                </p>
              </div>
            ) : (
              // Live Dynamic Projects Grid
                <ul
                  aria-label="Portfolio projects"
                  className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-5 sm:gap-6"
                >
                {projectsList.map((project, index) => {
                    const projectTitle = project.title || project.name || 'Portfolio project';
                    const rawTechnologies = project.tech || project.technologies || [];
                    const technologyLabels = (Array.isArray(rawTechnologies)
                      ? rawTechnologies
                      : String(rawTechnologies).split(',')
                    )
                      .map((technology) => String(technology).trim())
                      .filter(Boolean);
                    const projectLink = project.liveUrl || project.url || project.link || '';
                  const imageSrc = resolveProjectImage(project);
                    const projectId = project._id || project.id;
                    const projectSlug = getProjectSlug(project);
                    const detailHref = `/projects/${projectSlug}/${encodeURIComponent(projectId)}`;
                    const projectDescription =
                      typeof project.description === 'string'
                        ? project.description
                        : typeof project.summary === 'string'
                          ? project.summary
                          : '';

                  return (
                      <li key={project._id || project.id || projectTitle} className="min-w-0">
                        <Reveal
                          animation="fade-up"
                          delay={Math.min(index * 45, 315)}
                          className="h-full"
                        >
                          <article className="group flex h-full flex-col overflow-hidden rounded-[24px] border border-slate-200/90 bg-white shadow-[0_6px_24px_rgba(15,23,42,0.06)] transition-all duration-300 hover:-translate-y-1.5 hover:border-slate-300 hover:shadow-[0_18px_42px_rgba(15,23,42,0.13)]">
                            <a
                              href={detailHref}
                              aria-label={`Read about ${projectTitle}`}
                              className="relative block aspect-[2/1] w-full overflow-hidden bg-slate-100 focus-visible:outline focus-visible:outline-2 focus-visible:outline-inset focus-visible:outline-zinc-900"
                            >
                              <img
                                src={imageSrc}
                                alt={project.imageAlt || `${projectTitle} project preview`}
                                width={640}
                                height={320}
                                loading={index < 3 ? 'eager' : 'lazy'}
                                decoding="async"
                                fetchPriority={index === 0 ? 'high' : undefined}
                                className="h-full w-full object-cover object-center transition-transform duration-500 group-hover:scale-105"
                                onError={(e) => {
                                  const target = e.currentTarget;
                                  const src = target.src;
                                  if (src.includes('project-')) {
                                    const match = src.match(/(project-[^/?#]+\.jpg)/i);
                                    if (match && !src.includes('/assets/')) {
                                      target.src = `/assets/${match[1]}`;
                                      return;
                                    }
                                  }
                                  target.src = '/hero-light-bg.jpg';
                                }}
                              />
                              <div
                                aria-hidden="true"
                                className="absolute inset-0 bg-gradient-to-t from-black/25 via-transparent to-transparent opacity-70 transition-opacity duration-300 group-hover:opacity-100"
                              />
                              <span
                                aria-hidden="true"
                                className="absolute right-4 top-4 flex h-10 w-10 items-center justify-center rounded-full border border-white/40 bg-white/90 text-zinc-900 shadow-lg backdrop-blur transition-all duration-300 group-hover:rotate-45 group-hover:bg-black group-hover:text-white"
                              >
                                <ArrowUpRight className="h-5 w-5" />
                              </span>
                            </a>

                            <div className="flex flex-1 flex-col p-5 sm:p-6">
                              <h3 className="text-lg font-bold leading-snug tracking-tight text-zinc-900 transition-colors group-hover:text-black sm:text-xl">
                                <a href={detailHref} className="focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-zinc-900">
                                  {projectTitle}
                                </a>
                              </h3>

                              {projectDescription && (
                                <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-zinc-600">
                                  {projectDescription}
                                </p>
                              )}

                              {technologyLabels.length > 0 && (
                                <div
                                  aria-label={`Technologies used in ${projectTitle}`}
                                  className="mt-4 flex flex-wrap gap-2"
                                >
                                  {technologyLabels.map((technology, technologyIndex) => (
                                    <span
                                      key={`${technology}-${technologyIndex}`}
                                      className="rounded-full border border-slate-200 bg-slate-50 px-2.5 py-1 text-[11px] font-semibold leading-tight text-slate-600 sm:text-xs"
                                    >
                                      {technology}
                                    </span>
                                  ))}
                                </div>
                              )}

                              <div className="mt-auto flex items-center justify-between gap-3 border-t border-slate-100 pt-4 sm:mt-5">
                                <a
                                  href={detailHref}
                                  className="inline-flex items-center gap-1.5 text-sm font-bold text-zinc-800 hover:text-black focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-zinc-900"
                                >
                                  Project details
                                  <ArrowRight aria-hidden="true" className="h-4 w-4" />
                                </a>
                                {projectLink && (
                                  <a
                                    href={projectLink}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    aria-label={`Visit ${projectTitle} live website`}
                                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-500 hover:text-zinc-900 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-zinc-900"
                                  >
                                    Live site
                                    <ArrowUpRight aria-hidden="true" className="h-3.5 w-3.5" />
                                  </a>
                                )}
                              </div>
                            </div>
                          </article>
                        </Reveal>
                      </li>
                  );
                })}
                </ul>
            )}
          </div>
        </div>
    </section>
  );
}
