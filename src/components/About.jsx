import Image from 'next/image';
import Link from 'next/link';
import {
  ArrowRight,
  Briefcase,
  User,
  Award,
  MapPin,
  Mail,
  Globe,
} from 'lucide-react';

export default function About() {
  const personalInfo = [
    {
      icon: User,
      label: 'Name',
      value: 'Shiva Vishwakarma',
    },
    {
      icon: Award,
      label: 'Experience',
      value: '1.5+ Years',
    },
    {
      icon: MapPin,
      label: 'Location',
      value: 'Lucknow, Uttar Pradesh',
    },
    {
      icon: Mail,
      label: 'Email',
      value: 'sv575014@gmail.com',
      isLink: true,
      href: 'mailto:sv575014@gmail.com',
    },
    {
      icon: Globe,
      label: 'Languages',
      value: 'Hindi, English',
    },
  ];

  const interests = [
    'Web Development',
    'Software Development',
    'App Development',
    'Tech Innovation',
    'Problem Solving',
    'Learning New Technologies',
  ];

  return (
    <section
      id="about"
      className="relative bg-white text-zinc-900 py-16 sm:py-20 lg:py-24 border-t border-slate-200/80 overflow-hidden"
    >
      {/* Subtle Ambient Light Gradients */}
      <div className="absolute top-0 right-1/4 w-[400px] h-[400px] bg-slate-100/60 rounded-full blur-[100px] pointer-events-none -z-10"></div>
      <div className="absolute bottom-0 left-10 w-[350px] h-[350px] bg-slate-100/50 rounded-full blur-[90px] pointer-events-none -z-10"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 xl:px-12 relative z-10">
        
        {/* Main 4-Column Responsive Layout matching reference screenshot */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-8 lg:gap-6 xl:gap-8 items-center">
          
          {/* ============================================================== */}
          {/* 1. PHOTO CARD WITH EXPERIENCE BADGE (Cols 1-3 on desktop) */}
          {/* ============================================================== */}
          <div className="lg:col-span-3 flex justify-center lg:justify-start">
            <div className="w-full max-w-[280px] sm:max-w-[300px]">
              <div className="relative w-full aspect-[4/5] rounded-[32px] sm:rounded-[36px] bg-gradient-to-br from-slate-100 via-slate-100/90 to-slate-200/70 border border-slate-200/90 shadow-[0_10px_35px_rgba(0,0,0,0.06)] overflow-hidden flex items-end justify-center group">
                
                {/* 3D Geometric Faceted Cube Graphic in Backdrop */}
                <div className="absolute inset-x-6 top-8 bottom-12 flex items-center justify-center opacity-40 pointer-events-none -z-0">
                  <svg className="w-full h-full text-slate-300 fill-current" viewBox="0 0 100 100">
                    <polygon points="50,5 95,28 95,72 50,95 5,72 5,28" opacity="0.4" />
                    <polygon points="50,5 95,28 50,50 5,28" opacity="0.6" />
                    <polygon points="5,28 50,50 50,95 5,72" opacity="0.3" />
                    <polygon points="95,28 50,50 50,95 95,72" opacity="0.5" />
                  </svg>
                </div>

                {/* Real Photo Cutout of Shiva */}
                <div className="relative z-10 w-full h-full flex items-end justify-center overflow-hidden">
                  <Image
                    src="/shiva-vishwakarma-digicoders.png"
                    alt="Shiva Vishwakarma, Software Developer and MERN Stack Specialist in Lucknow at DigiCoder Technology Pvt. Ltd."
                    fill
                    sizes="(max-width: 1024px) 280px, 300px"
                    quality={85}
                    className="object-cover object-top drop-shadow-[0_15px_30px_rgba(0,0,0,0.18)] transition-transform duration-700 group-hover:scale-[1.02]"
                  />
                </div>

                {/* Floating Experience Badge (Bottom Right) */}
                <div className="absolute right-2.5 sm:right-3.5 bottom-3 sm:bottom-4 z-20 px-3.5 py-2 rounded-2xl bg-black text-white shadow-xl border border-zinc-800 flex flex-col items-start select-none transition-transform duration-300 hover:scale-105">
                  <div className="flex items-center gap-1.5 text-xs font-black tracking-tight">
                    <Briefcase className="w-3.5 h-3.5 text-white" />
                    <span>1.5+</span>
                  </div>
                  <p className="text-[10px] text-zinc-300 font-medium whitespace-nowrap mt-0.5">
                    Years Experience
                  </p>
                </div>

              </div>
            </div>
          </div>

          {/* ============================================================== */}
          {/* 2. "WHO AM I?" TEXT CONTENT & CTA (Cols 4-6 on desktop) */}
          {/* ============================================================== */}
          <div className="lg:col-span-3 flex flex-col items-start text-left gap-3.5 sm:gap-4">
            
            {/* Tagline with accent line */}
            <div className="flex items-center gap-2.5">
              <div className="w-8 h-[2px] bg-zinc-900 rounded-full"></div>
              <span className="text-xs sm:text-sm font-bold text-zinc-900 tracking-wide">
                About Me
              </span>
            </div>

            {/* Main Section Heading */}
            <h2 className="text-3xl sm:text-4xl lg:text-[38px] xl:text-[42px] font-black text-black tracking-tight leading-[1.12]">
              Who Am I? | Software Developer
            </h2>

            {/* Description Paragraph */}
            <p className="text-xs sm:text-sm lg:text-[14px] text-zinc-600 leading-relaxed font-normal">
              I am Shiva Vishwakarma, a Full Stack &amp; MERN Stack Developer in Lucknow, India, working at{' '}
              <a href="#experience" className="font-semibold text-zinc-900 underline decoration-slate-300 underline-offset-4 hover:decoration-black">
                DigiCoder Technology Pvt. Ltd.
              </a>{' '}
              With 1.5+ years of hands-on experience in React.js, Next.js, Node.js, Express.js, MongoDB, NestJS, and Flutter, I build{' '}
              <a href="#projects" className="font-semibold text-zinc-900 underline decoration-slate-300 underline-offset-4 hover:decoration-black">
                responsive websites, admin dashboards, REST APIs, and custom web applications
              </a>
              .
            </p>

            {/* CTA Buttons */}
            <div className="flex flex-wrap items-center gap-3 pt-1">
              <Link
                href="/about"
                className="inline-flex items-center gap-2 px-6 sm:px-7 py-3 rounded-full text-xs sm:text-sm font-bold text-white bg-black hover:bg-zinc-800 shadow-[0_4px_16px_rgba(0,0,0,0.2)] hover:shadow-[0_6px_22px_rgba(0,0,0,0.3)] hover:-translate-y-0.5 active:scale-95 transition-all cursor-pointer group"
              >
                <span>Read Full About</span>
                <ArrowRight className="w-3.5 h-3.5 text-white group-hover:translate-x-1 transition-transform" />
              </Link>
              <a
                href="#skills"
                className="inline-flex items-center gap-1.5 px-4 py-3 rounded-full text-xs sm:text-sm font-bold text-zinc-800 bg-slate-50 hover:bg-slate-100 border border-slate-200 transition-colors"
              >
                <span>Skills</span>
              </a>
            </div>

          </div>

          {/* ============================================================== */}
          {/* 3. PERSONAL DETAILS LIST (Cols 7-9 on desktop) */}
          {/* ============================================================== */}
          <div className="lg:col-span-3 flex flex-col justify-center items-start text-left gap-3.5 sm:gap-4 lg:border-l lg:border-slate-200/80 lg:pl-5 xl:pl-6">
            <div className="w-full space-y-3.5 sm:space-y-4">
              {personalInfo.map((item) => {
                const Icon = item.icon;
                return (
                  <div key={item.label} className="flex items-center gap-3">
                    <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-full bg-white shadow-[0_2px_10px_rgba(0,0,0,0.06)] border border-slate-200/80 flex items-center justify-center text-zinc-800 flex-shrink-0 transition-transform duration-200 hover:scale-105">
                      <Icon className="w-4 h-4 text-zinc-800" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-[10px] sm:text-[11px] text-zinc-600 font-bold uppercase tracking-wider leading-none">
                        {item.label}
                      </p>
                      {item.isLink ? (
                        <a
                          href={item.href}
                          className="text-xs sm:text-sm font-bold text-zinc-900 hover:text-black mt-1 block leading-snug whitespace-normal break-all hover:underline"
                        >
                          {item.value}
                        </a>
                      ) : (
                        <p className="text-xs sm:text-sm font-bold text-zinc-900 mt-1 leading-snug whitespace-normal">
                          {item.value}
                        </p>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* ============================================================== */}
          {/* 4. "MY INTERESTS" FROSTED CARD (Cols 10-12 on desktop) */}
          {/* ============================================================== */}
          <div className="lg:col-span-3 flex justify-center lg:justify-end">
            <div className="w-full max-w-[320px]">
              <div className="rounded-[32px] bg-white/95 shadow-[0_10px_35px_rgba(0,0,0,0.06)] border border-slate-200/80 p-5 sm:p-6 flex flex-col gap-4 text-left backdrop-blur-md">
                
                {/* Card Header with </> Code Bracket */}
                <div className="flex items-center justify-between">
                  <div>
                    <h3 className="text-base sm:text-lg font-extrabold text-zinc-950 tracking-tight leading-none">
                      My Interests
                    </h3>
                    <div className="w-8 h-[2px] bg-zinc-900 mt-1.5 rounded-full"></div>
                  </div>
                  <div className="text-xl sm:text-2xl font-mono font-black text-zinc-950 tracking-tighter select-none">
                    &lt;/&gt;
                  </div>
                </div>

                {/* Interest Pills with target circle icons */}
                <div className="flex flex-col gap-2 pt-1">
                  {interests.map((interest) => (
                    <div
                      key={interest}
                      className="flex items-center gap-2.5 px-3.5 py-2 rounded-full bg-slate-50 hover:bg-slate-100/90 border border-slate-200/70 text-xs sm:text-[13px] font-medium text-zinc-800 shadow-[0_1px_3px_rgba(0,0,0,0.02)] transition-all duration-200 hover:scale-[1.02] cursor-default"
                    >
                      {/* Double ring target circle icon */}
                      <svg
                        className="w-3.5 h-3.5 text-zinc-500 fill-none stroke-current stroke-2 flex-shrink-0"
                        viewBox="0 0 24 24"
                      >
                        <circle cx="12" cy="12" r="10" />
                        <circle cx="12" cy="12" r="4" fill="currentColor" />
                      </svg>
                      <span className="truncate">{interest}</span>
                    </div>
                  ))}
                </div>

              </div>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
