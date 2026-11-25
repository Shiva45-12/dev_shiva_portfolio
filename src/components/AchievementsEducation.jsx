'use client';

import React from 'react';
import trophyImg from '../assets/trophy-clean.png';
import Reveal from './Reveal';

export default function AchievementsEducation() {
  const educationList = [
    {
      degree: 'B.Tech (IT) – 3rd Semester (Ongoing)',
      institution: 'AKTU, Uttar Pradesh',
      dotColor: 'bg-white shadow-[0_0_10px_#ffffff]',
    },
    {
      degree: 'Diploma in Computer Science Engineering',
      institution: 'GPS Kanpur Dehat, UP – 69%',
      dotColor: 'bg-zinc-200 shadow-[0_0_8px_rgba(255,255,255,0.8)]',
    },
    {
      degree: '12th – Janta Janardan Inter College',
      institution: 'Bhurkura, Mirzapur – 77%',
      dotColor: 'bg-zinc-400',
    },
    {
      degree: '10th – Janta Janardan Inter College',
      institution: 'Bhurkura – 84%',
      dotColor: 'bg-zinc-600',
    },
  ];

  return (
    <section className="relative bg-[#06060a] text-white pt-20 pb-20 border-t border-white/10 overflow-hidden">
      
      {/* Ambient background glows */}
      <div className="absolute top-1/4 right-1/4 w-[500px] h-[500px] bg-white/[0.03] rounded-full blur-[140px] pointer-events-none -z-10 animate-pulse-glow"></div>
      <div className="absolute bottom-10 left-1/4 w-[450px] h-[450px] bg-white/[0.02] rounded-full blur-[130px] pointer-events-none -z-10"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Two Matching Rounded Cards Side by Side on Desktop */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 sm:gap-8 items-stretch">
          
          {/* Card 1: Achievements */}
          <Reveal animation="zoom-in" duration={750} className="h-full">
            <div
              id="achievements"
              className="h-full relative rounded-3xl sm:rounded-[36px] bg-[#0c0c12]/90 border border-white/15 shadow-[0_25px_60px_rgba(0,0,0,0.95)] p-6 sm:p-8 lg:p-9 flex flex-col sm:flex-row items-center justify-between gap-6 overflow-hidden group hover:shadow-[0_25px_70px_rgba(255,255,255,0.08)] hover:-translate-y-1 transition-all duration-300 backdrop-blur-xl"
            >
              {/* Subtle Inner Glow */}
              <div className="absolute top-0 right-0 w-44 h-44 bg-amber-500/[0.08] rounded-full blur-3xl pointer-events-none -z-10"></div>
              <div className="absolute bottom-0 left-0 w-44 h-44 bg-white/[0.03] rounded-full blur-3xl pointer-events-none -z-10"></div>

              {/* Left Content */}
              <div className="flex flex-col items-start text-left z-10 flex-1">
                
                {/* Pill Tag */}
                <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-white/[0.06] border border-white/20 shadow-sm backdrop-blur-md">
                  <span className="w-2.5 h-2.5 rounded-full bg-amber-400 shadow-[0_0_8px_rgba(251,191,36,0.8)]"></span>
                  <span className="text-xs sm:text-sm font-bold text-zinc-200 tracking-wide">
                    Achievements
                  </span>
                </div>

                {/* Title */}
                <h2 className="text-2xl sm:text-3xl lg:text-[34px] font-extrabold text-white tracking-tight leading-[1.2] mt-3 group-hover:text-zinc-200 transition-colors">
                  CoderWar 3.0 Winner
                </h2>

                {/* Description */}
                <p className="text-xs sm:text-sm text-zinc-400 leading-relaxed max-w-[290px] font-medium mt-2">
                  Secured 1st Position in CoderWar 3.0 Website Design Competition.
                </p>

              </div>

              {/* Right: 3D Golden Trophy on Podium with Laurel Wreath */}
              <div className="w-full sm:w-auto flex justify-center sm:justify-end z-10 flex-shrink-0">
                <div className="relative w-48 sm:w-52 md:w-56 aspect-[215/175] flex items-center justify-center transition-transform duration-700 ease-out group-hover:scale-108 group-hover:rotate-1">
                  <img
                    src={trophyImg?.src || trophyImg}
                    alt="CoderWar 3.0 Winner Trophy"
                    className="w-full h-full object-contain drop-shadow-[0_15px_30px_rgba(217,119,6,0.4)]"
                  />
                </div>
              </div>

            </div>
          </Reveal>

          {/* Card 2: Education */}
          <Reveal animation="zoom-in" delay={150} duration={750} className="h-full">
            <div
              id="education"
              className="h-full relative rounded-3xl sm:rounded-[36px] bg-[#0c0c12]/90 border border-white/15 shadow-[0_25px_60px_rgba(0,0,0,0.95)] p-6 sm:p-8 lg:p-9 flex flex-col items-start gap-4 overflow-hidden group hover:shadow-[0_25px_70px_rgba(255,255,255,0.08)] hover:-translate-y-1 transition-all duration-300 text-left backdrop-blur-xl"
            >
              {/* Subtle background ambience */}
              <div className="absolute right-0 top-0 bottom-0 w-32 bg-gradient-to-l from-white/[0.04] to-transparent pointer-events-none -z-10"></div>

              {/* Pill Tag */}
              <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-white/[0.06] border border-white/20 shadow-sm backdrop-blur-md">
                <span className="w-2.5 h-2.5 rounded-full bg-white shadow-[0_0_8px_#ffffff]"></span>
                <span className="text-xs sm:text-sm font-bold text-zinc-200 tracking-wide">
                  Education
                </span>
              </div>

              {/* Title */}
              <h2 className="text-2xl sm:text-3xl lg:text-[34px] font-extrabold text-white tracking-tight leading-[1.2] mt-1 group-hover:text-zinc-200 transition-colors">
                My Education Journey
              </h2>

              {/* Vertical Education Timeline */}
              <div className="relative pl-6 space-y-4 sm:space-y-4.5 pt-1 w-full">
                
                {/* Chrome Track Line */}
                <div className="absolute left-[7px] top-2.5 bottom-3.5 w-[2px] bg-gradient-to-b from-white via-zinc-400 to-zinc-700 rounded-full shadow-[0_0_8px_rgba(255,255,255,0.4)]"></div>

                {educationList.map((item, idx) => (
                  <div key={idx} className="relative group/item flex items-start gap-3">
                    
                    {/* Glowing Node Dot with dark border */}
                    <div
                      className={`absolute -left-[24px] top-1.5 w-3.5 h-3.5 rounded-full border-2 border-[#0c0c12] transition-transform duration-300 group-hover/item:scale-130 ${item.dotColor}`}
                    ></div>

                    <div>
                      <h3 className="text-xs sm:text-sm font-bold text-white leading-snug group-hover/item:text-zinc-200 transition-colors">
                        {item.degree}
                      </h3>
                      <p className="text-[11px] sm:text-xs text-zinc-400 font-medium mt-0.5">
                        {item.institution}
                      </p>
                    </div>
                  </div>
                ))}

              </div>

            </div>
          </Reveal>

        </div>

      </div>
    </section>
  );
}
