'use client';
/* global process */

import { useState, useEffect, useMemo } from 'react';
import Link from 'next/link';
import {
  ArrowRight,
  ArrowUpRight,
  FolderKanban,
  Layers,
  Search,
  Sparkles,
  X,
} from 'lucide-react';
import { SiGithub } from 'react-icons/si';
import { getProjectSlug, isPublishedProject, resolveProjectImage } from '../utils/projectSeo';

export default function ProjectsArchive({ initialProjects }) {
  const hasInitialProjects = Array.isArray(initialProjects);
  const [projectsList, setProjectsList] = useState(() =>
    (initialProjects || []).filter(isPublishedProject)
  );
  const [isLoading, setIsLoading] = useState(!hasInitialProjects);
  const [activeCategory, setActiveCategory] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');

  // Fallback client fetch if initial SSR payload wasn't provided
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
        console.warn('[Projects Archive API] Offline or unavailable:', err);
        setProjectsList([]);
      } finally {
        setIsLoading(false);
      }
    };

    fetchProjects();
  }, [hasInitialProjects]);

  const categories = useMemo(() => {
    const counts = new Map();
    for (const proj of projectsList) {
      const cat = (proj.category || 'Full Stack').trim();
      counts.set(cat, (counts.get(cat) || 0) + 1);
    }
    return [
      { label: 'All', count: projectsList.length },
      ...Array.from(counts.entries()).map(([label, count]) => ({ label, count })),
    ];
  }, [projectsList]);

  const filteredProjects = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return projectsList.filter((project) => {
      const cat = (project.category || 'Full Stack').trim();
      const matchesCat =
        activeCategory === 'All' || cat.toLowerCase() === activeCategory.toLowerCase();
      if (!matchesCat) return false;
      if (!q) return true;

      const title = (project.title || project.name || '').toLowerCase();
      const desc = (project.description || project.metaDescription || '').toLowerCase();
      const techRaw = project.tech || (Array.isArray(project.technologies) ? project.technologies.join(' ') : '');
      const tech = String(techRaw).toLowerCase();
      return title.includes(q) || desc.includes(q) || tech.includes(q) || cat.toLowerCase().includes(q);
    });
  }, [projectsList, activeCategory, searchQuery]);

  const mobileCount = useMemo(
    () => projectsList.filter((p) => (p.category || '').toLowerCase().includes('mobile')).length,
    [projectsList]
  );
  const webCount = Math.max(0, projectsList.length - mobileCount);

  return (
    <div className="space-y-10">
      {/* Live Stats + Search + Category Filter Bar */}
      <div className="rounded-3xl border border-slate-200/90 bg-white p-4 shadow-[0_8px_28px_rgba(15,23,42,0.045)] sm:p-6">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          {/* Dynamic Summary Badges */}
          <div className="flex flex-wrap items-center gap-2.5 text-xs font-semibold text-zinc-700">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-slate-200 bg-slate-50 px-3.5 py-1.5">
              <Layers aria-hidden="true" className="h-3.5 w-3.5 text-zinc-900" />
              <span>{projectsList.length} Live Projects</span>
            </span>
            <span className="inline-flex items-center gap-1.5 rounded-full border border-slate-200 bg-slate-50 px-3.5 py-1.5">
              <Sparkles aria-hidden="true" className="h-3.5 w-3.5 text-amber-500" />
              <span>{webCount} Web Platforms &amp; Dashboards</span>
            </span>
            {mobileCount > 0 && (
              <span className="inline-flex items-center gap-1.5 rounded-full border border-slate-200 bg-slate-50 px-3.5 py-1.5">
                <span>{mobileCount} Mobile Apps</span>
              </span>
            )}
          </div>

          {/* Search Input */}
          <div className="relative w-full lg:w-80">
            <Search
              aria-hidden="true"
              className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400"
            />
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search React, Next.js, ERP, Flutter..."
              aria-label="Search projects by title, category, or technology"
              className="w-full rounded-full border border-slate-200 bg-slate-50/80 py-2.5 pl-10 pr-9 text-xs font-medium text-zinc-900 placeholder:text-slate-500 focus:border-black focus:bg-white focus:outline-none sm:text-sm"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => setSearchQuery('')}
                aria-label="Clear search"
                className="absolute right-3 top-1/2 -translate-y-1/2 rounded-full p-1 text-slate-400 hover:bg-slate-200/70 hover:text-black cursor-pointer"
              >
                <X className="h-3.5 w-3.5" />
              </button>
            )}
          </div>
        </div>

        {/* Category Filter Tabs */}
        {categories.length > 1 && (
          <div
            role="tablist"
            aria-label="Filter projects by category"
            className="mt-4 flex flex-wrap items-center gap-2 border-t border-slate-100 pt-4"
          >
            {categories.map((cat) => {
              const isActive = activeCategory === cat.label;
              return (
                <button
                  key={cat.label}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveCategory(cat.label)}
                  className={`inline-flex items-center gap-1.5 rounded-full px-4 py-1.5 text-xs font-semibold transition-all cursor-pointer ${
                    isActive
                      ? 'bg-black text-white shadow-sm'
                      : 'border border-slate-200 bg-slate-50 text-zinc-700 hover:border-slate-300 hover:bg-white hover:text-black'
                  }`}
                >
                  <span>{cat.label}</span>
                  <span
                    className={`rounded-full px-1.5 py-0.5 text-[10px] font-bold ${
                      isActive ? 'bg-white/20 text-white' : 'bg-slate-200/80 text-zinc-700'
                    }`}
                  >
                    {cat.count}
                  </span>
                </button>
              );
            })}
          </div>
        )}
      </div>

      {/* Projects Grid */}
      {isLoading ? (
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-3 sm:gap-6">
          {[1, 2, 3, 4, 5, 6].map((n) => (
            <div
              key={n}
              className="flex flex-col gap-3 rounded-[24px] border border-slate-200/60 bg-white p-4 animate-pulse"
            >
              <div className="aspect-[2/1] w-full rounded-2xl bg-slate-200/80" />
              <div className="mt-2 h-4 w-2/3 rounded bg-slate-200/80" />
              <div className="h-3 w-full rounded bg-slate-200/60" />
              <div className="h-3 w-1/2 rounded bg-slate-200/60" />
            </div>
          ))}
        </div>
      ) : filteredProjects.length === 0 ? (
        <div className="flex flex-col items-center justify-center rounded-[28px] border border-dashed border-slate-200 bg-white p-12 text-center">
          <FolderKanban aria-hidden="true" className="mb-3 h-10 w-10 text-slate-400" />
          <h2 className="text-base font-bold text-zinc-800">No Matching Projects</h2>
          <p className="mt-1 max-w-sm text-xs text-zinc-500 sm:text-sm">
            Try clearing your search filter or switching to the All category.
          </p>
          {(activeCategory !== 'All' || searchQuery) && (
            <button
              type="button"
              onClick={() => {
                setActiveCategory('All');
                setSearchQuery('');
              }}
              className="mt-4 rounded-full bg-black px-5 py-2 text-xs font-bold text-white hover:bg-zinc-800 cursor-pointer"
            >
              Reset Filters
            </button>
          )}
        </div>
      ) : (
        <ul
          aria-label="Portfolio projects list"
          className="grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-3 sm:gap-6"
        >
          {filteredProjects.map((project, index) => {
            const projectTitle = project.title || project.name || 'Portfolio project';
            const rawTechnologies = project.tech || project.technologies || [];
            const technologyLabels = (Array.isArray(rawTechnologies)
              ? rawTechnologies
              : String(rawTechnologies).split(',')
            )
              .map((technology) => String(technology).trim())
              .filter(Boolean);
            const projectLink = project.liveUrl || project.url || project.link || '';
            const githubUrl = String(project.githubUrl || '').trim();
            const imageSrc = resolveProjectImage(project);
            const projectId = project._id || project.id;
            const projectSlug = getProjectSlug(project);
            const detailHref = `/projects/${encodeURIComponent(projectSlug)}`;
            const projectDescription =
              typeof project.description === 'string' && project.description.trim()
                ? project.description.trim()
                : typeof project.metaDescription === 'string'
                  ? project.metaDescription.trim()
                  : '';

            return (
              <li key={projectId || `${projectTitle}-${index}`} className="min-w-0">
                <article className="group relative flex h-full flex-col overflow-hidden rounded-[24px] border border-slate-200/90 bg-white shadow-[0_6px_24px_rgba(15,23,42,0.06)] transition-all duration-300 hover:-translate-y-1.5 hover:border-slate-300 hover:shadow-[0_18px_42px_rgba(15,23,42,0.12)]">
                  <div className="relative block aspect-[2/1] w-full overflow-hidden bg-slate-100">
                    <img
                      src={imageSrc}
                      alt={project.imageAlt || `${projectTitle} project preview`}
                      width={640}
                      height={320}
                      loading={index < 6 ? 'eager' : 'lazy'}
                      decoding="async"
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
                    {project.category && (
                      <span className="absolute left-3.5 top-3.5 rounded-full border border-white/50 bg-white/95 px-2.5 py-1 text-[11px] font-bold text-zinc-900 shadow-sm backdrop-blur">
                        {project.category}
                      </span>
                    )}
                    <span
                      aria-hidden="true"
                      className="absolute right-3.5 top-3.5 flex h-9 w-9 items-center justify-center rounded-full border border-white/40 bg-white/90 text-zinc-900 shadow-lg backdrop-blur transition-all duration-300 group-hover:rotate-45 group-hover:bg-black group-hover:text-white"
                    >
                      <ArrowUpRight className="h-4 w-4" />
                    </span>
                  </div>

                  <div className="flex flex-1 flex-col p-5 sm:p-6">
                    <h2 className="text-lg font-bold leading-snug tracking-tight text-zinc-900 transition-colors group-hover:text-black sm:text-xl">
                      <Link
                        href={detailHref}
                        className="after:absolute after:inset-0 after:z-0 hover:underline focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-zinc-900"
                      >
                        {projectTitle}
                      </Link>
                    </h2>

                    {projectDescription && (
                      <p className="mt-2 line-clamp-3 text-sm leading-relaxed text-zinc-600">
                        {projectDescription}
                      </p>
                    )}

                    {technologyLabels.length > 0 && (
                      <div
                        aria-label={`Technologies used in ${projectTitle}`}
                        className="mt-4 flex flex-wrap gap-1.5"
                      >
                        {technologyLabels.map((technology, technologyIndex) => (
                          <span
                            key={`${technology}-${technologyIndex}`}
                            className="rounded-full border border-slate-200 bg-slate-50 px-2.5 py-1 text-[11px] font-semibold leading-tight text-slate-700"
                          >
                            {technology}
                          </span>
                        ))}
                      </div>
                    )}

                    <div className="mt-auto flex flex-wrap items-center justify-between gap-3 border-t border-slate-100 pt-4 sm:mt-5">
                      <span className="inline-flex items-center gap-1.5 text-sm font-bold text-zinc-800 group-hover:text-black">
                        <span>View Details</span>
                        <ArrowRight aria-hidden="true" className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
                      </span>

                      {(githubUrl || projectLink) && (
                        <div className="relative z-10 flex items-center gap-3">
                          {githubUrl && (
                            <a
                              href={githubUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              aria-label={`View ${projectTitle} source code on GitHub`}
                              className="inline-flex items-center gap-1 text-xs font-semibold text-slate-600 hover:text-zinc-900 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-zinc-900"
                            >
                              <SiGithub aria-hidden="true" className="h-3.5 w-3.5" />
                              <span>GitHub</span>
                            </a>
                          )}
                          {projectLink && (
                            <a
                              href={projectLink}
                              target="_blank"
                              rel="noopener noreferrer"
                              aria-label={`Visit ${projectTitle} ${projectLink.includes('play.google.com') ? 'Play Store page' : 'live demo'}`}
                              className="inline-flex items-center gap-1 text-xs font-semibold text-slate-600 hover:text-zinc-900 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-zinc-900"
                            >
                              <span>
                                {projectLink.includes('play.google.com') ? 'Play Store' : 'Live Demo'}
                              </span>
                              <ArrowUpRight aria-hidden="true" className="h-3.5 w-3.5" />
                            </a>
                          )}
                        </div>
                      )}
                    </div>
                  </div>
                </article>
              </li>
            );
          })}
        </ul>
      )}
    </div>
  );
}
