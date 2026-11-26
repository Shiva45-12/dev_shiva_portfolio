'use client';

import React, { useState, useEffect } from 'react';
import { ArrowRight, FolderKanban } from 'lucide-react';
import Reveal from './Reveal';

export default function Projects() {
  const [projectsList, setProjectsList] = useState([]);
  const [isLoading, setIsLoading] = useState(true);

  // Fetch live projects dynamically from backend API
  useEffect(() => {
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
            setProjectsList(data.data);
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
  }, []);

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
      className="relative bg-white text-zinc-900 py-16 sm:py-20 lg:py-24 border-t border-slate-200/80 overflow-hidden"
    >
      {/* Subtle Ambient Radial Glows */}
      <div className="absolute top-1/4 left-10 w-[450px] h-[450px] bg-slate-100/70 rounded-full blur-[110px] pointer-events-none -z-10"></div>
      <div className="absolute bottom-10 right-10 w-[380px] h-[380px] bg-slate-100/50 rounded-full blur-[90px] pointer-events-none -z-10"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 xl:px-12 relative z-10">
        {/* Main 2-Column Responsive Layout */}
        <div className="flex flex-col lg:flex-row items-start justify-between gap-8 lg:gap-10 xl:gap-12">
          {/* ============================================================== */}
          {/* LEFT: SECTION INTRO, HEADING & CTA BUTTON (Sticky on Desktop) */}
          {/* ============================================================== */}
          <div className="flex flex-col items-start text-left gap-3.5 sm:gap-4 lg:w-[260px] xl:w-[290px] flex-shrink-0 lg:sticky lg:top-28">
            {/* Tagline Accent Dash */}
            <Reveal animation="fade-up" delay={50}>
              <div className="w-8 h-[2px] bg-zinc-900 rounded-full mb-1"></div>
            </Reveal>

            {/* Main Section Heading */}
            <Reveal animation="fade-up" delay={100}>
              <h2 className="text-3xl sm:text-4xl lg:text-[42px] xl:text-[46px] font-black text-black tracking-tight leading-tight">
                My Projects
              </h2>
            </Reveal>

            {/* Subtitle Paragraph */}
            <Reveal animation="fade-up" delay={150}>
              <p className="text-xs sm:text-sm lg:text-[14px] text-zinc-600 leading-relaxed font-normal max-w-[260px]">
                A collection of some of my recent work, production platforms, and applications.
              </p>
            </Reveal>

            {/* CTA Button */}
            <Reveal animation="fade-up" delay={200} className="pt-1 sm:pt-2">
              <a
                href="https://github.com/Shiva45-12"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-6 py-2.5 sm:py-3 rounded-full text-xs sm:text-sm font-bold text-white bg-black hover:bg-zinc-800 shadow-[0_4px_16px_rgba(0,0,0,0.2)] hover:shadow-[0_6px_22px_rgba(0,0,0,0.3)] hover:-translate-y-0.5 active:scale-95 transition-all cursor-pointer group"
              >
                <span>View All Projects</span>
                <ArrowRight className="w-3.5 h-3.5 text-white group-hover:translate-x-1 transition-transform" />
              </a>
            </Reveal>
          </div>

          {/* ============================================================== */}
          {/* RIGHT: DYNAMIC PROJECTS GRID OR CLEAN EMPTY STATE */}
          {/* ============================================================== */}
          <div className="flex-1 w-full">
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
              <div className="rounded-[28px] border border-dashed border-slate-200 bg-slate-50/50 p-12 text-center flex flex-col items-center justify-center">
                <FolderKanban className="w-10 h-10 text-slate-400 mb-3" />
                <h3 className="text-base font-bold text-zinc-800">No Projects Found</h3>
                <p className="text-xs sm:text-sm text-zinc-500 max-w-sm mt-1">
                  Projects added from the Admin Panel will appear here automatically.
                </p>
              </div>
            ) : (
              // Live Dynamic Projects Grid
              <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-4 sm:gap-5 lg:gap-6">
                {projectsList.map((project, index) => {
                  const projectTitle = project.title || project.name;
                  const projectTech = project.tech || (Array.isArray(project.technologies) ? project.technologies.join(', ') : '');
                  const projectLink = project.link || project.url || project.liveUrl || '#';
                  const imageSrc = resolveProjectImage(project);

                  return (
                    <Reveal
                      key={project._id || project.id || projectTitle}
                      animation="fade-up"
                      delay={Math.min(index * 60, 360)}
                    >
                      <a
                        href={projectLink}
                        target="_blank"
                        rel="noopener noreferrer"
                        title={`Open ${projectTitle} (${projectLink})`}
                        className="group relative w-full rounded-[24px] sm:rounded-[28px] bg-white border border-slate-200/90 shadow-[0_4px_20px_rgba(0,0,0,0.05)] hover:shadow-[0_14px_35px_rgba(0,0,0,0.12)] hover:border-slate-300 p-3.5 sm:p-4 flex flex-col justify-between gap-3.5 transition-all duration-300 hover:-translate-y-1.5 cursor-pointer select-none"
                      >
                        {/* Thumbnail Image Container */}
                        <div className="w-full aspect-[16/10] sm:aspect-[16/9.5] rounded-2xl overflow-hidden bg-slate-100 border border-slate-100 relative">
                          <img
                            src={imageSrc}
                            alt={projectTitle}
                            loading="lazy"
                            decoding="async"
                            className="w-full h-full object-cover object-top transition-transform duration-500 group-hover:scale-106"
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
                        </div>

                        {/* Bottom Info Bar */}
                        <div className="flex items-center justify-between gap-3 px-1 pt-0.5">
                          <div className="truncate text-left min-w-0">
                            <h3 className="text-sm sm:text-base font-bold text-zinc-900 group-hover:text-black tracking-tight truncate leading-snug">
                              {projectTitle}
                            </h3>
                            <p className="text-xs text-zinc-500 font-medium truncate mt-0.5">
                              {projectTech}
                            </p>
                          </div>

                          {/* Circular Action Arrow */}
                          <div className="w-8 h-8 sm:w-9 sm:h-9 rounded-full border border-slate-200 bg-white flex items-center justify-center text-zinc-800 shadow-xs group-hover:bg-black group-hover:text-white group-hover:border-black transition-all duration-300 shrink-0">
                            <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5" />
                          </div>
                        </div>
                      </a>
                    </Reveal>
                  );
                })}
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
