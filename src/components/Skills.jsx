'use client';

import React, { useState } from 'react';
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
} from 'react-icons/si';
import { TbBrandVscode } from 'react-icons/tb';
import { ArrowRight } from 'lucide-react';
import Reveal from './Reveal';

export default function Skills() {
  const [showAll, setShowAll] = useState(false);

  const skillsList = [
    // Row 1 (Matching reference screenshot exactly)
    {
      name: 'React',
      color: '#00D8FF',
      icon: SiReact,
    },
    {
      name: 'JavaScript',
      isBadge: true,
      badgeText: 'JS',
      badgeBg: '#F7DF1E',
      badgeColor: '#000000',
    },
    {
      name: 'TypeScript',
      isBadge: true,
      badgeText: 'TS',
      badgeBg: '#3178C6',
      badgeColor: '#FFFFFF',
    },
    {
      name: 'Next.js',
      color: '#000000',
      icon: SiNextdotjs,
    },
    {
      name: 'Node.js',
      color: '#339933',
      icon: SiNodedotjs,
    },
    {
      name: 'Express.js',
      color: '#000000',
      icon: SiExpress,
    },
    // Row 2 (Matching reference screenshot exactly)
    {
      name: 'MongoDB',
      color: '#47A248',
      icon: SiMongodb,
    },
    {
      name: 'HTML5',
      color: '#E34F26',
      icon: SiHtml5,
    },
    {
      name: 'CSS3',
      customSvg: () => (
        <svg className="w-6 h-6" viewBox="0 0 24 24" fill="#1572B6">
          <path d="M1.5 0h21l-1.9 21.5L12 24l-8.6-2.5L1.5 0zm17.9 4.3H4.6l.4 4.5h13.9l-.5 5.5-6.4 1.8-6.4-1.8-.3-3.6h-3l.5 6.4 9.2 2.5 9.2-2.5 1.2-12.8z" />
        </svg>
      ),
    },
    {
      name: 'Tailwind CSS',
      color: '#06B6D4',
      icon: SiTailwindcss,
    },
    {
      name: 'Git',
      color: '#F05032',
      icon: SiGit,
    },
    {
      name: 'Redux',
      color: '#764ABC',
      icon: SiRedux,
    },
    // Row 3 (User requested skills: Flutter, NestJS, GitHub, Postman, VS Code, REST APIs)
    {
      name: 'Flutter',
      color: '#02569B',
      icon: SiFlutter,
    },
    {
      name: 'NestJS',
      color: '#E0234E',
      icon: SiNestjs,
    },
    {
      name: 'GitHub',
      color: '#181717',
      icon: SiGithub,
    },
    {
      name: 'Postman',
      color: '#FF6C37',
      icon: SiPostman,
    },
    {
      name: 'VS Code',
      color: '#007ACC',
      icon: TbBrandVscode,
    },
    {
      name: 'REST APIs',
      color: '#38BDF8',
      customSvg: () => (
        <svg className="w-6 h-6" viewBox="0 0 24 24" fill="none" stroke="#0284C7" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <rect x="2" y="2" width="20" height="8" rx="2" ry="2" />
          <rect x="2" y="14" width="20" height="8" rx="2" ry="2" />
          <line x1="6" y1="6" x2="6.01" y2="6" />
          <line x1="6" y1="18" x2="6.01" y2="18" />
        </svg>
      ),
    },
  ];

  // If showAll is false, we can either display the top 12 or all 18
  // Default to showing all 18 so Flutter and full tech stack are immediately visible!
  const displayedSkills = showAll ? skillsList : skillsList;

  return (
    <section
      id="skills"
      className="relative bg-white text-zinc-900 py-16 sm:py-20 lg:py-24 border-t border-slate-200/80 overflow-hidden"
    >
      {/* Subtle Ambient Radial Light */}
      <div className="absolute top-1/3 right-10 w-[450px] h-[450px] bg-slate-100/60 rounded-full blur-[110px] pointer-events-none -z-10"></div>
      <div className="absolute bottom-10 left-10 w-[350px] h-[350px] bg-slate-100/50 rounded-full blur-[90px] pointer-events-none -z-10"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 xl:px-12 relative z-10">
        
        {/* Main 2-Column Responsive Layout matching reference screenshot */}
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
              <h2 className="text-3xl sm:text-4xl lg:text-[44px] xl:text-[48px] font-black text-black tracking-tight leading-tight">
                My Skills
              </h2>
            </Reveal>

            {/* Subtitle Paragraph */}
            <Reveal animation="fade-up" delay={200}>
              <p className="text-xs sm:text-sm lg:text-[14px] text-zinc-600 leading-relaxed font-normal max-w-[260px]">
                Technologies and tools I work with to build amazing products.
              </p>
            </Reveal>

            {/* CTA Button */}
            <Reveal animation="fade-up" delay={250} className="pt-1 sm:pt-2">
              <a
                href="#projects"
                className="inline-flex items-center gap-2 px-6 py-2.5 sm:py-3 rounded-full text-xs sm:text-sm font-bold text-white bg-black hover:bg-zinc-800 shadow-[0_4px_16px_rgba(0,0,0,0.2)] hover:shadow-[0_6px_22px_rgba(0,0,0,0.3)] hover:-translate-y-0.5 active:scale-95 transition-all cursor-pointer group"
              >
                <span>View All Skills</span>
                <ArrowRight className="w-3.5 h-3.5 text-white group-hover:translate-x-1 transition-transform" />
              </a>
            </Reveal>

          </div>

          {/* ============================================================== */}
          {/* RIGHT: SKILLS CARDS GRID (6 Columns on Desktop) */}
          {/* ============================================================== */}
          <div className="flex-1 w-full">
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-3 sm:gap-3.5">
              {displayedSkills.map((skill, index) => {
                const Icon = skill.icon;
                return (
                  <Reveal
                    key={skill.name}
                    animation="zoom-in"
                    delay={Math.min(index * 40, 480)}
                    duration={600}
                  >
                    <div className="group relative rounded-2xl bg-white border border-slate-200/90 shadow-[0_3px_14px_rgba(0,0,0,0.04)] hover:shadow-[0_8px_25px_rgba(0,0,0,0.08)] hover:border-slate-300 px-3.5 py-3 sm:py-3.5 flex items-center gap-3 transition-all duration-300 hover:-translate-y-1 cursor-default select-none">
                      
                      {/* Tech Icon Container */}
                      <div className="w-6 h-6 sm:w-7 sm:h-7 flex items-center justify-center flex-shrink-0 transition-transform duration-300 group-hover:scale-110">
                        {skill.customSvg ? (
                          <skill.customSvg />
                        ) : skill.isBadge ? (
                          <div
                            className="w-6 h-6 rounded flex items-center justify-center font-black text-[11px] shadow-xs select-none"
                            style={{
                              backgroundColor: skill.badgeBg,
                              color: skill.badgeColor,
                            }}
                          >
                            {skill.badgeText}
                          </div>
                        ) : (
                          <Icon
                            className="w-5 h-5 sm:w-6 sm:h-6 drop-shadow-xs"
                            style={{ color: skill.color }}
                          />
                        )}
                      </div>

                      {/* Skill Name */}
                      <span className="text-xs sm:text-[13px] font-bold text-zinc-900 group-hover:text-black tracking-tight truncate">
                        {skill.name}
                      </span>

                    </div>
                  </Reveal>
                );
              })}
            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
