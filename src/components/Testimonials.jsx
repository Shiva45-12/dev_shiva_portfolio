'use client';
/* global process */

import { useState, useEffect } from 'react';
import { Star, Quote, MapPin, Sparkles, Pause, Play } from 'lucide-react';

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

export default function Testimonials({ initialTestimonials }) {
  const hasInitialTestimonials = Array.isArray(initialTestimonials);
  const [testimonialsList, setTestimonialsList] = useState(initialTestimonials || []);
  const [isLoading, setIsLoading] = useState(!hasInitialTestimonials);
  const [isPaused, setIsPaused] = useState(false);

  // Fetch live testimonials dynamically from backend API
  useEffect(() => {
    if (hasInitialTestimonials) return;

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
  }, [hasInitialTestimonials]);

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

  const renderTestimonialCard = (item, index, keyPrefix = 'card') => {
    const displayName = item.name || item.clientName || 'Client';
    const initials = displayName
      .trim()
      .split(/\s+/)
      .map((part) => part[0])
      .join('')
      .slice(0, 2)
      .toUpperCase();
    const avatarColor = AVATAR_COLORS[index % AVATAR_COLORS.length];
    const avatarUrl = resolveAvatar(item);
    const numericRating = Number(item.rating);
    const rating =
      Number.isFinite(numericRating) && numericRating >= 1 && numericRating <= 5
        ? numericRating
        : null;
    const ratingDisplay = rating === null ? '' : `${rating}`;
    const authorDetails = [item.role, item.company].filter(Boolean).join(' · ');

    return (
      <li
        key={`${keyPrefix}-${item._id || item.id || displayName}-${index}`}
        className="w-[300px] shrink-0 sm:w-[360px] lg:w-[390px]"
      >
        <figure className="group relative flex h-full min-h-[270px] flex-col overflow-hidden rounded-3xl border border-slate-200/90 bg-white p-5 shadow-[0_5px_24px_rgba(15,23,42,0.045)] transition-all duration-300 hover:-translate-y-1 hover:border-slate-300 hover:shadow-[0_16px_38px_rgba(15,23,42,0.1)] sm:p-6">
          <div className="flex items-center justify-between gap-4">
            {rating ? (
              <div
                role="img"
                aria-label={`${ratingDisplay} out of 5 stars`}
                className="flex items-center gap-1 text-amber-500"
              >
                {Array.from({ length: Math.floor(rating) }, (_, starIndex) => (
                  <Star
                    key={starIndex}
                    aria-hidden="true"
                    className="h-4 w-4 fill-current"
                  />
                ))}
                <span aria-hidden="true" className="ml-1 text-xs font-semibold">
                  {ratingDisplay}/5
                </span>
              </div>
            ) : (
              <span className="text-xs font-semibold text-slate-500">Client feedback</span>
            )}
            <span
              aria-hidden="true"
              className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-slate-50 text-slate-400 transition-colors group-hover:bg-zinc-900 group-hover:text-white"
            >
              <Quote className="h-4 w-4" />
            </span>
          </div>

          <blockquote className="mt-5 flex-1">
            <p className="text-sm leading-7 text-zinc-700 sm:text-[15px]">
              {item.feedback}
            </p>
          </blockquote>

          <figcaption className="mt-6 flex items-center justify-between gap-3 border-t border-slate-100 pt-4">
            <div className="flex min-w-0 items-center gap-3">
              <span
                aria-hidden="true"
                className={`relative flex h-11 w-11 shrink-0 items-center justify-center overflow-hidden rounded-full border border-slate-200 text-xs font-bold shadow-sm ${avatarColor}`}
              >
                {initials}
                {avatarUrl && (
                  <img
                    src={avatarUrl}
                    alt=""
                    loading="lazy"
                    decoding="async"
                    width="44"
                    height="44"
                    className="absolute inset-0 h-full w-full object-cover"
                    onError={(event) => event.currentTarget.remove()}
                  />
                )}
              </span>

              <div className="min-w-0">
                <cite className="block truncate text-sm font-bold not-italic text-zinc-900">
                  {displayName}
                </cite>
                {authorDetails && (
                  <p className="mt-0.5 truncate text-xs font-medium text-slate-500">
                    {authorDetails}
                  </p>
                )}
              </div>
            </div>

            {item.location && (
              <span className="hidden shrink-0 items-center gap-1.5 rounded-full bg-slate-50 px-2.5 py-1 text-[11px] font-semibold text-slate-500 sm:inline-flex">
                <MapPin aria-hidden="true" className="h-3 w-3" />
                <span className="max-w-24 truncate">{item.location.split(',')[0]}</span>
              </span>
            )}
          </figcaption>
        </figure>
      </li>
    );
  };

  // Ensure each half of the infinite loop is wide enough for large screens
  const baseRepeatCount =
    testimonialsList.length > 0 && testimonialsList.length < 4
      ? Math.ceil(4 / testimonialsList.length)
      : 1;
  const halfTrackItems = Array.from({ length: baseRepeatCount }, () => testimonialsList).flat();
  const marqueeDurationSeconds = Math.max(24, halfTrackItems.length * 6);

  return (
    <section
      id="testimonials"
      aria-labelledby="testimonials-heading"
      className="relative overflow-hidden border-t border-slate-200/80 bg-white py-16 text-zinc-900 sm:py-20 lg:py-24"
    >
      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <header className="mx-auto mb-10 max-w-3xl text-center sm:mb-12">
          <div className="mb-3 inline-flex items-center gap-2 rounded-full border border-slate-200 bg-slate-50 px-3.5 py-1.5 text-xs font-bold text-zinc-800">
            <Sparkles aria-hidden="true" className="h-3.5 w-3.5 text-amber-500" />
            <span>Client Feedback</span>
          </div>

          <h2
            id="testimonials-heading"
            className="text-3xl font-black leading-tight tracking-tight text-black sm:text-4xl lg:text-5xl"
          >
            What Clients Say
          </h2>

          <p className="mx-auto mt-3 max-w-2xl text-sm leading-relaxed text-zinc-600 sm:text-base">
            Feedback shared by clients after working together on websites, full-stack platforms, and software projects.
          </p>
        </header>
      </div>

      <div className="relative z-10 mx-auto max-w-[1440px]">
        {isLoading ? (
          <div
            aria-hidden="true"
            className="mx-auto grid max-w-7xl grid-cols-1 gap-5 px-4 sm:grid-cols-2 sm:px-6 lg:px-8 xl:grid-cols-3 sm:gap-6"
          >
            {[1, 2, 3].map((n) => (
              <div
                key={n}
                className="flex min-h-64 animate-pulse flex-col gap-5 rounded-3xl border border-slate-200/80 bg-white p-6"
              >
                <div className="flex items-center gap-3">
                  <div className="h-12 w-12 rounded-full bg-slate-200" />
                  <div className="space-y-2">
                    <div className="h-4 w-28 rounded bg-slate-200" />
                    <div className="h-3 w-36 rounded bg-slate-200/80" />
                  </div>
                </div>
                <div className="h-20 rounded-xl bg-slate-200/60" />
              </div>
            ))}
          </div>
        ) : testimonialsList.length === 0 ? (
          <div className="mx-auto max-w-md px-4">
            <div className="rounded-3xl border border-dashed border-slate-200 bg-slate-50 p-10 text-center">
              <Quote aria-hidden="true" className="mx-auto mb-3 h-8 w-8 text-slate-300" />
              <h3 className="text-sm font-bold text-zinc-800">No testimonials yet</h3>
              <p className="mt-1 text-xs leading-relaxed text-slate-500">
                Client feedback will appear here when it is added in the admin panel.
              </p>
            </div>
          </div>
        ) : testimonialsList.length === 1 ? (
          <ul
            aria-label="Client testimonials"
            className="mx-auto flex max-w-7xl justify-center px-4 sm:px-6 lg:px-8"
          >
            {renderTestimonialCard(testimonialsList[0], 0, 'single')}
          </ul>
        ) : (
          <div className="testimonials-marquee-wrapper relative">
            {/* Soft Left & Right Edge Fade Masks */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-y-0 left-0 z-20 w-10 bg-gradient-to-r from-white via-white/85 to-transparent sm:w-20 lg:w-28"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-y-0 right-0 z-20 w-10 bg-gradient-to-l from-white via-white/85 to-transparent sm:w-20 lg:w-28"
            />

            <div className="overflow-hidden py-3">
              <div
                className="testimonials-marquee-track"
                data-paused={isPaused ? 'true' : 'false'}
                style={{ '--marquee-duration': `${marqueeDurationSeconds}s` }}
              >
                {/* Half 1: Primary accessible track (+ visual padding if < 4 items) */}
                <div className="flex shrink-0 items-stretch">
                  <ul
                    aria-label="Client testimonials"
                    className="flex shrink-0 items-stretch gap-5 pr-5 sm:gap-6 sm:pr-6"
                  >
                    {testimonialsList.map((item, index) =>
                      renderTestimonialCard(item, index, 'primary')
                    )}
                  </ul>
                  {baseRepeatCount > 1 && (
                    <ul
                      aria-hidden="true"
                      className="flex shrink-0 items-stretch gap-5 pr-5 sm:gap-6 sm:pr-6"
                    >
                      {Array.from({ length: baseRepeatCount - 1 }, (_, repIndex) =>
                        testimonialsList.map((item, index) =>
                          renderTestimonialCard(item, index, `primary-pad-${repIndex}`)
                        )
                      )}
                    </ul>
                  )}
                </div>

                {/* Half 2: Seamless duplicate track for continuous loop */}
                <ul
                  aria-hidden="true"
                  className="flex shrink-0 items-stretch gap-5 pr-5 sm:gap-6 sm:pr-6"
                >
                  {halfTrackItems.map((item, index) =>
                    renderTestimonialCard(item, index, 'clone')
                  )}
                </ul>
              </div>
            </div>

            {/* Subtle Pause / Resume Control */}
            <div className="mt-4 flex justify-center px-4">
              <button
                type="button"
                onClick={() => setIsPaused((prev) => !prev)}
                aria-pressed={isPaused}
                className="inline-flex items-center gap-1.5 rounded-full border border-slate-200 bg-slate-50/90 px-3.5 py-1.5 text-xs font-semibold text-zinc-700 shadow-2xs transition-colors hover:border-slate-300 hover:bg-white hover:text-black cursor-pointer"
              >
                {isPaused ? (
                  <>
                    <Play aria-hidden="true" className="h-3 w-3 fill-current" />
                    <span>Resume Scroll</span>
                  </>
                ) : (
                  <>
                    <Pause aria-hidden="true" className="h-3 w-3" />
                    <span>Pause Scroll</span>
                  </>
                )}
              </button>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
