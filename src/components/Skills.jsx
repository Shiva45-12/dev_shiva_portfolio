'use client';

import React, { useState, useEffect } from 'react';
import {
  SiReact,
  SiNextdotjs,
  SiNodedotjs,
  SiExpress,
  SiMongodb,
  SiHtml5,
  SiTailwindcss,
  SiGit,
  SiRedux,
  SiFlutter,
  SiNestjs,
  SiGithub,
  SiPostman,
  SiPython,
  SiDjango,
  SiFastapi,
  SiDocker,
  SiKubernetes,
  SiPostgresql,
  SiMysql,
  SiRedis,
  SiFirebase,
  SiSupabase,
  SiVuedotjs,
  SiAngular,
  SiGooglecloud,
  SiVercel,
  SiNetlify,
  SiGraphql,
  SiPhp,
  SiLaravel,
  SiSpringboot,
  SiLinux,
  SiNginx,
  SiCloudflare,
  SiFigma,
  SiSvelte,
  SiSass,
  SiJquery,
  SiSwift,
  SiKotlin,
  SiAndroid,
  SiDotnet,
  SiSqlite,
  SiPrisma,
  SiGitlab,
  SiJira,
  SiSwagger,
  SiSocketdotio,
} from 'react-icons/si';
import { TbBrandVscode, TbApi } from 'react-icons/tb';
import { ArrowRight } from 'lucide-react';
import Reveal from './Reveal';

