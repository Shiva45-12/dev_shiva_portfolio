'use client';

import { useState } from 'react';
import Image from 'next/image';
import {
  Award,
  BookOpen,
  CalendarDays,
  ChevronRight,
  GraduationCap,
  MapPin,
  ScrollText,
  Star,
  Target,
  Trophy,
} from 'lucide-react';

const EDUCATION_ITEMS = [
  {
    id: 'btech',
    shortName: 'AKTU',
    fullInstitution: 'Dr. A.P.J. Abdul Kalam Technical University',
    title: 'B.Tech in Information Technology',
    institutionLocation: 'AKTU, Uttar Pradesh',
    campusLocation: 'Uttar Pradesh, India',
    description:
      'Currently pursuing B.Tech in IT with a focus on Computer Networks, Cyber Security and Web Technologies.',
    badge: 'Pursuing',
    isPursuing: true,
    period: '3rd Semester',
    image: '/assets/education/btech-college.jpg',
    imageAlt: 'B.Tech Engineering College campus building under AKTU, Uttar Pradesh',
    imagePosition: 'object-center',
    nodeType: 'btech',
    emblemColors: { ring: '#DC2626', accent: '#F59E0B', text: 'AKTU' },
  },
  {
    id: 'diploma',
    shortName: 'GPS Kanpur Dehat',
    fullInstitution: 'Government Polytechnic Sikandra, Kanpur Dehat',
    title: 'Diploma in Computer Science & Engineering',
    institutionLocation: 'GPS Kanpur Dehat, Uttar Pradesh',
    campusLocation: 'Sikandra, Kanpur Dehat',
    description: 'Completed Diploma in CSE with a 69% score.',
    badge: '69%',
    isPursuing: false,
    period: '2025',
    image: '/assets/education/diploma-college.jpg',
    imageAlt: 'Government Polytechnic Sikandra, Kanpur Dehat campus building',
    imagePosition: 'object-center',
    nodeType: 'diploma',
    emblemColors: { ring: '#1D4ED8', accent: '#0EA5E9', text: 'GPS' },
  },
  {
    id: 'inter',
    shortName: 'Janta Janardan Inter College',
    fullInstitution: 'Janta Janardan Inter College, Bhurkura Mirzapur',
    title: 'Intermediate (12th)',
    institutionLocation: 'Janta Janardan Inter College, Bhurkura Mirzapur',
    campusLocation: 'Bhurkura, Mirzapur',
    description: 'Completed 12th with a 77% score.',
    badge: '77%',
    isPursuing: false,
    period: '2022',
    image: '/assets/education/inter-college.jpg',
    imageAlt: 'Janta Janardan Inter College gate and campus in Bhurkura, Mirzapur',
    imagePosition: 'object-[center_35%]',
    nodeType: '12th',
    emblemColors: { ring: '#059669', accent: '#10B981', text: 'JJIC' },
  },
  {
    id: 'highschool',
    shortName: 'Janta Janardan Inter College',
    fullInstitution: 'Janta Janardan Inter College, Bhurkura Mirzapur',
    title: 'High School (10th)',
    institutionLocation: 'Janta Janardan Inter College, Bhurkura',
    campusLocation: 'Bhurkura, Mirzapur',
    description: 'Completed 10th with an 84% score.',
    badge: '84%',
    isPursuing: false,
    period: '2020',
    image: '/assets/education/inter-college.jpg',
    imageAlt: 'Janta Janardan Inter College campus in Bhurkura, Mirzapur',
    imagePosition: 'object-[center_35%]',
    nodeType: '10th',
    emblemColors: { ring: '#0F172A', accent: '#475569', text: 'JJIC' },
  },
];

const EDUCATION_STATS = [
  { icon: Trophy, value: '3+', label: 'Educational Level' },
  { icon: BookOpen, value: '69%', label: 'Diploma Score' },
  { icon: Star, value: '77%', label: '12th Score' },
  { icon: Target, value: '84%', label: '10th Score' },
];

function InstitutionCrest({ colors }) {
  return (
    <div
      aria-hidden="true"
      className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border-2 bg-white shadow-sm"
      style={{ borderColor: colors.ring }}
    >
      <div
        className="flex h-8 w-8 items-center justify-center rounded-full border text-[9px] font-black tracking-tight"
        style={{ borderColor: colors.accent, color: colors.ring }}
      >
        {colors.text}
      </div>
    </div>
  );
}

