'use client';

import React from 'react';
import { ArrowRight, Check } from 'lucide-react';
import Reveal from './Reveal';

export default function Experience() {
  const experienceList = [
    {
      title: 'MERN Stack Developer',
      period: '2024 – Present',
      company: 'DigiCoder Technology Pvt. Ltd.',
      location: 'Lucknow, Uttar Pradesh',
      bullets: [
        'Developed and maintained web applications',
        'Worked on MERN Stack projects',
        'Collaborated with a skilled team',
      ],
    },
    {
      title: 'Summer Training',
      period: '2024',
      company: 'DigiCoder Technology Pvt. Ltd.',
      description: 'Worked on real-world projects',
    },
  ];

  const educationList = [
    {
      title: 'B.Tech (IT)',
      badge: '3rd Semester',
      institution: 'AKTU, Uttar Pradesh',
      status: 'Currently pursuing',
    },
    {
      title: 'Diploma in Computer Science Eng.',
      badge: '69%',
      institution: 'GPS Kanpur Dehat (2025)',
    },
    {
      title: '12th Janta Janardan Inter College (2022)',
      badge: '77%',
    },
    {
      title: '10th Janta Janardan Inter College (2020)',
      badge: '84%',
    },
  ];

  return (
    <section
      id="experience"
      className="relative bg-white text-zinc-900 py-16 sm:py-20 lg:py-24 border-t border-slate-200/80 overflow-hidden"
    >
      {/* Ambient background glows */}
      <div className="absolute top-1/3 left-10 w-[450px] h-[450px] bg-slate-100/60 rounded-full blur-[110px] pointer-events-none -z-10"></div>
      <div className="absolute bottom-10 right-10 w-[380px] h-[380px] bg-slate-100/50 rounded-full blur-[90px] pointer-events-none -z-10"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 xl:px-12 relative z-10">
        
        {/* Main 2-Column Responsive Layout: Work Experience (Left) & Education (Right) */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-12 xl:gap-16 items-start">
          
          {/* ============================================================== */}
          {/* LEFT COLUMN: WORK EXPERIENCE */}
          {/* ============================================================== */}
          <div className="flex flex-col sm:flex-row items-start gap-6 sm:gap-8 lg:gap-7 xl:gap-9">
            
            {/* Left Sub-column: Heading, Subtitle & Button */}
            <div className="flex flex-col items-start text-left sm:w-[170px] lg:w-[185px] xl:w-[200px] shrink-0">
              <Reveal animation="fade-up" delay={100}>
                <div className="w-8 h-[2px] bg-zinc-900 rounded-full mb-3"></div>
              </Reveal>

              <Reveal animation="fade-up" delay={150}>
                <h2 className="text-3xl sm:text-4xl lg:text-[38px] xl:text-[42px] font-black text-black tracking-tight leading-tight">
                  Work Experience
                </h2>
              </Reveal>

              <Reveal animation="fade-up" delay={200}>
                <p className="text-xs sm:text-sm text-zinc-600 leading-relaxed font-normal mt-2.5 max-w-[210px]">
                  My professional journey so far.
                </p>
              </Reveal>

              <Reveal animation="fade-up" delay={250} className="mt-5 sm:mt-6">
                <a
                  href="#contact"
                  className="inline-flex items-center gap-2 px-6 py-2.5 sm:py-3 rounded-full text-xs sm:text-sm font-bold text-white bg-black hover:bg-zinc-800 shadow-[0_4px_16px_rgba(0,0,0,0.2)] hover:shadow-[0_6px_22px_rgba(0,0,0,0.3)] hover:-translate-y-0.5 active:scale-95 transition-all cursor-pointer group"
                >
                  <span>View Details</span>
                  <ArrowRight className="w-3.5 h-3.5 text-white group-hover:translate-x-1 transition-transform" />
                </a>
              </Reveal>
            </div>

            {/* Right Sub-column: Timeline */}
            <div className="flex-1 w-full">
              <div className="relative pl-7 space-y-7 sm:space-y-8">
                
                {/* Vertical Timeline Line */}
                <div className="absolute left-[5.5px] top-2 bottom-2 w-[1.5px] bg-slate-200"></div>

                {experienceList.map((item, idx) => (
                  <Reveal
                    key={item.title}
                    animation="fade-up"
                    delay={200 + idx * 100}
                  >
                    <div className="relative group">
                      
                      {/* Black Timeline Dot with White Ring */}
                      <div className="absolute -left-[27px] top-1.5 w-3 h-3 rounded-full bg-black ring-4 ring-white shadow-xs group-hover:scale-125 transition-transform duration-300"></div>

                      {/* Header with Title and Period Badge */}
                      <div className="flex items-start justify-between gap-3">
                        <h3 className="text-sm sm:text-[15px] font-bold text-zinc-900 group-hover:text-black leading-snug">
                          {item.title}
                        </h3>
                        <span className="px-3 py-0.5 sm:py-1 rounded-full text-[11px] font-semibold bg-slate-100 text-slate-700 whitespace-nowrap shrink-0 shadow-2xs">
                          {item.period}
                        </span>
                      </div>

                      {/* Company & Location */}
                      <p className="text-xs sm:text-[13px] font-medium text-zinc-800 mt-1">
                        {item.company}
                      </p>
                      {item.location && (
                        <p className="text-xs text-zinc-500 font-normal mt-0.5">
                          {item.location}
                        </p>
                      )}

                      {/* Description */}
                      {item.description && (
                        <p className="text-xs text-zinc-600 font-normal mt-1.5">
                          {item.description}
                        </p>
                      )}

                      {/* Bullets with Checkmarks */}
                      {item.bullets && (
                        <div className="mt-2.5 space-y-1.5 text-xs text-zinc-700">
                          {item.bullets.map((bullet, bIdx) => (
                            <div key={bIdx} className="flex items-center gap-2">
                              <Check className="w-3.5 h-3.5 text-zinc-900 stroke-[2.5] shrink-0" />
                              <span>{bullet}</span>
                            </div>
                          ))}
                        </div>
                      )}

                    </div>
                  </Reveal>
                ))}

              </div>
            </div>

          </div>

          {/* ============================================================== */}
          {/* RIGHT COLUMN: EDUCATION */}
          {/* ============================================================== */}
          <div
            id="education"
            className="flex flex-col sm:flex-row items-start gap-6 sm:gap-8 lg:gap-7 xl:gap-9 scroll-mt-28"
          >
            
            {/* Left Sub-column: Heading, Subtitle & Button */}
            <div className="flex flex-col items-start text-left sm:w-[170px] lg:w-[185px] xl:w-[200px] shrink-0">
              <Reveal animation="fade-up" delay={100}>
                <div className="w-8 h-[2px] bg-zinc-900 rounded-full mb-3"></div>
              </Reveal>

              <Reveal animation="fade-up" delay={150}>
                <h2 className="text-3xl sm:text-4xl lg:text-[38px] xl:text-[42px] font-black text-black tracking-tight leading-tight">
                  Education
                </h2>
              </Reveal>

              <Reveal animation="fade-up" delay={200}>
                <p className="text-xs sm:text-sm text-zinc-600 leading-relaxed font-normal mt-2.5 max-w-[210px]">
                  My academic journey and qualifications.
                </p>
              </Reveal>

              <Reveal animation="fade-up" delay={250} className="mt-5 sm:mt-6">
                <a
                  href="#contact"
                  className="inline-flex items-center gap-2 px-6 py-2.5 sm:py-3 rounded-full text-xs sm:text-sm font-bold text-white bg-black hover:bg-zinc-800 shadow-[0_4px_16px_rgba(0,0,0,0.2)] hover:shadow-[0_6px_22px_rgba(0,0,0,0.3)] hover:-translate-y-0.5 active:scale-95 transition-all cursor-pointer group"
                >
                  <span>View Details</span>
                  <ArrowRight className="w-3.5 h-3.5 text-white group-hover:translate-x-1 transition-transform" />
                </a>
              </Reveal>
            </div>

            {/* Right Sub-column: Timeline */}
            <div className="flex-1 w-full">
              <div className="relative pl-7 space-y-6 sm:space-y-6.5">
                
                {/* Vertical Timeline Line */}
                <div className="absolute left-[5.5px] top-2 bottom-2 w-[1.5px] bg-slate-200"></div>

                {educationList.map((item, idx) => (
                  <Reveal
                    key={item.title}
                    animation="fade-up"
                    delay={200 + idx * 80}
                  >
                    <div className="relative group">
                      
                      {/* Black Timeline Dot with White Ring */}
                      <div className="absolute -left-[27px] top-1.5 w-3 h-3 rounded-full bg-black ring-4 ring-white shadow-xs group-hover:scale-125 transition-transform duration-300"></div>

                      {/* Header with Title and Percentage/Semester Badge */}
                      <div className="flex items-start justify-between gap-3">
                        <h3 className="text-sm sm:text-[15px] font-bold text-zinc-900 group-hover:text-black leading-snug">
                          {item.title}
                        </h3>
                        {item.badge && (
                          <span className="px-3 py-0.5 sm:py-1 rounded-full text-[11px] font-semibold bg-slate-100 text-slate-700 whitespace-nowrap shrink-0 shadow-2xs">
                            {item.badge}
                          </span>
                        )}
                      </div>

                      {/* Institution */}
                      {item.institution && (
                        <p className="text-xs text-zinc-600 font-medium mt-0.5">
                          {item.institution}
                        </p>
                      )}

                      {/* Status */}
                      {item.status && (
                        <p className="text-xs text-zinc-500 font-normal mt-0.5">
                          {item.status}
                        </p>
                      )}

                    </div>
                  </Reveal>
                ))}

              </div>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
}
