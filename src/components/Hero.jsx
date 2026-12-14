'use client';

import React from 'react';
import { ArrowRight, Download } from 'lucide-react';
import shivaImg from '../assets/shiva.png';
import heroLightBg from '../assets/hero-light-bg.jpg';

export default function Hero() {
  const [cvDownloadUrl, setCvDownloadUrl] = React.useState('/Shiva_Vishwakarma_Resume.pdf');

  React.useEffect(() => {
    const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5001/api';
    fetch(`${API_URL}/cv`)
      .then((r) => r.json())
      .then((d) => {
        if (d?.success && d.data) {
          if (d.data.cloudinaryUrl) {
            setCvDownloadUrl(d.data.cloudinaryUrl);
          } else if (d.data.fileUrl) {
            const base = API_URL.replace('/api', '');
            setCvDownloadUrl(`${base}${d.data.fileUrl}`);
          }
        }
      })
      .catch(() => {});
  }, []);

  const socials = [
    {
      name: 'GitHub',
      url: 'https://github.com/Shiva45-12',
      icon: () => (
        <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
          <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0024 12c0-6.63-5.37-12-12-12z" />
        </svg>
      ),
    },
    {
      name: 'LinkedIn',
      url: 'https://www.linkedin.com/in/shiva-vishwakarma-b13888308',
      icon: () => (
        <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
          <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z" />
        </svg>
      ),
    },
    {
      name: 'Instagram',
      url: 'https://www.instagram.com/ram__bhakt_shiva_vishwakarma45?psln=MWF4cGFhMTZ0cWJrdQ==',
      icon: () => (
        <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
          <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
        </svg>
      ),
    },
    {
      name: 'YouTube',
      url: 'https://www.youtube.com/@ShivaVishwakarma-45',
      icon: () => (
        <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
          <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C21.003 3.55 12 3.55 12 3.55s-9.003 0-9.376.495A3.016 3.016 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c.388.495 9.376.495 9.376.495s9.003 0 9.376-.495a3.016 3.016 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
        </svg>
      ),
    },
    {
      name: 'X',
      url: 'https://x.com/Shiva_45_12',
      icon: () => (
        <svg className="w-3.5 h-3.5 fill-current" viewBox="0 0 24 24">
          <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
        </svg>
      ),
    },
  ];

  return (
    <section
      id="home"
      className="relative min-h-[100svh] lg:h-[100svh] flex flex-col justify-center pt-20 sm:pt-24 lg:pt-20 pb-4 sm:pb-6 lg:pb-4 overflow-hidden bg-[#F6F7FA]"
    >
      {/* ============================================================== */}
      {/* 3D MINIMALIST LIGHT CLAYMORPHIC BACKGROUND ENVIRONMENT */}
      {/* ============================================================== */}
      <div className="absolute inset-0 z-0 pointer-events-none select-none overflow-hidden">
        {/* Photorealistic 3D Claymorphic Fluid Wave Backdrop */}
        <img
          src={heroLightBg?.src || heroLightBg}
          alt=""
          fetchPriority="high"
          loading="eager"
          className="w-full h-full object-cover object-center opacity-90 transition-opacity duration-300"
        />

        {/* Soft Ambient Claymorphic Shapes & Highlights */}
        <div className="absolute -top-24 -left-24 w-[400px] sm:w-[500px] h-[400px] sm:h-[500px] bg-gradient-to-br from-white via-white/80 to-slate-200/40 rounded-full blur-[90px] pointer-events-none"></div>
        <div className="absolute -bottom-28 right-1/4 w-[450px] sm:w-[550px] h-[450px] sm:h-[550px] bg-gradient-to-tl from-white via-slate-100/70 to-transparent rounded-full blur-[100px] pointer-events-none"></div>
      </div>

      {/* ============================================================== */}
      {/* MAIN HERO CONTENT - INSTANT 0ms RENDER WITHOUT DELAY */}
      {/* ============================================================== */}
      <div className="relative z-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 xl:px-12 w-full flex-1 flex flex-col justify-center">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-4 xl:gap-6 items-center lg:h-full">
          
          {/* ============================================================== */}
          {/* LEFT COLUMN: HERO HEADINGS, CTAS, SOCIALS (Cols 1-7) */}
          {/* ============================================================== */}
          <div className="lg:col-span-7 flex flex-col items-center lg:items-start text-center lg:text-left gap-3 sm:gap-4 lg:gap-3 xl:gap-3.5">
            
            {/* Status Badge: Available for Opportunities */}
            <div className="inline-flex items-center gap-2 px-3.5 py-1 sm:py-1.5 rounded-full bg-white/95 border border-slate-200/80 shadow-[0_2px_10px_rgba(0,0,0,0.05)] backdrop-blur-md">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500 shadow-[0_0_8px_#10b981]"></span>
              </span>
              <span className="text-xs font-semibold text-zinc-700 tracking-wide">
                Available for Opportunities
              </span>
            </div>

            {/* Main Hero Heading */}
            <div className="space-y-0.5">
              <p className="text-xl sm:text-2xl lg:text-2xl xl:text-3xl font-semibold text-zinc-800 tracking-tight">
  Hello, I'm
</p>
              <h1 className="text-3xl sm:text-5xl lg:text-[42px] xl:text-[54px] 2xl:text-[62px] font-black text-black tracking-tight leading-[1.08] whitespace-normal">
                Shiva Vishwakarma<span className="font-light text-zinc-950 animate-pulse ml-0.5">|</span>
              </h1>
            </div>

            {/* Subheading / Role with Accent Horizontal Line */}
            <div className="flex items-center gap-3 sm:gap-4">
              <span className="text-lg sm:text-xl lg:text-xl xl:text-2xl font-extrabold text-zinc-950 tracking-tight">
MERN Stack & Full Stack Developer              </span>
              <div className="h-[2px] w-14 sm:w-20 bg-zinc-300 rounded-full"></div>
            </div>

            {/* MOBILE ONLY: Shiva Portrait Cutout */}
            <div className="w-full lg:hidden my-2 flex justify-center">
              <div className="w-full max-w-[290px] xs:max-w-[320px] relative">
                <div className="relative w-full aspect-[4/5] flex items-end justify-center select-none">
                  <div className="absolute inset-x-4 bottom-3 top-8 rounded-full bg-gradient-to-b from-white/80 to-slate-200/50 -z-10 shadow-lg"></div>
                  <img
                    src={shivaImg?.src || shivaImg}
                    alt="Shiva Vishwakarma - Software Developer"
                    fetchPriority="high"
                    loading="eager"
                    className="w-auto h-[95%] object-contain drop-shadow-[0_12px_25px_rgba(0,0,0,0.18)]"
                  />
                  {/* Mobile Calligraphy Badge */}
                  <div className="absolute right-0 bottom-4 z-20 font-handwriting text-2xl text-zinc-950 font-bold leading-[1.1] rotate-[3deg] select-none text-right">
                    <p>Dream</p>
                    <p className="translate-x-1">Code</p>
                    <p className="translate-x-2">Build</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Short Bio */}
            <p className="text-xs sm:text-sm lg:text-[14px] xl:text-[15px] text-zinc-600 font-normal leading-relaxed max-w-lg lg:max-w-xl">
              Building responsive and scalable web applications using React, Next.js, Node.js, Express.js, MongoDB and Flutter. I enjoy turning ideas into user-friendly digital products.
            </p>

            {/* Dual Action Buttons */}
            <div className="flex flex-wrap items-center justify-center lg:justify-start gap-3 sm:gap-4 pt-1 sm:pt-2 w-full sm:w-auto">
              <a
                href="#projects"
                className="flex-1 sm:flex-initial inline-flex items-center justify-center gap-2.5 px-6 sm:px-7 py-3 sm:py-3.5 rounded-full text-xs sm:text-sm font-bold text-white bg-black hover:bg-zinc-800 shadow-[0_4px_16px_rgba(0,0,0,0.2)] hover:shadow-[0_6px_22px_rgba(0,0,0,0.3)] hover:-translate-y-0.5 active:scale-95 transition-all cursor-pointer group"
              >
                <span>Explore My Work</span>
                <ArrowRight className="w-3.5 h-3.5 text-white group-hover:translate-x-1 transition-transform" />
              </a>

              <a
                href={cvDownloadUrl}
                download="Shiva_Vishwakarma_Resume.pdf"
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 sm:flex-initial inline-flex items-center justify-center gap-2 px-5 sm:px-6 py-3 sm:py-3.5 rounded-full text-xs sm:text-sm font-bold text-zinc-900 bg-white hover:bg-zinc-50 border border-slate-200/90 shadow-[0_2px_12px_rgba(0,0,0,0.06)] hover:shadow-[0_4px_18px_rgba(0,0,0,0.1)] hover:-translate-y-0.5 active:scale-95 transition-all cursor-pointer group"
              >
                <span>Download CV</span>
                <Download className="w-3.5 h-3.5 text-zinc-800 group-hover:translate-y-0.5 transition-transform" />
              </a>
            </div>

            {/* Social Links Row (5 Round Pill Buttons) */}
            <div className="flex items-center justify-center lg:justify-start gap-2.5 sm:gap-3 pt-1 sm:pt-2 relative z-20">
              {socials.map((social) => (
                <a
                  key={social.name}
                  href={social.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={social.name}
                  title={social.name}
                  className="w-9 h-9 sm:w-10 sm:h-10 rounded-full bg-white shadow-[0_2px_10px_rgba(0,0,0,0.06)] border border-slate-200/80 hover:border-zinc-400 hover:shadow-[0_4px_14px_rgba(0,0,0,0.12)] flex items-center justify-center text-zinc-700 hover:text-black cursor-pointer transition-all duration-200 hover:-translate-y-0.5 hover:scale-105 active:scale-95"
                >
                  <social.icon />
                </a>
              ))}
            </div>

          </div>

          {/* ============================================================== */}
          {/* RIGHT COLUMN: SHIVA CUTOUT + DREAM CODE BUILD CALLIGRAPHY (Cols 8-12) */}
          {/* ============================================================== */}
          <div className="hidden lg:flex lg:col-span-5 relative items-end justify-center select-none lg:self-end lg:-translate-y-4 h-[420px] lg:h-[min(calc(100svh-2rem),44vw)] max-h-[calc(100svh-2rem)] pr-12 xl:pr-16">
            <div className="w-full h-full relative flex items-end justify-center">
              
              {/* Concentric Circular Orbit Arc Lines behind Shiva */}
              <div className="absolute right-1/2 translate-x-1/2 top-1/2 -translate-y-1/2 w-[420px] h-[420px] xl:w-[480px] xl:h-[480px] rounded-full border border-slate-300/60 pointer-events-none"></div>
              <div className="absolute right-1/2 translate-x-1/2 top-1/2 -translate-y-1/2 w-[310px] h-[310px] xl:w-[360px] xl:h-[360px] rounded-full border border-slate-300/40 pointer-events-none"></div>
              
              {/* Dot Matrix Grid on Top Right (4 rows x 6 cols) */}
              <div className="absolute right-2 top-2 z-10 grid grid-cols-6 gap-2 opacity-75 pointer-events-none">
                {Array.from({ length: 24 }).map((_, i) => (
                  <span key={i} className="w-1.5 h-1.5 rounded-full bg-slate-400/90"></span>
                ))}
              </div>

              {/* Shiva Cutout Photo */}
              <div className="relative z-20 w-full h-full flex items-end justify-center overflow-visible">
                <img
                  src={shivaImg?.src || shivaImg}
                  alt="Shiva Vishwakarma - Software Developer"
                  fetchPriority="high"
                  loading="eager"
                  className="w-auto h-full shrink-0 max-w-none object-contain lg:translate-y-6 drop-shadow-[0_16px_30px_rgba(0,0,0,0.18)] filter contrast-[1.03] transition-transform duration-700 ease-out hover:scale-[1.01]"
                />
              </div>

              {/* Hand-Drawn Calligraphy: Dream Code Build */}
              <div className="absolute right-[-2.2rem] xl:right-[-2.8rem] top-1/3 z-30 font-handwriting text-3xl xl:text-4xl 2xl:text-5xl text-zinc-950 font-bold leading-[1.1] rotate-[4deg] select-none text-left drop-shadow-xs pointer-events-none">
                <p className="tracking-wide">Dream</p>
                <p className="translate-x-2 tracking-wide">Code</p>
                <p className="translate-x-4 tracking-wide">Build</p>
              </div>

            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