export default function Education() {
  const [selectedIndex, setSelectedIndex] = useState(0);
  const activeItem = EDUCATION_ITEMS[selectedIndex] || EDUCATION_ITEMS[0];

  const handleNextCollege = () => {
    setSelectedIndex((prev) => (prev + 1) % EDUCATION_ITEMS.length);
  };

  const renderTimelineNode = (nodeType, isActive) => {
    const baseCircle = isActive
      ? 'bg-black text-white border-black ring-4 ring-slate-200/80'
      : 'bg-white text-zinc-800 border-slate-200/90 group-hover:border-slate-300';

    if (nodeType === 'btech') {
      return (
        <span
          aria-hidden="true"
          className={`flex h-10 w-10 items-center justify-center rounded-full border shadow-sm transition-all ${baseCircle}`}
        >
          <GraduationCap className="h-4 w-4" />
        </span>
      );
    }
    if (nodeType === 'diploma') {
      return (
        <span
          aria-hidden="true"
          className={`flex h-10 w-10 items-center justify-center rounded-full border shadow-sm transition-all ${baseCircle}`}
        >
          <ScrollText className="h-4 w-4" />
        </span>
      );
    }
    return (
      <span
        aria-hidden="true"
        className={`flex h-10 w-10 items-center justify-center rounded-full border text-[10px] font-black tracking-tight shadow-sm transition-all ${baseCircle}`}
      >
        {nodeType}
      </span>
    );
  };

  return (
    <section
      id="education"
      aria-labelledby="education-heading"
      className="scroll-mt-24 relative overflow-hidden border-t border-slate-200/80 bg-[#fcfcfd] py-16 text-zinc-900 sm:py-20 lg:py-24"
    >
      {/* Subtle Ambient Light Curved Shapes */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 -left-24 h-80 w-80 rounded-full bg-gradient-to-br from-slate-200/45 via-slate-100/25 to-transparent blur-2xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-20 -right-20 h-96 w-96 rounded-full bg-gradient-to-bl from-slate-200/40 via-slate-100/20 to-transparent blur-2xl"
      />

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Centered Header */}
        <header className="mx-auto max-w-2xl text-center">
          <div className="mb-3.5 inline-flex items-center gap-2 rounded-full border border-slate-200/90 bg-white px-4 py-1.5 text-xs font-semibold text-zinc-800 shadow-2xs">
            <GraduationCap aria-hidden="true" className="h-3.5 w-3.5 text-zinc-900" />
            <span>My Education</span>
          </div>

          <h2
            id="education-heading"
            className="text-3xl font-black tracking-tight text-black sm:text-4xl lg:text-[46px] lg:leading-[1.12]"
          >
            Education &amp; Qualifications
          </h2>

          <p className="mt-2.5 text-sm leading-relaxed text-zinc-600 sm:text-base">
            My academic journey and educational background.
          </p>

          <div aria-hidden="true" className="mt-4 flex justify-center">
            <span className="h-1.5 w-1.5 rounded-full bg-zinc-900" />
          </div>
        </header>

        {/* Main 2-Column Interactive Showcase */}
        <div className="mt-10 grid grid-cols-1 items-center gap-10 lg:mt-12 lg:grid-cols-12 lg:gap-9">
          {/* LEFT COLUMN: Interactive Campus Photo Showcase + Bottom 4-Stat Strip */}
          <div className="lg:col-span-5">
            <div className="relative mx-auto max-w-lg lg:max-w-none">
              {/* Top-Left Floating Institution Card */}
              <div className="relative z-20 -mb-6 ml-3 inline-flex max-w-[88%] items-center gap-3 rounded-2xl border border-slate-200/90 bg-white px-3.5 py-2.5 shadow-[0_10px_30px_rgba(15,23,42,0.1)] sm:ml-4 sm:px-4 sm:py-3">
                <InstitutionCrest colors={activeItem.emblemColors} />
                <div className="min-w-0">
                  <p className="truncate text-sm font-extrabold tracking-tight text-black sm:text-[15px]">
                    {activeItem.shortName}
                  </p>
                  <p className="truncate text-[11px] font-medium text-slate-600">
                    {activeItem.fullInstitution}
                  </p>
                </div>
              </div>

              {/* Campus Photo Frame (preloaded smooth cross-fade on click) */}
              <div className="relative overflow-hidden rounded-[28px] border border-slate-200/90 bg-slate-100 shadow-[0_20px_48px_rgba(15,23,42,0.1)]">
                <div className="relative aspect-[16/11] w-full overflow-hidden">
                  {EDUCATION_ITEMS.map((item, idx) => {
                    const isCurrent = idx === selectedIndex;
                    return (
                      <Image
                        key={item.id}
                        src={item.image}
                        alt={item.imageAlt}
                        fill
                        sizes="(max-width: 1024px) 100vw, 480px"
                        quality={82}
                        aria-hidden={!isCurrent}
                        className={`object-cover transition-all duration-500 ${item.imagePosition} ${
                          isCurrent ? 'opacity-100 scale-100 z-10' : 'opacity-0 scale-[1.02] z-0 pointer-events-none'
                        }`}
                      />
                    );
                  })}
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 z-20 bg-gradient-to-t from-black/20 via-transparent to-transparent"
                  />
                </div>
              </div>

              {/* Bottom-Left Floating Location Pill + Next Campus Button */}
              <div className="relative z-20 -mt-5 ml-4 inline-flex items-center gap-2.5 rounded-full border border-slate-200/90 bg-white py-1.5 pl-3.5 pr-1.5 shadow-[0_8px_24px_rgba(15,23,42,0.12)] sm:ml-5">
                <MapPin aria-hidden="true" className="h-3.5 w-3.5 shrink-0 text-zinc-800" />
                <span className="text-xs font-semibold text-zinc-800">
                  {activeItem.campusLocation}
                </span>
                <button
                  type="button"
                  onClick={handleNextCollege}
                  aria-label="Show next college photo"
                  className="flex h-7 w-7 items-center justify-center rounded-full bg-slate-100 text-zinc-800 transition-colors hover:bg-black hover:text-white cursor-pointer"
                >
                  <ChevronRight aria-hidden="true" className="h-4 w-4" />
                </button>
              </div>
            </div>

            {/* Bottom 4-Stat Strip */}
            <div className="mt-7 overflow-hidden rounded-2xl border border-slate-200/90 bg-white shadow-[0_6px_24px_rgba(15,23,42,0.045)]">
              <dl className="grid grid-cols-2 divide-y divide-slate-200/70 sm:grid-cols-4 sm:divide-x sm:divide-y-0">
                {EDUCATION_STATS.map((stat) => {
                  const Icon = stat.icon;
                  return (
                    <div
                      key={stat.label}
                      className="flex flex-col items-center justify-center px-2.5 py-3.5 text-center"
                    >
                      <div className="flex items-center gap-1.5">
                        <Icon aria-hidden="true" className="h-4 w-4 text-zinc-800" />
                        <dd className="text-sm font-extrabold tracking-tight text-black sm:text-[15px]">
                          {stat.value}
                        </dd>
                      </div>
                      <dt className="mt-0.5 text-[11px] font-medium text-slate-500">
                        {stat.label}
                      </dt>
                    </div>
                  );
                })}
              </dl>
            </div>
          </div>

          {/* RIGHT COLUMN: Vertical Timeline with 4 Clickable Qualification Cards */}
          <div className="relative lg:col-span-7">
            {/* Vertical Connecting Line */}
            <div
              aria-hidden="true"
              className="absolute bottom-12 left-5 top-12 hidden w-[2px] bg-slate-200 sm:block"
            />

            <ol aria-label="Academic qualifications timeline" className="space-y-4">
              {EDUCATION_ITEMS.map((item, index) => {
                const isActive = index === selectedIndex;

                return (
                  <li key={item.id} className="group relative sm:pl-14">
                    {/* Timeline Node Icon */}
                    <div className="absolute left-0 top-1/2 z-10 hidden -translate-y-1/2 sm:block">
                      {renderTimelineNode(item.nodeType, isActive)}
                    </div>

                    <button
                      type="button"
                      onClick={() => setSelectedIndex(index)}
                      aria-pressed={isActive}
                      className={`w-full rounded-2xl border bg-white p-4 text-left transition-all duration-300 cursor-pointer sm:p-5 ${
                        isActive
                          ? 'border-zinc-900/30 shadow-[0_14px_34px_rgba(15,23,42,0.09)] ring-1 ring-zinc-900/10'
                          : 'border-slate-200/90 shadow-[0_4px_20px_rgba(15,23,42,0.04)] hover:-translate-y-0.5 hover:border-slate-300 hover:shadow-[0_10px_28px_rgba(15,23,42,0.07)]'
                      }`}
                    >
                      <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
                        <div className="min-w-0 flex-1">
                          <h3 className="text-base font-extrabold tracking-tight text-black sm:text-[17px]">
                            {item.title}
                          </h3>
                          <p className="mt-1 inline-flex items-center gap-1.5 text-xs font-semibold text-zinc-700">
                            <MapPin aria-hidden="true" className="h-3.5 w-3.5 shrink-0 text-zinc-800" />
                            <span>{item.institutionLocation}</span>
                          </p>
                          <p className="mt-1.5 text-xs leading-relaxed text-zinc-600 sm:text-[13px]">
                            {item.description}
                          </p>
                        </div>

                        {/* Right Score / Status & Period Badges */}
                        <div className="flex shrink-0 flex-row items-center gap-2 sm:flex-col sm:items-end">
                          {item.isPursuing ? (
                            <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-200 bg-emerald-50 px-3 py-1 text-xs font-semibold text-emerald-700">
                              <span
                                aria-hidden="true"
                                className="h-2 w-2 rounded-full bg-emerald-500"
                              />
                              <span>{item.badge}</span>
                            </span>
                          ) : (
                            <span className="inline-flex items-center gap-1 rounded-full border border-slate-200/90 bg-slate-50 px-3 py-1 text-xs font-bold text-zinc-800">
                              <Award aria-hidden="true" className="h-3 w-3 text-zinc-600 sm:hidden" />
                              <span>{item.badge}</span>
                            </span>
                          )}

                          <span className="inline-flex items-center gap-1.5 rounded-full border border-slate-200/80 bg-white px-2.5 py-1 text-[11px] font-semibold text-zinc-600">
                            <CalendarDays aria-hidden="true" className="h-3 w-3 text-zinc-500" />
                            <span>{item.period}</span>
                          </span>
                        </div>
                      </div>
                    </button>
                  </li>
                );
              })}
            </ol>
          </div>
        </div>
      </div>
    </section>
  );
}