// Dynamic Skills Component
export default function Skills({ initialSkills }) {
  const hasInitialSkills = Array.isArray(initialSkills);
  const [skillsList, setSkillsList] = useState(initialSkills || []);
  const [isLoading, setIsLoading] = useState(!hasInitialSkills);

  // Fetch dynamic skills from Backend MongoDB API
  useEffect(() => {
    if (hasInitialSkills) return;

    const fetchSkills = async () => {
      setIsLoading(true);
      const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5001/api';
      try {
        let res;
        try {
          res = await fetch(`${API_URL}/skills`);
        } catch {
          // Fallback to port 5000 if port 5001 fails
          res = await fetch('http://localhost:5000/api/skills');
        }
        if (res.ok) {
          const data = await res.json();
          if (data?.data && Array.isArray(data.data)) {
            setSkillsList(data.data);
          } else {
            setSkillsList([]);
          }
        } else {
          setSkillsList([]);
        }
      } catch (err) {
        console.warn('[Skills API] Offline or unavailable:', err);
        setSkillsList([]);
      } finally {
        setIsLoading(false);
      }
    };

    fetchSkills();
  }, [hasInitialSkills]);

  // Universal Skill Icon Renderer
  const renderSkillIcon = (skill) => {
    const normalized = (skill.iconType || skill.name || '')
      .toLowerCase()
      .replace(/[^a-z0-9]/g, '');

    // 1. Text Badge (JS, TS, etc.)
    if (
      skill.badgeText ||
      normalized === 'javascript' ||
      normalized === 'js' ||
      normalized === 'typescript' ||
      normalized === 'ts'
    ) {
      const text = skill.badgeText || (normalized.includes('type') || normalized === 'ts' ? 'TS' : 'JS');
      const bg = skill.badgeBg || (text === 'TS' ? '#3178C6' : '#F7DF1E');
      const fg = skill.badgeColor || (text === 'TS' ? '#FFFFFF' : '#000000');
      return (
        <div
          className="w-6 h-6 rounded flex items-center justify-center font-black text-[11px] shadow-xs select-none tracking-tighter"
          style={{ backgroundColor: bg, color: fg }}
        >
          {text}
        </div>
      );
    }

    // 2. Custom CSS3 SVG
    if (normalized === 'css3' || normalized === 'css') {
      return (
        <svg className="w-5 h-5 sm:w-6 sm:h-6" viewBox="0 0 24 24" fill="#1572B6">
          <path d="M1.5 0h21l-1.9 21.5L12 24l-8.6-2.5L1.5 0zm17.9 4.3H4.6l.4 4.5h13.9l-.5 5.5-6.4 1.8-6.4-1.8-.3-3.6h-3l.5 6.4 9.2 2.5 9.2-2.5 1.2-12.8z" />
        </svg>
      );
    }

    // 3. Custom REST APIs SVG
    if (normalized === 'restapi' || normalized === 'restapis' || normalized === 'api') {
      return (
        <svg
          className="w-5 h-5 sm:w-6 sm:h-6"
          viewBox="0 0 24 24"
          fill="none"
          stroke="#0284C7"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <rect x="2" y="2" width="20" height="8" rx="2" ry="2" />
          <rect x="2" y="14" width="20" height="8" rx="2" ry="2" />
          <line x1="6" y1="6" x2="6.01" y2="6" />
          <line x1="6" y1="18" x2="6.01" y2="18" />
        </svg>
      );
    }

    // 4. Authentic Brand Icons
    const iconColor = skill.color || '#3b82f6';
    const props = { className: 'w-5 h-5 sm:w-6 sm:h-6 drop-shadow-xs', style: { color: iconColor } };

    switch (normalized) {
      case 'react':
      case 'reactnative':
        return <SiReact {...props} style={{ color: '#00D8FF' }} />;
      case 'nextjs':
      case 'next':
        return <SiNextdotjs {...props} style={{ color: '#000000' }} />;
      case 'nodejs':
      case 'node':
        return <SiNodedotjs {...props} style={{ color: '#339933' }} />;
      case 'express':
      case 'expressjs':
        return <SiExpress {...props} style={{ color: '#000000' }} />;
      case 'mongodb':
      case 'mongo':
        return <SiMongodb {...props} style={{ color: '#47A248' }} />;
      case 'html5':
      case 'html':
        return <SiHtml5 {...props} style={{ color: '#E34F26' }} />;
      case 'tailwindcss':
      case 'tailwind':
        return <SiTailwindcss {...props} style={{ color: '#06B6D4' }} />;
      case 'git':
        return <SiGit {...props} style={{ color: '#F05032' }} />;
      case 'redux':
        return <SiRedux {...props} style={{ color: '#764ABC' }} />;
      case 'flutter':
        return <SiFlutter {...props} style={{ color: '#02569B' }} />;
      case 'nestjs':
        return <SiNestjs {...props} style={{ color: '#E0234E' }} />;
      case 'github':
        return <SiGithub {...props} style={{ color: '#181717' }} />;
      case 'postman':
        return <SiPostman {...props} style={{ color: '#FF6C37' }} />;
      case 'vscode':
        return <TbBrandVscode {...props} style={{ color: '#007ACC' }} />;
      case 'python':
        return <SiPython {...props} style={{ color: '#3776AB' }} />;
      case 'django':
        return <SiDjango {...props} style={{ color: '#092E20' }} />;
      case 'fastapi':
        return <SiFastapi {...props} style={{ color: '#009688' }} />;
      case 'docker':
        return <SiDocker {...props} style={{ color: '#2496ED' }} />;
      case 'kubernetes':
        return <SiKubernetes {...props} style={{ color: '#326CE5' }} />;
      case 'postgresql':
      case 'postgres':
        return <SiPostgresql {...props} style={{ color: '#4169E1' }} />;
      case 'mysql':
        return <SiMysql {...props} style={{ color: '#4479A1' }} />;
      case 'redis':
        return <SiRedis {...props} style={{ color: '#DC382D' }} />;
      case 'firebase':
        return <SiFirebase {...props} style={{ color: '#FFCA28' }} />;
      case 'supabase':
        return <SiSupabase {...props} style={{ color: '#3ECF8E' }} />;
      case 'vue':
      case 'vuejs':
        return <SiVuedotjs {...props} style={{ color: '#4FC08D' }} />;
      case 'angular':
        return <SiAngular {...props} style={{ color: '#DD0031' }} />;
      case 'aws':
        return (
          <svg className="w-5 h-5 sm:w-6 sm:h-6 drop-shadow-xs" viewBox="0 0 24 24" fill="#FF9900">
            <path d="M18.8 17.5c-2.4 1.8-5.9 2.7-8.9 2.7-4.2 0-8-1.5-10.9-4.1-.2-.2 0-.5.3-.3 3.1 1.8 7 2.9 10.9 2.9 2.7 0 5.7-.7 8.4-2.1.4-.3.7.2.2.9zm1.2-1.7c-.3-.4-2-.2-3-.1-.3 0-.4-.2-.1-.4 1.7-1.2 4.4-.9 4.7-.5.3.4-.1 3.1-1.7 4.5-.2.2-.4.1-.3-.1.4-.9.7-2.6.4-3.4zm-9.3-5.2c0-1.8-.8-2.9-2.5-2.9-1.3 0-2.3.8-2.6 1.9h-.1c0-.6 0-1.2-.1-1.6h-1.6c.1.6.1 1.4.1 2.4v3.5c0 1.2-.1 2.3-.2 3.1h1.8c0-.4.1-.9.1-1.3h.1c.5 1 1.6 1.6 2.8 1.6 2.2 0 3.7-1.8 3.7-4.5v-2.2zm-1.8 2.2c0 1.8-.7 2.8-1.9 2.8-.7 0-1.3-.4-1.6-1.1v-3.4c.3-.7.9-1.1 1.7-1.1 1.2 0 1.8 1.1 1.8 2.8zm6.5-4.4h-1.9l-1.9 7.4h1.8l.5-2.1h2.2l.5 2.1h1.8l-3-7.4zm-1.1 3.8l.7-3.1h.1l.7 3.1h-1.5z" />
          </svg>
        );
      case 'googlecloud':
      case 'gcp':
        return <SiGooglecloud {...props} style={{ color: '#4285F4' }} />;
      case 'vercel':
        return <SiVercel {...props} style={{ color: '#000000' }} />;
      case 'netlify':
        return <SiNetlify {...props} style={{ color: '#00C7B7' }} />;
      case 'graphql':
        return <SiGraphql {...props} style={{ color: '#E10098' }} />;
      case 'php':
        return <SiPhp {...props} style={{ color: '#777BB4' }} />;
      case 'laravel':
        return <SiLaravel {...props} style={{ color: '#FF2D20' }} />;
      case 'springboot':
        return <SiSpringboot {...props} style={{ color: '#6DB33F' }} />;
      case 'linux':
        return <SiLinux {...props} style={{ color: '#FCC624' }} />;
      case 'nginx':
        return <SiNginx {...props} style={{ color: '#009639' }} />;
      case 'cloudflare':
        return <SiCloudflare {...props} style={{ color: '#F38020' }} />;
      case 'figma':
        return <SiFigma {...props} style={{ color: '#F24E1E' }} />;
      case 'svelte':
        return <SiSvelte {...props} style={{ color: '#FF3E00' }} />;
      case 'sass':
        return <SiSass {...props} style={{ color: '#CC6699' }} />;
      case 'jquery':
        return <SiJquery {...props} style={{ color: '#0769AD' }} />;
      case 'swift':
        return <SiSwift {...props} style={{ color: '#F05138' }} />;
      case 'kotlin':
        return <SiKotlin {...props} style={{ color: '#7F52FF' }} />;
      case 'android':
        return <SiAndroid {...props} style={{ color: '#3DDC84' }} />;
      case 'dotnet':
        return <SiDotnet {...props} style={{ color: '#512BD4' }} />;
      case 'sqlite':
        return <SiSqlite {...props} style={{ color: '#003B57' }} />;
      case 'prisma':
        return <SiPrisma {...props} style={{ color: '#2D3748' }} />;
      case 'gitlab':
        return <SiGitlab {...props} style={{ color: '#FC6D26' }} />;
      case 'jira':
        return <SiJira {...props} style={{ color: '#0052CC' }} />;
      case 'swagger':
        return <SiSwagger {...props} style={{ color: '#85EA2D' }} />;
      case 'socketio':
        return <SiSocketdotio {...props} style={{ color: '#010101' }} />;
      default:
        return (
          <div className="w-6 h-6 rounded flex items-center justify-center font-bold text-[11px] bg-slate-100 text-slate-800 border border-slate-200">
            {skill.name.slice(0, 2).toUpperCase()}
          </div>
        );
    }
  };

  return (
    <section
      id="skills"
      aria-labelledby="skills-heading"
      className="relative bg-white text-zinc-900 py-16 sm:py-20 lg:py-24 border-t border-slate-200/80 overflow-hidden"
    >
      {/* Subtle Ambient Radial Light */}
      <div className="absolute top-1/3 right-10 w-[450px] h-[450px] bg-slate-100/60 rounded-full blur-[110px] pointer-events-none -z-10"></div>
      <div className="absolute bottom-10 left-10 w-[350px] h-[350px] bg-slate-100/50 rounded-full blur-[90px] pointer-events-none -z-10"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 xl:px-12 relative z-10">
        {/* Main 2-Column Responsive Layout */}
        <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-8 lg:gap-10 xl:gap-14">
          {/* ============================================================== */}
          {/* LEFT: SECTION INTRO, HEADING & CTA BUTTON */}
          {/* ============================================================== */}
          <div className="flex flex-col items-start text-left gap-3.5 sm:gap-4 lg:w-[260px] xl:w-[290px] flex-shrink-0">
            {/* Tagline with accent line */}
            <Reveal animation="fade-up" delay={100}>
              <div className="flex items-center gap-2.5">
                <div className="w-8 h-[2px] bg-zinc-900 rounded-full"></div>
                <span className="text-xs sm:text-sm font-bold text-zinc-900 tracking-wide">
                  Technical Skills
                </span>
              </div>
            </Reveal>

            {/* Main Section Heading */}
            <Reveal animation="fade-up" delay={150}>
              <h2
                id="skills-heading"
                className="text-3xl sm:text-4xl lg:text-[40px] xl:text-[44px] font-black text-black tracking-tight leading-tight"
              >
                Skills &amp; Technologies
              </h2>
            </Reveal>

            {/* Subtitle Paragraph */}
            <Reveal animation="fade-up" delay={200}>
              <p className="text-sm sm:text-base lg:text-[15px] text-zinc-600 leading-relaxed font-normal max-w-[280px]">
                My toolkit includes React.js, Next.js, JavaScript, Node.js, Express.js, MongoDB, NestJS, and Flutter for full-stack web development and cross-platform mobile apps.
              </p>
            </Reveal>

            {/* CTA Button */}
            <Reveal animation="fade-up" delay={250} className="pt-1 sm:pt-2">
              <a
                href="#projects"
                className="inline-flex items-center gap-2 px-6 py-2.5 sm:py-3 rounded-full text-xs sm:text-sm font-bold text-white bg-black hover:bg-zinc-800 shadow-[0_4px_16px_rgba(0,0,0,0.2)] hover:shadow-[0_6px_22px_rgba(0,0,0,0.3)] hover:-translate-y-0.5 active:scale-95 transition-all cursor-pointer group"
              >
                <span>View Projects</span>
                <ArrowRight className="w-3.5 h-3.5 text-white group-hover:translate-x-1 transition-transform" />
              </a>
            </Reveal>
          </div>

          {/* ============================================================== */}
          {/* RIGHT: SKILLS CARDS GRID (6 Columns on Desktop) */}
          {/* ============================================================== */}
          <div className="flex-1 w-full">
            {isLoading ? (
              // Loading Skeleton
              <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3 sm:gap-4">
                {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12].map((n) => (
                  <div
                    key={n}
                    className="rounded-2xl bg-slate-50 border border-slate-200/60 px-3.5 py-3 sm:py-3.5 flex items-center gap-3 animate-pulse"
                  >
                    <div className="w-6 h-6 rounded bg-slate-200"></div>
                    <div className="h-3 w-16 bg-slate-200 rounded"></div>
                  </div>
                ))}
              </div>
            ) : skillsList.length === 0 ? (
              // Clean Empty State
              <div className="rounded-[24px] border border-dashed border-slate-200 bg-slate-50/50 p-10 text-center flex flex-col items-center justify-center">
                <span className="text-sm font-bold text-zinc-700">No Skills Found</span>
                <p className="text-xs text-zinc-500 mt-1 max-w-sm">
                  Skills added in the Admin Panel will appear here automatically.
                </p>
              </div>
            ) : (
              // Live Dynamic Skills
              <ul
                aria-label="Technical skills and technologies"
                className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3 sm:gap-4"
              >
                {skillsList.map((skill, index) => {
                  return (
                    <li key={skill._id || skill.id || skill.name} className="min-w-0">
                      <Reveal
                        animation="zoom-in"
                        delay={Math.min(index * 35, 450)}
                        duration={500}
                        className="h-full"
                      >
                        <div className="group relative h-full min-h-[68px] rounded-xl sm:rounded-2xl bg-white border border-slate-200/90 shadow-[0_3px_14px_rgba(0,0,0,0.04)] hover:shadow-[0_8px_25px_rgba(0,0,0,0.08)] hover:border-slate-300 px-3 sm:px-4 py-3 flex items-center gap-2.5 sm:gap-3 transition-all duration-300 hover:-translate-y-1 cursor-default select-none">
                          <div
                            aria-hidden="true"
                            className="w-6 h-6 sm:w-7 sm:h-7 flex items-center justify-center flex-shrink-0 transition-transform duration-300 group-hover:scale-110"
                          >
                            {renderSkillIcon(skill)}
                          </div>
                          <span className="min-w-0 text-[13px] sm:text-sm font-bold leading-tight text-zinc-900 group-hover:text-black tracking-tight break-words">
                            {skill.name}
                          </span>
                        </div>
                      </Reveal>
                    </li>
                  );
                })}
              </ul>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
