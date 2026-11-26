'use client';

import React, { useState, useEffect } from 'react';
import { Star, Quote, ShieldCheck, MapPin, Sparkles } from 'lucide-react';
import Reveal from './Reveal';

const AVATAR_COLORS = [
  'bg-slate-900 text-white',
  'bg-blue-600 text-white',
  'bg-indigo-600 text-white',
  'bg-emerald-600 text-white',
  'bg-purple-600 text-white',
  'bg-amber-600 text-white',
  'bg-rose-600 text-white',
  'bg-teal-600 text-white',
  'bg-cyan-700 text-white',
  'bg-sky-600 text-white',
];

export default function Testimonials() {
  const [testimonialsList, setTestimonialsList] = useState([]);
  const [isLoading, setIsLoading] = useState(true);

  // Fetch live testimonials dynamically from backend API
  useEffect(() => {
    const fetchTestimonials = async () => {
      setIsLoading(true);
      const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5001/api';
      try {
        let res;
        try {
          res = await fetch(`${API_URL}/testimonials`);
        } catch {
          res = await fetch('http://localhost:5000/api/testimonials');
        }

        if (res.ok) {
          const data = await res.json();
          if (data?.data && Array.isArray(data.data)) {
            const activeOnly = data.data.filter((t) => t.status !== 'Hidden');
            setTestimonialsList(activeOnly);
          } else {
            setTestimonialsList([]);
          }
        } else {
          setTestimonialsList([]);
        }
      } catch (err) {
        console.warn('[Testimonials API] Offline or unavailable:', err);
        setTestimonialsList([]);
      } finally {
        setIsLoading(false);
      }
    };

    fetchTestimonials();
  }, []);

  // Helper to resolve avatar URL cleanly
  const resolveAvatar = (item) => {
    const avatar = item.cloudinaryAvatar || item.avatar || item.localAvatar;
    if (!avatar) return null;
    if (avatar.startsWith('http://') || avatar.startsWith('https://')) return avatar;
    if (avatar.startsWith('/uploads')) {
      const backendBase = process.env.NEXT_PUBLIC_API_URL?.replace('/api', '') || 'http://localhost:5001';
      return `${backendBase}${avatar}`;
    }
    return avatar;
  };

  // Duplicate items for infinite seamless continuous loop
  const marqueeItems =
    testimonialsList.length > 0
      ? [...testimonialsList, ...testimonialsList, ...testimonialsList]
      : [];

  return (
    <section
      id="testimonials"
      className="relative bg-white text-zinc-900 py-20 sm:py-24 lg:py-28 border-t border-slate-200/80 overflow-hidden"
    >
      {/* Subtle Ambient Radial Glows */}
      <div className="absolute top-1/3 left-1/4 w-[500px] h-[500px] bg-slate-100/70 rounded-full blur-[120px] pointer-events-none -z-10"></div>
      <div className="absolute bottom-10 right-10 w-[420px] h-[420px] bg-slate-100/50 rounded-full blur-[100px] pointer-events-none -z-10"></div>

      {/* Top Header Section */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-12 sm:mb-16">
        <div className="flex flex-col items-center text-center max-w-2xl mx-auto">
          <Reveal animation="fade-up" delay={50}>
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-slate-100 border border-slate-200/80 text-xs font-bold text-zinc-800 mb-3 shadow-2xs">
              <Sparkles className="w-3.5 h-3.5 text-amber-500" />
              <span>Client Endorsements</span>
            </div>
          </Reveal>

          <Reveal animation="fade-up" delay={100}>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-black tracking-tight leading-tight">
              What Clients Say
            </h2>
          </Reveal>

          <Reveal animation="fade-up" delay={150}>
            <p className="text-xs sm:text-sm lg:text-base text-zinc-600 leading-relaxed font-normal mt-2.5">
              Honest feedback from Indian startup founders, engineering heads, and business leaders I&apos;ve collaborated with.
            </p>
          </Reveal>
        </div>
      </div>

      {/* Main Continuous Auto-Scroll Carousel */}
      {isLoading ? (
        // Loading Skeleton
        <div className="max-w-7xl mx-auto px-4 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {[1, 2, 3].map((n) => (
            <div
              key={n}
              className="bg-slate-50 border border-slate-200/60 rounded-3xl p-6 flex flex-col gap-4 animate-pulse"
            >
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-full bg-slate-200"></div>
                <div className="space-y-2">
                  <div className="h-4 w-28 bg-slate-200 rounded"></div>
                  <div className="h-3 w-36 bg-slate-200/80 rounded"></div>
                </div>
              </div>
              <div className="h-16 bg-slate-200/60 rounded-xl"></div>
            </div>
          ))}
        </div>
      ) : testimonialsList.length === 0 ? (
        // Clean Empty State
        <div className="max-w-md mx-auto text-center p-10 bg-slate-50 border border-dashed border-slate-200 rounded-3xl">
          <Quote className="w-8 h-8 text-slate-300 mx-auto mb-2" />
          <p className="text-sm font-bold text-zinc-700">No Testimonials Yet</p>
          <p className="text-xs text-zinc-500 mt-1">Client reviews will appear here once added in Admin Panel.</p>
        </div>
      ) : (
        // Continuous Seamless Marquee Container
        <div className="relative w-full overflow-hidden select-none py-2 group">
          {/* Gradient Edge Masks for Smooth Fade */}
          <div className="absolute left-0 top-0 bottom-0 w-16 sm:w-28 bg-gradient-to-r from-white via-white/80 to-transparent z-20 pointer-events-none"></div>
          <div className="absolute right-0 top-0 bottom-0 w-16 sm:w-28 bg-gradient-to-l from-white via-white/80 to-transparent z-20 pointer-events-none"></div>

          {/* Marquee Track (Smooth Infinite Continuous Scroll, Pauses on Hover) */}
          <div
            className="flex items-stretch gap-5 sm:gap-6 w-max animate-marquee group-hover:[animation-play-state:paused]"
            style={{
              animation: 'marquee 45s linear infinite',
            }}
          >
            {marqueeItems.map((item, idx) => {
              const displayName = item.name || item.clientName || 'Client';
              const initials = displayName
                .split(' ')
                .map((n) => n[0])
                .join('')
                .slice(0, 2)
                .toUpperCase();
              const avatarColor = AVATAR_COLORS[idx % AVATAR_COLORS.length];
              const avatarUrl = resolveAvatar(item);

              return (
                <div
                  key={`${item._id || item.id || idx}-${idx}`}
                  className="w-[320px] sm:w-[380px] lg:w-[420px] flex-shrink-0 bg-white rounded-[26px] p-6 sm:p-7 border border-slate-200/90 shadow-[0_4px_24px_rgba(0,0,0,0.04)] hover:shadow-[0_12px_36px_rgba(0,0,0,0.08)] hover:border-slate-300 flex flex-col justify-between gap-5 transition-all duration-300 hover:-translate-y-1"
                >
                  <div className="space-y-4">
                    {/* Top Row: Stars + Quote Icon */}
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-1 text-amber-400">
                        {[...Array(item.rating || 5)].map((_, i) => (
                          <Star key={i} className="w-4 h-4 fill-amber-400 text-amber-400" />
                        ))}
                      </div>
                      <div className="w-8 h-8 rounded-full bg-slate-50 border border-slate-100 flex items-center justify-center text-slate-400">
                        <Quote className="w-3.5 h-3.5 rotate-180" />
                      </div>
                    </div>

                    {/* Testimonial Quote */}
                    <p className="text-xs sm:text-[14px] text-zinc-700 leading-relaxed font-normal italic">
                      &ldquo;{item.feedback}&rdquo;
                    </p>
                  </div>

                  {/* Client Info Footer */}
                  <div className="pt-4 border-t border-slate-100 flex items-center justify-between gap-3">
                    <div className="flex items-center gap-3 min-w-0">
                      {avatarUrl ? (
                        <img
                          src={avatarUrl}
                          alt={displayName}
                          className="w-11 h-11 rounded-full object-cover border border-slate-200 shadow-2xs shrink-0"
                          onError={(e) => {
                            e.currentTarget.style.display = 'none';
                          }}
                        />
                      ) : (
                        <div
                          className={`w-11 h-11 rounded-full ${avatarColor} font-bold text-xs flex items-center justify-center shadow-2xs shrink-0 select-none`}
                        >
                          {initials}
                        </div>
                      )}

                      <div className="min-w-0 text-left">
                        <h4 className="text-sm font-bold text-zinc-900 truncate">
                          {displayName}
                        </h4>
                        <p className="text-xs text-zinc-500 font-medium truncate">
                          {item.role} {item.company ? `• ${item.company}` : ''}
                        </p>
                      </div>
                    </div>

                    {/* Verified Location Badge */}
                    {item.location && (
                      <div className="hidden sm:inline-flex items-center gap-1 text-[11px] font-semibold text-slate-500 bg-slate-50 border border-slate-200/80 px-2.5 py-1 rounded-full shrink-0">
                        <MapPin className="w-3 h-3 text-slate-400" />
                        <span className="truncate max-w-[100px]">{item.location.split(',')[0]}</span>
                      </div>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}
    </section>
  );
}
