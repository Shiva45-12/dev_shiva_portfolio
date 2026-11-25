'use client';

import React, { useState } from 'react';
import { ArrowRight, ExternalLink } from 'lucide-react';
import ecommerceImg from '../assets/project-ecommerce.jpg';
import collegeImg from '../assets/project-college.jpg';
import evImg from '../assets/project-ev.jpg';
import crmImg from '../assets/project-crm.jpg';
import pathologyImg from '../assets/project-pathology.jpg';
import consultancyImg from '../assets/project-consultancy.jpg';
import Reveal from './Reveal';

export default function Projects() {
  const allProjects = [
    {
      id: 1,
      title: 'E-Commerce Website',
      tech: 'React + Node.js',
      image: ecommerceImg,
      link: 'https://bookvardi.in/',
    },
    {
      id: 2,
      title: 'College ERP System',
      tech: 'React + Node.js',
      image: collegeImg,
      link: 'https://digicampuspro.com/',
    },
    {
      id: 3,
      title: 'Bharat EV Prime',
      tech: 'React + Next.js',
      image: evImg,
      link: 'https://ev-prime-admin-panel.vercel.app/',
    },
    {
      id: 4,
      title: 'CRM Dashboard',
      tech: 'React + Redux',
      image: crmImg,
      link: 'https://chaya-admin-panel.vercel.app/',
    },
    {
      id: 5,
      title: 'Pathology Management',
      tech: 'MERN Stack',
      image: pathologyImg,
      link: 'https://laboindia.com/',
    },
    {
      id: 6,
      title: 'KTR Consultants',
      tech: 'Full Stack',
      image: consultancyImg,
      link: 'http://ktrconsultants.in/',
    },
  ];

  return (
    <section
      id="projects"
      className="relative bg-white text-zinc-900 py-16 sm:py-20 lg:py-24 border-t border-slate-200/80 overflow-hidden"
    >
      {/* Subtle Ambient Radial Glows */}
      <div className="absolute top-1/4 left-10 w-[450px] h-[450px] bg-slate-100/70 rounded-full blur-[110px] pointer-events-none -z-10"></div>
      <div className="absolute bottom-10 right-10 w-[380px] h-[380px] bg-slate-100/50 rounded-full blur-[90px] pointer-events-none -z-10"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 xl:px-12 relative z-10">
        
        {/* Main 2-Column Responsive Layout: Left Info & Right Responsive Grid */}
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
                A collection of some of my recent work.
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
          {/* RIGHT: PROPER CLEAN RESPONSIVE PROJECTS GRID (No Horizontal Marquee) */}
          {/* ============================================================== */}
          <div className="flex-1 w-full">
            <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-4 sm:gap-5 lg:gap-6">
              {allProjects.map((project, index) => (
                <Reveal
                  key={project.id}
                  animation="fade-up"
                  delay={Math.min(index * 60, 360)}
                >
                  <a
                    href={project.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    title={`Open ${project.title} (${project.link})`}
                    className="group relative w-full rounded-[24px] sm:rounded-[28px] bg-white border border-slate-200/90 shadow-[0_4px_20px_rgba(0,0,0,0.05)] hover:shadow-[0_14px_35px_rgba(0,0,0,0.12)] hover:border-slate-300 p-3.5 sm:p-4 flex flex-col justify-between gap-3.5 transition-all duration-300 hover:-translate-y-1.5 cursor-pointer select-none"
                  >
                    {/* Thumbnail Image Container */}
                    <div className="w-full aspect-[16/10] sm:aspect-[16/9.5] rounded-2xl overflow-hidden bg-slate-100 border border-slate-100 relative">
                      <img
                        src={project.image?.src || project.image}
                        alt={project.title}
                        loading="lazy"
                        decoding="async"
                        className="w-full h-full object-cover object-top transition-transform duration-500 group-hover:scale-106"
                      />
                    </div>

                    {/* Bottom Info Bar */}
                    <div className="flex items-center justify-between gap-3 px-1 pt-0.5">
                      <div className="truncate text-left min-w-0">
                        <h3 className="text-sm sm:text-base font-bold text-zinc-900 group-hover:text-black tracking-tight truncate leading-snug">
                          {project.title}
                        </h3>
                        <p className="text-xs text-zinc-500 font-medium truncate mt-0.5">
                          {project.tech}
                        </p>
                      </div>

                      {/* Circular Action Arrow */}
                      <div className="w-8 h-8 sm:w-9 sm:h-9 rounded-full border border-slate-200 bg-white flex items-center justify-center text-zinc-800 shadow-xs group-hover:bg-black group-hover:text-white group-hover:border-black transition-all duration-300 shrink-0">
                        <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5" />
                      </div>
                    </div>
                  </a>
                </Reveal>
              ))}
            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
