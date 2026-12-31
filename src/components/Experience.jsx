'use client';

import { useState } from 'react';
import {
  ArrowRight,
  Briefcase,
  Building2,
  CalendarDays,
  ChevronRight,
  Code2,
  GraduationCap,
  MapPin,
  Star,
  Users,
  CheckCircle2,
} from 'lucide-react';
import { DigiCodersLogo, SummerTrainingIcon } from './DigiCodersLogo';

export default function Experience() {
  const [activeTab, setActiveTab] = useState('experience');
  const [expandedId, setExpandedId] = useState('exp-mern');

  const experienceItems = [
    {
      id: 'exp-mern',
      company: 'DigiCoder Technology Pvt. Ltd.',
      location: 'Lucknow, Uttar Pradesh, India',
      role: 'MERN Stack Developer',
      period: 'Jun 2025 – Present',
      summary:
        'Developing custom web applications, e-commerce websites, ERP/CRM software, and admin dashboards using React.js, Next.js, Node.js, Express.js, and MongoDB.',
      logoType: 'light',
      highlights: [
        'Engineered full-stack client web applications with React.js, Next.js, Node.js, and MongoDB.',
        'Built admin panels, REST APIs, JWT authentication flows, and Cloudinary media pipelines.',
        'Collaborated with frontend and Flutter mobile app teams on responsive production releases.',
      ],
      stack: ['React.js', 'Next.js', 'Node.js', 'Express.js', 'MongoDB'],
    },
    {
      id: 'exp-intern',
      company: 'DigiCoder Technology Pvt. Ltd.',
      location: 'Lucknow, Uttar Pradesh, India',
      role: 'Full Stack Web Development (Intern)',
      period: 'May 2025 – Jun 2025',
      summary:
        'Trained in full-stack JavaScript with React.js, Node.js, Express.js, and MongoDB while contributing to live responsive websites and backend APIs.',
      logoType: 'dark',
      highlights: [
        'Built interactive frontend modules with React, Tailwind CSS, and Redux state management.',
        'Developed RESTful CRUD APIs and connected databases with Express.js and MongoDB.',
      ],
      stack: ['React.js', 'Node.js', 'MongoDB', 'Tailwind CSS'],
    },
    {
      id: 'exp-summer',
      company: 'DigiCoder Summer Training',
      location: 'Lucknow, Uttar Pradesh, India',
      role: 'Web Development Internship',
      period: 'May 2024 – Jun 2024',
      summary:
        'Learned core concepts of responsive website development and built real-world web modules during summer training.',
      logoType: 'training',
      highlights: [
        'Mastered HTML5, CSS3, JavaScript fundamentals, and responsive UI layout patterns.',
        'Completed hands-on web projects and team code reviews.',
      ],
      stack: ['HTML5', 'CSS3', 'JavaScript', 'Bootstrap'],
    },
  ];

  const trainingItems = [
    {
      id: 'trn-fullstack',
      company: 'DigiCoders Technologies (P) Ltd.',
      location: 'Lucknow, India',
      role: 'Full Stack Web Development Program',
      period: 'May 2025 – Jun 2025',
      summary:
        'Intensive industry training focused on production MERN architecture, REST APIs, authentication, and deployment workflows.',
      logoType: 'dark',
      highlights: [
        'Completed real-world full-stack assignments and live deployment workflows.',
        'Practiced Git branching, Postman API testing, and responsive UI engineering.',
      ],
      stack: ['MERN Stack', 'JWT Auth', 'Git & GitHub', 'Postman'],
    },
    {
      id: 'trn-summer',
      company: 'DigiCoders Summer Training',
      location: 'Lucknow, India',
      role: 'Web Development Summer Training',
      period: 'May 2024 – Jun 2024',
      summary:
        'Foundational summer training covering modern frontend design, JavaScript DOM programming, and dynamic web interfaces.',
      logoType: 'training',
      highlights: [
        'Built responsive multi-page websites from scratch using modern CSS and JavaScript.',
        'Learned clean code structure and UI/UX best practices.',
      ],
      stack: ['HTML5', 'CSS3', 'JavaScript', 'Responsive UI'],
    },
  ];

  const stats = [
    {
      icon: Briefcase,
      value: '1.5+ Years',
      label: 'Experience',
    },
    {
      icon: Code2,
      value: '50+',
      label: 'Projects Completed',
    },
    {
      icon: Users,
      value: 'Collaborated with',
      label: 'Teams',
    },
    {
      icon: Star,
      value: '100%',
      label: 'Dedication',
    },
  ];

  const visibleItems = activeTab === 'experience' ? experienceItems : trainingItems;

  const renderCardLogo = (logoType) => {
    if (logoType === 'dark') {
      return (
        <div className="flex h-16 w-16 shrink-0 items-center justify-center overflow-hidden rounded-2xl border border-zinc-800 bg-[#0B0B0F] p-1 shadow-sm sm:h-[72px] sm:w-[72px]">
          <DigiCodersLogo variant="dark" className="h-full w-full" />
        </div>
      );
    }
    if (logoType === 'training') {
      return (
        <div className="flex h-16 w-16 shrink-0 items-center justify-center overflow-hidden rounded-2xl border border-slate-200/80 bg-slate-50 shadow-2xs sm:h-[72px] sm:w-[72px]">
          <SummerTrainingIcon className="h-full w-full" />
        </div>
      );
    }
    return (
      <div className="flex h-16 w-16 shrink-0 items-center justify-center overflow-hidden rounded-2xl border border-slate-200/80 bg-white p-1 shadow-2xs sm:h-[72px] sm:w-[72px]">
        <DigiCodersLogo variant="light" className="h-full w-full" />
      </div>
    );
  };

  return (
    <section
      id="experience"
      aria-labelledby="career-heading"
      className="relative overflow-hidden border-t border-slate-200/80 bg-[#fcfcfd] py-16 text-zinc-900 sm:py-20 lg:py-24"
    >
      {/* Subtle Ambient Light Shapes & Dot Matrix */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-20 -left-20 h-72 w-72 rounded-full bg-gradient-to-br from-slate-200/45 via-slate-100/30 to-transparent blur-2xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 -right-24 h-80 w-80 rounded-full bg-gradient-to-bl from-slate-200/45 via-slate-100/25 to-transparent blur-2xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-6 top-16 hidden grid-cols-6 gap-2 opacity-40 lg:grid"
      >
        {Array.from({ length: 24 }).map((_, i) => (
          <span key={i} className="h-1 w-1 rounded-full bg-slate-400" />
        ))}
      </div>

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Centered Header + Tabs */}
        <header className="mx-auto max-w-2xl text-center">
          <div className="mb-3.5 inline-flex items-center gap-2 rounded-full border border-slate-200/90 bg-white px-4 py-1.5 text-xs font-semibold text-zinc-800 shadow-2xs">
            <Briefcase aria-hidden="true" className="h-3.5 w-3.5 text-zinc-900" />
            <span>My Journey</span>
          </div>

          <h2
            id="career-heading"
            className="text-3xl font-black tracking-tight text-black sm:text-4xl lg:text-[46px] lg:leading-[1.12]"
          >
            Work Experience
          </h2>

          <p className="mt-2.5 text-sm leading-relaxed text-zinc-600 sm:text-base">
            A journey of growth, learning and building impactful solutions.
          </p>

          {/* Experience / Training Toggle */}
          <div
            role="tablist"
            aria-label="Career journey category"
            className="mt-6 inline-flex items-center gap-1 rounded-full border border-slate-200/90 bg-white p-1 shadow-[0_4px_16px_rgba(15,23,42,0.05)]"
          >
            <button
              type="button"
              role="tab"
              aria-selected={activeTab === 'experience'}
              onClick={() => {
                setActiveTab('experience');
                setExpandedId('exp-mern');
              }}
              className={`inline-flex items-center gap-2 rounded-full px-4 py-2 text-xs font-semibold transition-all cursor-pointer sm:text-sm ${
                activeTab === 'experience'
                  ? 'bg-black text-white shadow-sm'
                  : 'text-zinc-700 hover:text-black'
              }`}
            >
              <Briefcase aria-hidden="true" className="h-3.5 w-3.5" />
              <span>Experience</span>
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={activeTab === 'training'}
              onClick={() => {
                setActiveTab('training');
                setExpandedId('trn-fullstack');
              }}
              className={`inline-flex items-center gap-2 rounded-full px-4 py-2 text-xs font-semibold transition-all cursor-pointer sm:text-sm ${
                activeTab === 'training'
                  ? 'bg-black text-white shadow-sm'
                  : 'text-zinc-700 hover:text-black'
              }`}
            >
              <GraduationCap aria-hidden="true" className="h-3.5 w-3.5" />
              <span>Training</span>
            </button>
          </div>
        </header>

        {/* Main 2-Column Showcase */}
        <div className="mt-12 grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-8">
          {/* Left Column: Career Intro + DigiCoders Logo + Company Card */}
          <div className="flex flex-col items-start text-left lg:col-span-4">
            <div className="flex items-center gap-2.5">
              <span className="h-[2px] w-7 rounded-full bg-zinc-900" />
              <span className="text-xs font-semibold tracking-wide text-zinc-700 sm:text-sm">
                Career Journey
              </span>
            </div>

            <h3 className="mt-3 text-3xl font-black leading-[1.12] tracking-tight text-black sm:text-[34px]">
              My Professional Experience
            </h3>

            <p className="mt-3 max-w-sm text-sm leading-relaxed text-zinc-600">
              Working as a Software Developer &amp; MERN Stack Developer in Lucknow, building production e-commerce websites, ERP/CRM systems, and custom web applications.
            </p>

            {/* Centered Crisp Vector DigiCoders Logo */}
            <div className="my-6 flex w-full justify-center lg:justify-start lg:pl-4">
              <div className="rounded-full bg-white p-2 shadow-[0_10px_30px_rgba(15,23,42,0.06)] ring-1 ring-slate-200/70">
                <DigiCodersLogo variant="light" className="h-40 w-40 sm:h-44 sm:w-44" />
              </div>
            </div>

            {/* Company Location Pill Box */}
            <div className="flex w-full max-w-xs items-center gap-3 rounded-2xl border border-slate-200/90 bg-white px-4 py-3 shadow-[0_4px_16px_rgba(15,23,42,0.04)]">
              <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-slate-100 text-zinc-800">
                <Building2 aria-hidden="true" className="h-4 w-4" />
              </span>
              <div className="min-w-0">
                <p className="truncate text-xs font-bold text-zinc-900 sm:text-[13px]">
                  DigiCoder Technology Pvt. Ltd.
                </p>
                <p className="text-[11px] font-medium text-slate-500">Lucknow, Uttar Pradesh</p>
              </div>
            </div>

            {/* CTA Button */}
            <a
              href="#projects"
              className="group mt-5 inline-flex items-center gap-2 rounded-full bg-black px-5 py-2.5 text-xs font-bold text-white shadow-[0_8px_22px_rgba(0,0,0,0.2)] transition-all hover:-translate-y-0.5 hover:bg-zinc-800 sm:px-6 sm:py-3 sm:text-sm"
            >
              <span>View Experience</span>
              <ArrowRight
                aria-hidden="true"
                className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1"
              />
            </a>
          </div>

          {/* Right Column: Vertical Timeline Cards */}
          <div className="relative lg:col-span-8">
            {/* Vertical Timeline Line */}
            <div
              aria-hidden="true"
              className="absolute bottom-12 left-3 top-12 hidden w-[2px] bg-slate-200 sm:block"
            />

            <ol aria-label="Work experience timeline" className="space-y-4 sm:space-y-5">
              {visibleItems.map((item) => {
                const isExpanded = expandedId === item.id;

                return (
                  <li key={item.id} className="relative sm:pl-10">
                    {/* Timeline Node Dot */}
                    <span
                      aria-hidden="true"
                      className={`absolute left-[5px] top-12 z-10 hidden h-3.5 w-3.5 rounded-full border-2 border-white shadow-sm transition-colors sm:block ${
                        isExpanded ? 'bg-black ring-4 ring-slate-200/80' : 'bg-zinc-800'
                      }`}
                    />

                    <article className="group rounded-3xl border border-slate-200/90 bg-white p-4 shadow-[0_6px_26px_rgba(15,23,42,0.045)] transition-all duration-300 hover:border-slate-300 hover:shadow-[0_14px_34px_rgba(15,23,42,0.08)] sm:p-5">
                      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                        {/* Left Logo + Role Info */}
                        <div className="flex min-w-0 flex-1 items-start gap-4">
                          {renderCardLogo(item.logoType)}

                          <div className="min-w-0 flex-1">
                            <div className="flex flex-wrap items-center justify-between gap-2">
                              <div className="min-w-0">
                                <p className="text-sm font-bold text-zinc-900 sm:text-[15px]">
                                  {item.company}
                                </p>
                                <p className="mt-0.5 inline-flex items-center gap-1 text-xs font-medium text-slate-500">
                                  <MapPin aria-hidden="true" className="h-3 w-3 shrink-0" />
                                  <span>{item.location}</span>
                                </p>
                              </div>

                              {/* Date Pill */}
                              <span className="inline-flex shrink-0 items-center gap-1.5 rounded-full border border-slate-200/90 bg-slate-50 px-3 py-1 text-[11px] font-semibold text-zinc-700 sm:text-xs">
                                <CalendarDays aria-hidden="true" className="h-3.5 w-3.5 text-zinc-600" />
                                <span>{item.period}</span>
                              </span>
                            </div>

                            <h4 className="mt-2 text-base font-extrabold tracking-tight text-black sm:text-[17px]">
                              {item.role}
                            </h4>

                            <p className="mt-1 text-xs leading-relaxed text-zinc-600 sm:text-[13px]">
                              {item.summary}
                            </p>
                          </div>
                        </div>

                        {/* Right Expand / Details Arrow Button */}
                        <button
                          type="button"
                          onClick={() => setExpandedId(isExpanded ? null : item.id)}
                          aria-expanded={isExpanded}
                          aria-label={`${isExpanded ? 'Hide' : 'View'} details for ${item.role}`}
                          className="flex h-9 w-9 shrink-0 items-center justify-center self-end rounded-full border border-slate-200/90 bg-white text-zinc-700 shadow-2xs transition-all hover:border-slate-300 hover:bg-black hover:text-white cursor-pointer sm:self-center"
                        >
                          <ChevronRight
                            aria-hidden="true"
                            className={`h-4 w-4 transition-transform duration-300 ${
                              isExpanded ? 'rotate-90' : ''
                            }`}
                          />
                        </button>
                      </div>

                      {/* Expandable Highlights & Tech Stack */}
                      {isExpanded && (
                        <div className="mt-4 border-t border-slate-100 pt-4 sm:pl-[88px]">
                          <ul className="space-y-1.5">
                            {item.highlights.map((point) => (
                              <li
                                key={point}
                                className="flex items-start gap-2 text-xs leading-relaxed text-zinc-600 sm:text-[13px]"
                              >
                                <CheckCircle2
                                  aria-hidden="true"
                                  className="mt-0.5 h-3.5 w-3.5 shrink-0 text-emerald-600"
                                />
                                <span>{point}</span>
                              </li>
                            ))}
                          </ul>

                          <div className="mt-3 flex flex-wrap gap-1.5">
                            {item.stack.map((tech) => (
                              <span
                                key={tech}
                                className="rounded-full border border-slate-200 bg-slate-50 px-2.5 py-0.5 text-[11px] font-semibold text-zinc-700"
                              >
                                {tech}
                              </span>
                            ))}
                          </div>
                        </div>
                      )}
                    </article>
                  </li>
                );
              })}
            </ol>
          </div>
        </div>

        {/* Bottom 4-Column Stat Bar */}
        <div className="mt-12 overflow-hidden rounded-3xl border border-slate-200/90 bg-white shadow-[0_8px_30px_rgba(15,23,42,0.045)]">
          <dl className="grid grid-cols-2 divide-y divide-slate-200/70 lg:grid-cols-4 lg:divide-x lg:divide-y-0">
            {stats.map((stat) => {
              const Icon = stat.icon;
              return (
                <div
                  key={stat.label}
                  className="flex flex-col items-center justify-center px-4 py-5 text-center sm:py-6"
                >
                  <dt className="order-2 mt-0.5 text-xs font-medium text-slate-600">
                    {stat.label}
                  </dt>
                  <dd className="order-1 flex flex-col items-center text-base font-extrabold tracking-tight text-black sm:text-lg">
                    <Icon aria-hidden="true" className="mb-1.5 h-5 w-5 text-zinc-800" />
                    <span>{stat.value}</span>
                  </dd>
                </div>
              );
            })}
          </dl>
        </div>
      </div>
    </section>
  );
}
