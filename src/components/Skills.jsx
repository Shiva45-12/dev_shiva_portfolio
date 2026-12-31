'use client';
/* global process */

import { useState, useEffect, useSyncExternalStore } from 'react';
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
  SiDart,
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
  SiBootstrap,
} from 'react-icons/si';
import { TbBrandVscode } from 'react-icons/tb';
import { Star, Code2 } from 'lucide-react';

const emptySubscribe = () => () => {};

// Dynamic Skills Component with smooth dual-direction infinite marquee
export default function Skills({ initialSkills }) {
  const hasInitialSkills = Array.isArray(initialSkills);
  const [skillsList, setSkillsList] = useState(() =>
    (initialSkills || []).filter((s) => s.isActive !== false)
  );
  const [isLoading, setIsLoading] = useState(!hasInitialSkills);
  const isMounted = useSyncExternalStore(
    emptySubscribe,
    () => true,
    () => false
  );

  // Fetch dynamic skills from Backend MongoDB API when not provided via SSR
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
          res = await fetch('http://localhost:5000/api/skills');
        }
        if (res.ok) {
          const data = await res.json();
          if (data?.data && Array.isArray(data.data)) {
            setSkillsList(data.data.filter((s) => s.isActive !== false));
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

    // 1. Crisp Rounded-Square Text Badges (JS, TS, Bootstrap B, etc.)
    if (
      skill.badgeText ||
      normalized === 'javascript' ||
      normalized === 'js' ||
      normalized === 'typescript' ||
      normalized === 'ts'
    ) {
      const text =
        skill.badgeText ||
        (normalized.includes('type') || normalized === 'ts' ? 'TS' : 'JS');
      const bg =
        skill.badgeBg ||
        (text === 'TS' ? '#3178C6' : text === 'B' ? '#7952B3' : '#F7DF1E');
      const fg =
        skill.badgeColor ||
        (text === 'TS' || text === 'B' ? '#FFFFFF' : '#000000');
      return (
        <div
          className="flex h-9 w-9 sm:h-10 sm:w-10 items-center justify-center rounded-xl font-black text-sm sm:text-base shadow-xs select-none tracking-tight"
          style={{ backgroundColor: bg, color: fg }}
        >
          {text}
        </div>
      );
    }

    // 2. Custom CSS3 SVG
    if (normalized === 'css3' || normalized === 'css') {
      return (
        <svg className="h-9 w-9 sm:h-10 sm:w-10" viewBox="0 0 24 24" fill="#1572B6">
          <path d="M1.5 0h21l-1.9 21.5L12 24l-8.6-2.5L1.5 0zm17.9 4.3H4.6l.4 4.5h13.9l-.5 5.5-6.4 1.8-6.4-1.8-.3-3.6h-3l.5 6.4 9.2 2.5 9.2-2.5 1.2-12.8z" />
        </svg>
      );
    }

    // 3. Custom REST APIs SVG
    if (normalized === 'restapi' || normalized === 'restapis' || normalized === 'api') {
      return (
        <svg
          className="h-9 w-9 sm:h-10 sm:w-10"
          viewBox="0 0 24 24"
          fill="none"
          stroke="#0284C7"
          strokeWidth="1.9"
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
    const props = {
      className: 'h-9 w-9 sm:h-10 sm:w-10 drop-shadow-2xs',
      style: { color: iconColor },
    };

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
      case 'bootstrap':
        return <SiBootstrap {...props} style={{ color: '#7952B3' }} />;
      case 'git':
        return <SiGit {...props} style={{ color: '#F05032' }} />;
      case 'redux':
        return <SiRedux {...props} style={{ color: '#764ABC' }} />;
      case 'flutter':
        return <SiFlutter {...props} style={{ color: '#02569B' }} />;
      case 'dart':
        return <SiDart {...props} style={{ color: '#0175C2' }} />;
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
          <svg className="h-9 w-9 sm:h-10 sm:w-10 drop-shadow-2xs" viewBox="0 0 24 24" fill="#FF9900">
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
          <div className="flex h-9 w-9 sm:h-10 sm:w-10 items-center justify-center rounded-xl border border-slate-200 bg-slate-100 text-sm font-bold text-slate-800">
            {skill.name.slice(0, 2).toUpperCase()}
          </div>
        );
    }
  };

  const renderSkillTile = (skill, index, keyPrefix = 'skill') => (
    <li key={`${keyPrefix}-${skill._id || skill.id || skill.name}-${index}`} className="shrink-0">
      <div className="group flex h-[94px] w-[94px] sm:h-[104px] sm:w-[106px] xl:h-[108px] xl:w-[112px] flex-col items-center justify-center gap-2.5 rounded-2xl border border-slate-100 bg-white px-2.5 py-3 shadow-[0_4px_18px_rgba(15,23,42,0.055)] transition-all duration-300 hover:-translate-y-1 hover:border-slate-200 hover:shadow-[0_12px_26px_rgba(15,23,42,0.1)] select-none">
        <div
          aria-hidden="true"
          className="flex h-9 w-9 sm:h-10 sm:w-10 items-center justify-center transition-transform duration-300 group-hover:scale-110"
        >
          {renderSkillIcon(skill)}
        </div>
        <span className="w-full truncate text-center text-[12px] sm:text-[13px] font-medium tracking-tight text-zinc-800 group-hover:text-black">
          {skill.name}
        </span>
      </div>
    </li>
  );

  // Split skills into 2 balanced rows (Top: Left -> Right, Bottom: Right -> Left)
  const midPoint = Math.ceil(skillsList.length / 2);
  const topRowSkills = skillsList.slice(0, midPoint);
  const bottomRowRaw = skillsList.slice(midPoint);
  const bottomRowSkills = bottomRowRaw.length > 0 ? bottomRowRaw : topRowSkills;

  const renderMarqueeRow = (rowSkills, direction, label, durationSeconds) => {
    if (rowSkills.length === 0) return null;

    // Ensure each half-track has at least 12 tiles (~1500px+) so there is never an empty gap
    const repeatCount = Math.max(1, Math.ceil(12 / rowSkills.length));
    const halfTrackItems = Array.from({ length: repeatCount }, () => rowSkills).flat();
    const directionClass = direction === 'ltr' ? 'skills-marquee-ltr' : 'skills-marquee-rtl';

    return (
      <div className="overflow-hidden py-1.5">
        <div
          className={
            isMounted
              ? `skills-marquee-track ${directionClass}`
              : 'flex w-max items-center'
          }
          style={{ '--skills-duration': `${durationSeconds}s` }}
        >
          {/* Half 1: Primary accessible list + seamless padding if needed */}
          <div className="flex shrink-0 items-center">
            <ul
              aria-label={label}
              className="flex shrink-0 items-center gap-3 pr-3 sm:gap-3.5 sm:pr-3.5"
            >
              {rowSkills.map((skill, idx) => renderSkillTile(skill, idx, `${direction}-p`))}
            </ul>
            {isMounted && repeatCount > 1 && (
              <ul
                aria-hidden="true"
                className="flex shrink-0 items-center gap-3 pr-3 sm:gap-3.5 sm:pr-3.5"
              >
                {Array.from({ length: repeatCount - 1 }, (_, repIdx) =>
                  rowSkills.map((skill, idx) =>
                    renderSkillTile(skill, idx, `${direction}-pad-${repIdx}`)
                  )
                )}
              </ul>
            )}
          </div>

          {/* Half 2: Client-only mirror clone for zero-gap infinite loop (eliminates SSR HTML bloat) */}
          {isMounted && (
            <ul
              aria-hidden="true"
              className="flex shrink-0 items-center gap-3 pr-3 sm:gap-3.5 sm:pr-3.5"
            >
              {halfTrackItems.map((skill, idx) => renderSkillTile(skill, idx, `${direction}-c`))}
            </ul>
          )}
        </div>
      </div>
    );
  };

  return (
    <section
      id="skills"
      aria-labelledby="skills-heading"
      className="relative overflow-hidden border-t border-slate-200/80 bg-[#fcfcfd] py-16 text-zinc-900 sm:py-20 lg:py-24"
    >
      {/* Subtle Claymorphic Curved Ambient Shapes */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 -left-24 h-80 w-80 rounded-full bg-gradient-to-br from-slate-200/45 via-slate-100/30 to-transparent blur-2xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-20 -right-20 h-96 w-96 rounded-full bg-gradient-to-bl from-slate-200/40 via-slate-100/25 to-transparent blur-2xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-24 left-1/4 h-72 w-72 rounded-full bg-gradient-to-tr from-slate-200/35 to-transparent blur-3xl"
      />

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Centered Section Header */}
        <header className="mx-auto max-w-2xl text-center">
          <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-slate-200/90 bg-slate-100/85 px-4 py-1.5 text-xs sm:text-sm font-medium text-zinc-700 shadow-2xs">
            <Code2 aria-hidden="true" className="h-3.5 w-3.5 text-zinc-600" />
            <span>My Skills</span>
          </div>

          <h2
            id="skills-heading"
            className="text-3xl tracking-tight text-zinc-900 sm:text-4xl lg:text-[46px] lg:leading-[1.12]"
          >
            <span className="font-semibold">Skills &amp; </span>
            <span className="font-black text-black">Technologies</span>
          </h2>

          <p className="mx-auto mt-3.5 max-w-xl text-sm leading-relaxed text-zinc-600 sm:text-[15px]">
            My Full Stack JavaScript, MERN Stack, and mobile toolkit including React.js, Next.js, Node.js, Express.js, MongoDB, NestJS, Tailwind CSS, and Flutter for custom web apps and REST API development.
          </p>
        </header>

        {/* Main Tech Stack Dual-Marquee Box */}
        <div className="skills-marquee-wrapper relative mx-auto mt-10 max-w-[1220px]">
          {/* Floating "★ Tech Stack" Pill Straddling Top Border */}
          <div className="relative z-30 -mb-4 flex justify-center">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-black px-4 py-1.5 text-xs font-semibold text-white shadow-[0_6px_18px_rgba(0,0,0,0.2)]">
              <Star aria-hidden="true" className="h-3.5 w-3.5 fill-white text-white" />
              <span>Tech Stack</span>
            </span>
          </div>

          {/* Outer Rounded Card Container */}
          <div className="relative overflow-hidden rounded-[28px] sm:rounded-[34px] border border-slate-200/85 bg-white/85 pt-8 pb-6 shadow-[0_12px_40px_rgba(15,23,42,0.045)] backdrop-blur-sm sm:pt-9 sm:pb-7">
            {/* Soft Left & Right Edge Fade Masks */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-y-0 left-0 z-20 w-8 bg-gradient-to-r from-white via-white/85 to-transparent sm:w-14"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-y-0 right-0 z-20 w-8 bg-gradient-to-l from-white via-white/85 to-transparent sm:w-14"
            />

            {isLoading ? (
              <div className="space-y-3.5 px-4 py-2" aria-hidden="true">
                {[0, 1].map((row) => (
                  <div key={row} className="flex justify-center gap-3 overflow-hidden sm:gap-3.5">
                    {Array.from({ length: 9 }).map((_, idx) => (
                      <div
                        key={idx}
                        className="flex h-[94px] w-[94px] shrink-0 sm:h-[104px] sm:w-[106px] xl:h-[108px] xl:w-[112px] animate-pulse flex-col items-center justify-center gap-2.5 rounded-2xl border border-slate-200/70 bg-slate-50 p-3"
                      >
                        <div className="h-9 w-9 rounded-xl bg-slate-200" />
                        <div className="h-3 w-14 rounded bg-slate-200" />
                      </div>
                    ))}
                  </div>
                ))}
              </div>
            ) : skillsList.length === 0 ? (
              <div className="mx-4 rounded-2xl border border-dashed border-slate-200 bg-slate-50/60 p-10 text-center sm:mx-8">
                <span className="text-sm font-bold text-zinc-700">No Skills Found</span>
                <p className="mt-1 text-xs text-zinc-500">
                  Skills added in the Admin Panel will appear here automatically.
                </p>
              </div>
            ) : (
              <div className="space-y-2.5 sm:space-y-3">
                {/* Row 1: Smooth Left -> Right */}
                {renderMarqueeRow(
                  topRowSkills,
                  'ltr',
                  'Primary technical skills',
                  Math.max(26, topRowSkills.length * 2.7)
                )}

                {/* Row 2: Smooth Right -> Left */}
                {renderMarqueeRow(
                  bottomRowSkills,
                  'rtl',
                  'Additional technical skills and tools',
                  Math.max(28, bottomRowSkills.length * 2.9)
                )}
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
