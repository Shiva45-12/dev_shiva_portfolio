import Image from 'next/image';
import Link from 'next/link';
import {
  ArrowRight,
  Award,
  BookOpen,
  Briefcase,
  Building2,
  ChevronRight,
  Code2,
  GraduationCap,
  MapPin,
  Palette,
  Rocket,
  Send,
  Smartphone,
  Star,
  Trophy,
  User,
  Users,
  Zap,
} from 'lucide-react';
import Navbar from '../../src/components/Navbar';
import Footer from '../../src/components/Footer';
import Skills from '../../src/components/Skills';
import DownloadCvButton from '../../src/components/DownloadCvButton';
import heroLightBg from '../../src/assets/hero-light-bg.jpg';
import { fetchInitialList } from '../../src/utils/portfolioApi';

export const revalidate = 300;

const siteUrl = 'https://www.shivavishwakarma.tech';
const pageUrl = `${siteUrl}/about`;
const pageTitle = 'About Shiva Vishwakarma | Software Developer';
const pageDescription =
  'Meet Shiva Vishwakarma, a Software Developer and MERN Stack Specialist in Lucknow, India, with 1.5+ years experience at DigiCoder Technology Pvt. Ltd. building React, Next.js, Node.js, MongoDB, and Flutter apps.';

// eslint-disable-next-line react-refresh/only-export-components
export const metadata = {
  title: {
    absolute: pageTitle,
  },
  description: pageDescription,
  alternates: {
    canonical: pageUrl,
  },
  openGraph: {
    type: 'profile',
    locale: 'en_IN',
    url: pageUrl,
    title: pageTitle,
    description: pageDescription,
    siteName: 'Shiva Vishwakarma Portfolio',
    images: [
      {
        url: '/og-image.png',
        width: 1200,
        height: 630,
        alt: 'About Shiva Vishwakarma - Software Developer & MERN Stack Specialist in Lucknow',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: pageTitle,
    description: pageDescription,
    creator: '@Shiva_45_12',
    images: ['/og-image.png'],
  },
};

const structuredData = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'AboutPage',
      '@id': `${pageUrl}#aboutpage`,
      url: pageUrl,
      name: pageTitle,
      description: pageDescription,
      inLanguage: 'en-IN',
      isPartOf: {
        '@id': `${siteUrl}/#website`,
      },
      about: {
        '@id': `${siteUrl}/#person`,
      },
      mainEntity: {
        '@id': `${siteUrl}/#person`,
      },
    },
    {
      '@type': 'BreadcrumbList',
      '@id': `${pageUrl}#breadcrumb`,
      itemListElement: [
        {
          '@type': 'ListItem',
          position: 1,
          name: 'Home',
          item: `${siteUrl}/`,
        },
        {
          '@type': 'ListItem',
          position: 2,
          name: 'About',
          item: pageUrl,
        },
      ],
    },
  ],
};

const stats = [
  { icon: Briefcase, value: '1.5+ Years', label: 'Experience' },
  { icon: Code2, value: '50+', label: 'Projects Completed' },
  { icon: Users, value: 'Collaborated with', label: 'Teams' },
  { icon: Star, value: '100%', label: 'Dedication' },
];

const whatIDoCards = [
  {
    icon: Code2,
    title: 'Web Development',
    description: 'Build modern & scalable React and Next.js web applications.',
    href: '/projects',
  },
  {
    icon: Smartphone,
    title: 'App Development',
    description: 'Create high-performance Flutter mobile apps.',
    href: '/projects',
  },
  {
    icon: Palette,
    title: 'UI/UX Design',
    description: 'Design clean & user-friendly responsive interfaces.',
    href: '/projects',
  },
  {
    icon: Zap,
    title: 'Problem Solving',
    description: 'Find efficient full-stack & API solutions.',
    href: '/projects',
  },
];

const educationMilestones = [
  {
    icon: GraduationCap,
    title: 'B.Tech (IT)',
    meta: 'Pursuing',
  },
  {
    icon: Award,
    title: 'Diploma (CSE)',
    meta: '69% · 2025',
  },
  {
    icon: BookOpen,
    title: '12th',
    meta: '77% · 2022',
  },
  {
    icon: Trophy,
    title: '10th',
    meta: '84% · 2020',
  },
];

export default async function AboutPage() {
  const initialSkills = await fetchInitialList('skills');

  return (
    <div className="min-h-screen bg-[#f8f9fb] text-zinc-900 selection:bg-black selection:text-white">
      <Navbar />

      <main className="relative overflow-hidden">
        {/* ============================================================== */}
        {/* 1. LIGHT CLAYMORPHIC ABOUT HERO SECTION (Clean 2-Column) */}
        {/* ============================================================== */}
        <section
          aria-labelledby="about-hero-heading"
          className="relative overflow-hidden bg-[#f6f7fa] pt-24 pb-16 sm:pt-28 sm:pb-24"
        >
          {/* Ambient Claymorphic Backdrop via CSS background */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 select-none overflow-hidden"
          >
            <div
              className="absolute inset-0 bg-cover bg-center opacity-80"
              style={{ backgroundImage: `url(${heroLightBg.src})` }}
            />
            <div className="absolute inset-0 bg-gradient-to-b from-white/55 via-white/30 to-[#f8f9fb]" />
            <div className="absolute -top-24 -left-24 h-96 w-96 rounded-full bg-white/80 blur-[90px]" />
            <div className="absolute -bottom-24 right-1/4 h-96 w-96 rounded-full bg-slate-200/50 blur-[100px]" />
          </div>

          <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            {/* Subtle Breadcrumb */}
            <nav aria-label="Breadcrumb" className="mb-6 text-xs text-slate-500 sm:mb-8 sm:text-sm">
              <ol className="flex flex-wrap items-center gap-2">
                <li>
                  <Link href="/" className="font-medium transition-colors hover:text-black">
                    Home
                  </Link>
                </li>
                <li aria-hidden="true">/</li>
                <li aria-current="page" className="font-semibold text-zinc-900">
                  About
                </li>
              </ol>
            </nav>

            <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-12">
              {/* LEFT: Rounded Blazer Portrait Card (/shiva-vishwakarma-digicoders.png) */}
              <div className="flex justify-center lg:col-span-5 lg:justify-center">
                <div className="relative w-full max-w-[330px] sm:max-w-[370px] select-none">
                  {/* Top-Right Floating Availability Pill */}
                  <div className="absolute -top-3 right-3 z-30 inline-flex items-center gap-2 rounded-2xl border border-slate-200/90 bg-white/95 px-3.5 py-2 shadow-[0_8px_22px_rgba(15,23,42,0.09)] backdrop-blur-sm sm:-right-4">
                    <span className="h-2.5 w-2.5 rounded-full bg-emerald-500 animate-pulse" />
                    <span className="text-[11px] font-bold leading-tight text-zinc-900">
                      Available for new projects
                    </span>
                  </div>

                  {/* Portrait Photo Frame */}
                  <div className="relative aspect-[4/4.85] w-full overflow-hidden rounded-[34px] border-4 border-white bg-slate-100 shadow-[0_22px_50px_rgba(15,23,42,0.12)]">
                    <Image
                      src="/shiva-vishwakarma-digicoders.png"
                      alt="Shiva Vishwakarma, Software Developer and MERN Stack Developer at DigiCoder Technology Pvt. Ltd. in Lucknow"
                      fill
                      priority
                      sizes="(max-width: 1024px) 330px, 370px"
                      quality={90}
                      className="object-cover object-top"
                    />
                  </div>

                  {/* Bottom-Right Floating Experience / Role Badge */}
                  <div className="absolute -bottom-3 left-3 z-30 flex items-center gap-2.5 rounded-2xl border border-slate-200/90 bg-white/95 px-3.5 py-2.5 shadow-[0_12px_28px_rgba(15,23,42,0.12)] backdrop-blur-sm sm:-left-4">
                    <span className="flex h-8 w-8 items-center justify-center rounded-full bg-black text-white">
                      <Code2 aria-hidden="true" className="h-4 w-4" />
                    </span>
                    <div className="text-left">
                      <p className="text-xs font-extrabold leading-tight text-zinc-900">
                        MERN Stack
                      </p>
                      <p className="text-[11px] font-semibold leading-tight text-slate-600">
                        Developer
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              {/* RIGHT: Balanced Bio, Highlights & Action CTAs */}
              <div className="flex flex-col items-center text-center lg:col-span-7 lg:items-start lg:text-left">
                <div className="inline-flex items-center gap-2 rounded-full border border-slate-200/90 bg-white px-4 py-1.5 text-xs font-bold text-zinc-800 shadow-2xs">
                  <User aria-hidden="true" className="h-3.5 w-3.5 text-zinc-900" />
                  <span>About Me · Software Engineer</span>
                </div>

                <h1
                  id="about-hero-heading"
                  className="mt-4 text-3xl font-black leading-[1.08] tracking-tight text-black sm:text-5xl lg:text-[48px] xl:text-[52px]"
                >
                  <span className="block text-xl font-bold text-zinc-700 sm:text-2xl lg:text-[26px]">
                    Hi, I&apos;m
                  </span>
                  <span className="mt-1 inline-flex flex-wrap items-center justify-center gap-2.5 lg:justify-start">
                    <span>Shiva Vishwakarma</span>
                    <span aria-hidden="true" className="inline-block">
                      👋
                    </span>
                  </span>
                  <span className="mt-3 block text-lg font-extrabold tracking-tight text-zinc-800 sm:text-xl lg:text-2xl">
                    – Software Developer &amp; MERN Stack Specialist
                  </span>
                </h1>

                <p className="mt-4 max-w-2xl text-sm leading-relaxed text-zinc-600 sm:text-[15.5px] sm:leading-7">
                  I&apos;m a passionate Full Stack Developer based in{' '}
                  <strong className="font-semibold text-zinc-900">Lucknow, India</strong> with 1.5+
                  years of experience building scalable, fast, and user-friendly applications.
                  Working at{' '}
                  <strong className="font-semibold text-zinc-900">
                    DigiCoder Technology Pvt. Ltd.
                  </strong>
                  , I craft modern web platforms, e-commerce sites, ERP/CRM dashboards, REST APIs,
                  and Flutter mobile apps using React.js, Next.js, Node.js, Express.js, and MongoDB.
                </p>

                {/* Concise Location / Org / Specialty Pills */}
                <div className="mt-5 flex flex-wrap items-center justify-center gap-2.5 lg:justify-start">
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-slate-200/90 bg-white/90 px-3.5 py-1.5 text-xs font-semibold text-zinc-700 shadow-2xs">
                    <MapPin aria-hidden="true" className="h-3.5 w-3.5 text-zinc-900" />
                    <span>Lucknow, Uttar Pradesh</span>
                  </span>
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-slate-200/90 bg-white/90 px-3.5 py-1.5 text-xs font-semibold text-zinc-700 shadow-2xs">
                    <Building2 aria-hidden="true" className="h-3.5 w-3.5 text-zinc-900" />
                    <span>DigiCoder Technology Pvt. Ltd.</span>
                  </span>
                </div>

                {/* Primary CTAs */}
                <div className="mt-7 flex flex-wrap items-center justify-center gap-3.5 lg:justify-start">
                  <DownloadCvButton />

                  <Link
                    href="/contact"
                    className="inline-flex items-center justify-center gap-2 rounded-full border border-slate-200/90 bg-white px-6 py-3 text-xs font-bold text-zinc-900 shadow-[0_4px_14px_rgba(15,23,42,0.06)] transition-all hover:-translate-y-0.5 hover:border-zinc-400 hover:bg-slate-50 sm:text-sm"
                  >
                    <Send aria-hidden="true" className="h-3.5 w-3.5" />
                    <span>Let&apos;s Connect</span>
                  </Link>

                  <Link
                    href="/projects"
                    className="group inline-flex items-center gap-1.5 px-3 py-2 text-xs font-bold text-zinc-800 transition-colors hover:text-black sm:text-sm"
                  >
                    <span>Explore Projects</span>
                    <ArrowRight
                      aria-hidden="true"
                      className="h-4 w-4 transition-transform group-hover:translate-x-1"
                    />
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ============================================================== */}
        {/* 2. FLOATING 4-COLUMN STATS RIBBON BAR */}
        {/* ============================================================== */}
        <section aria-label="Career Highlights" className="relative z-20 -mt-10 sm:-mt-12">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="overflow-hidden rounded-[28px] border border-slate-200/90 bg-white shadow-[0_14px_40px_rgba(15,23,42,0.06)]">
              <dl className="grid grid-cols-2 divide-y divide-slate-200/75 lg:grid-cols-4 lg:divide-x lg:divide-y-0">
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
                      <dd className="order-1 flex flex-col items-center text-lg font-black tracking-tight text-black sm:text-xl">
                        <Icon aria-hidden="true" className="mb-2 h-5 w-5 text-zinc-900" />
                        <span>{stat.value}</span>
                      </dd>
                    </div>
                  );
                })}
              </dl>
            </div>
          </div>
        </section>

        {/* ============================================================== */}
        {/* 3. MY JOURNEY + WORKPLACE PHOTO + WHAT I DO (3-COLUMN BENTO) */}
        {/* ============================================================== */}
        <section
          aria-labelledby="journey-whatido-heading"
          className="relative py-14 sm:py-20"
        >
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-7">
              {/* LEFT COLUMN: My Journey / Turning Ideas into Impact */}
              <div className="lg:col-span-4">
                <div className="flex items-center gap-2.5">
                  <span className="h-[2px] w-7 rounded-full bg-zinc-900" />
                  <span className="text-xs font-bold tracking-wide text-zinc-900 sm:text-sm">
                    My Journey
                  </span>
                </div>

                <h2
                  id="journey-whatido-heading"
                  className="mt-3 text-3xl font-black leading-[1.12] tracking-tight text-black sm:text-4xl"
                >
                  Turning Ideas
                  <br />
                  into Impact
                </h2>

                <p className="mt-4 text-sm leading-relaxed text-zinc-600 sm:text-[15px]">
                  My journey in tech started with a curiosity to learn and create. Over time, I
                  gained expertise in{' '}
                  <strong className="font-semibold text-zinc-900">
                    React, Next.js, Node.js, MongoDB, and Flutter
                  </strong>
                  , and worked on real-world web applications, ERP portals, and dashboards at{' '}
                  <strong className="font-semibold text-zinc-900">
                    DigiCoder Technology Pvt. Ltd.
                  </strong>
                </p>

                <div className="mt-6">
                  <Link
                    href="/#experience"
                    className="group inline-flex items-center gap-2 rounded-full bg-black px-6 py-3 text-xs font-bold text-white shadow-[0_6px_18px_rgba(0,0,0,0.18)] transition-all hover:-translate-y-0.5 hover:bg-zinc-800 sm:text-sm"
                  >
                    <span>Know More About Me</span>
                    <ArrowRight
                      aria-hidden="true"
                      className="h-4 w-4 transition-transform group-hover:translate-x-1"
                    />
                  </Link>
                </div>
              </div>

              {/* CENTER COLUMN: Framed DigiCoders Building Photo + Floating Badge */}
              <div className="flex justify-center lg:col-span-3">
                <div className="relative w-full max-w-[300px] pb-4">
                  {/* Visible Subtle Dot Matrix Accents */}
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute top-3 -left-5 z-0 grid grid-cols-5 gap-2 opacity-75"
                  >
                    {Array.from({ length: 20 }).map((_, idx) => (
                      <span key={idx} className="h-1.5 w-1.5 rounded-full bg-slate-300" />
                    ))}
                  </div>
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute -right-4 bottom-3 z-0 grid grid-cols-5 gap-2 opacity-75"
                  >
                    {Array.from({ length: 20 }).map((_, idx) => (
                      <span key={idx} className="h-1.5 w-1.5 rounded-full bg-slate-300" />
                    ))}
                  </div>

                  {/* Building Card */}
                  <div className="relative z-10 aspect-square w-full overflow-hidden rounded-[28px] border-4 border-white bg-slate-100 shadow-[0_18px_45px_rgba(15,23,42,0.12)]">
                    <Image
                      src="/assets/digicoders-building.jpg"
                      alt="DigiCoder Technology Pvt. Ltd. office in Lucknow where Shiva Vishwakarma works as a MERN Stack Developer"
                      fill
                      sizes="300px"
                      quality={88}
                      className="object-cover object-[70%_center]"
                    />
                  </div>

                  {/* Overlapping Bottom White Pill */}
                  <div className="relative z-20 mx-auto -mt-6 flex w-fit max-w-[92%] items-center gap-2.5 rounded-2xl border border-slate-200/90 bg-white px-4 py-2.5 shadow-[0_10px_28px_rgba(15,23,42,0.12)]">
                    <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-slate-100 text-zinc-900">
                      <Trophy aria-hidden="true" className="h-4 w-4" />
                    </span>
                    <div className="text-left leading-tight">
                      <p className="text-xs font-extrabold text-zinc-900 whitespace-nowrap">
                        Building Better
                      </p>
                      <p className="text-[11px] font-semibold text-slate-600 whitespace-nowrap">
                        Digital Solutions
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              {/* RIGHT COLUMN: What I Do (2x2 Clean Cards Grid) */}
              <div className="lg:col-span-5">
                <div className="mb-4 flex items-center gap-2.5">
                  <span className="h-[2px] w-7 rounded-full bg-zinc-900" />
                  <h2 className="text-lg font-extrabold tracking-tight text-black sm:text-xl">
                    What I Do
                  </h2>
                </div>

                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  {whatIDoCards.map((card) => {
                    const Icon = card.icon;
                    return (
                      <Link
                        key={card.title}
                        href={card.href}
                        className="group flex h-full items-start gap-3 rounded-[22px] border border-slate-200/90 bg-white p-4 shadow-[0_6px_22px_rgba(15,23,42,0.04)] transition-all duration-200 hover:-translate-y-0.5 hover:border-slate-300 hover:shadow-[0_12px_30px_rgba(15,23,42,0.08)] sm:p-4.5"
                      >
                        <span className="mt-0.5 flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-slate-200/80 bg-slate-50 text-zinc-900 transition-colors group-hover:bg-black group-hover:text-white">
                          <Icon aria-hidden="true" className="h-4 w-4" />
                        </span>

                        <div className="min-w-0 flex-1">
                          <div className="flex items-center justify-between gap-2">
                            <h3 className="text-[13.5px] font-extrabold leading-tight text-zinc-900 whitespace-nowrap">
                              {card.title}
                            </h3>

                            <span
                              aria-hidden="true"
                              className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full border border-slate-200 text-zinc-500 transition-all group-hover:border-black group-hover:bg-black group-hover:text-white"
                            >
                              <ChevronRight className="h-3.5 w-3.5" />
                            </span>
                          </div>

                          <p className="mt-1.5 text-xs leading-relaxed text-slate-600">
                            {card.description}
                          </p>
                        </div>
                      </Link>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ============================================================== */}
        {/* 4. LIVE DYNAMIC SKILLS & TECHNOLOGIES CAROUSEL */}
        {/* ============================================================== */}
        <Skills initialSkills={initialSkills} />

        {/* ============================================================== */}
        {/* 5. HORIZONTAL EDUCATION & QUALIFICATIONS STRIP */}
        {/* ============================================================== */}
        <section
          aria-labelledby="about-education-heading"
          className="py-12 sm:py-16"
        >
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="rounded-[32px] border border-slate-200/90 bg-white p-6 shadow-[0_12px_36px_rgba(15,23,42,0.05)] sm:p-7">
              <div className="grid grid-cols-1 items-center gap-6 lg:grid-cols-12">
                {/* Left: Heading, Copy & View Details CTA */}
                <div className="flex items-start gap-4 lg:col-span-4">
                  <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full border border-slate-200 bg-slate-50 text-zinc-900 shadow-2xs">
                    <GraduationCap aria-hidden="true" className="h-6 w-6" />
                  </span>
                  <div>
                    <h2
                      id="about-education-heading"
                      className="text-lg font-extrabold tracking-tight text-black sm:text-xl"
                    >
                      Education &amp; Qualifications
                    </h2>
                    <p className="mt-1 text-xs leading-relaxed text-slate-600 sm:text-[13px]">
                      Strong academic foundation in IT &amp; Computer Science supporting my engineering career.
                    </p>
                    <Link
                      href="/#education"
                      className="group mt-3.5 inline-flex items-center gap-1.5 rounded-full bg-black px-4 py-2 text-xs font-bold text-white transition-all hover:bg-zinc-800"
                    >
                      <span>View Details</span>
                      <ArrowRight
                        aria-hidden="true"
                        className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5"
                      />
                    </Link>
                  </div>
                </div>

                {/* Center: AKTU Campus Thumbnail */}
                <div className="lg:col-span-3">
                  <div className="relative aspect-[16/9] w-full overflow-hidden rounded-2xl border border-slate-200/80 bg-slate-100 shadow-sm">
                    <Image
                      src="/assets/education/btech-college.jpg"
                      alt="Dr. A.P.J. Abdul Kalam Technical University (AKTU) B.Tech campus building"
                      fill
                      sizes="(max-width: 1024px) 100vw, 280px"
                      quality={85}
                      className="object-cover"
                    />
                  </div>
                </div>

                {/* Right: 4-Node Academic Milestone Timeline */}
                <div className="lg:col-span-5">
                  <div className="relative grid grid-cols-2 gap-4 sm:grid-cols-4 sm:gap-2">
                    {/* Horizontal Connector Line behind nodes on sm+ */}
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute top-5 right-8 left-8 hidden h-[2px] bg-slate-200 sm:block"
                    />

                    {educationMilestones.map((item) => {
                      const Icon = item.icon;
                      return (
                        <div
                          key={item.title}
                          className="relative z-10 flex flex-col items-center text-center"
                        >
                          <span className="flex h-10 w-10 items-center justify-center rounded-full border border-slate-200 bg-white text-zinc-900 shadow-xs">
                            <Icon aria-hidden="true" className="h-4 w-4" />
                          </span>
                          <p className="mt-2 text-xs font-extrabold text-zinc-900">
                            {item.title}
                          </p>
                          <p className="mt-0.5 text-[11px] font-semibold text-slate-500">
                            {item.meta}
                          </p>
                        </div>
                      );
                    })}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ============================================================== */}
        {/* 6. DARK CURVED BOTTOM CTA BANNER ("Have a Project in Mind?") */}
        {/* ============================================================== */}
        <section aria-labelledby="about-cta-heading" className="pb-16 sm:pb-20">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="relative overflow-hidden rounded-[32px] bg-gradient-to-r from-black via-zinc-950 to-zinc-900 px-6 py-8 text-white shadow-[0_22px_50px_rgba(15,23,42,0.22)] sm:px-10 sm:py-10">
              {/* Subtle Ambient Dark Curve Glow */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -top-16 right-1/4 h-56 w-72 rounded-full bg-white/5 blur-2xl"
              />
              {/* Bottom-Right Subtle Dot Matrix */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute right-6 bottom-5 hidden grid-cols-6 gap-2 opacity-20 sm:grid"
              >
                {Array.from({ length: 24 }).map((_, idx) => (
                  <span key={idx} className="h-1 w-1 rounded-full bg-white" />
                ))}
              </div>

              <div className="relative z-10 flex flex-col items-start justify-between gap-6 lg:flex-row lg:items-center">
                <div className="flex items-start gap-4 sm:items-center sm:gap-6">
                  <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl border border-white/15 bg-white/10 text-white shadow-inner">
                    <Rocket aria-hidden="true" className="h-7 w-7 -rotate-12" />
                  </span>
                  <div>
                    <p className="text-xs font-bold uppercase tracking-wider text-zinc-400">
                      Let&apos;s Work Together
                    </p>
                    <h2
                      id="about-cta-heading"
                      className="mt-1 text-2xl font-black tracking-tight text-white sm:text-3xl"
                    >
                      Have a Project in Mind?
                    </h2>
                    <p className="mt-1 text-xs leading-relaxed text-zinc-300 sm:text-sm">
                      I&apos;m available for freelance projects, Software Developer roles, and exciting opportunities.
                    </p>
                  </div>
                </div>

                <div className="flex w-full items-center justify-start lg:w-auto lg:border-l lg:border-white/15 lg:pl-10">
                  <Link
                    href="/contact"
                    className="group inline-flex items-center justify-center gap-2 rounded-full bg-white px-7 py-3.5 text-xs font-extrabold text-black shadow-lg transition-all hover:-translate-y-0.5 hover:bg-zinc-100 sm:text-sm"
                  >
                    <span>Get In Touch</span>
                    <ArrowRight
                      aria-hidden="true"
                      className="h-4 w-4 transition-transform group-hover:translate-x-1"
                    />
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(structuredData).replace(/</g, '\\u003c'),
        }}
      />
    </div>
  );
}
