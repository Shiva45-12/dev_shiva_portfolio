import { ArrowRight, Briefcase, CalendarDays, Check, GraduationCap, MapPin } from 'lucide-react';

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
      aria-labelledby="career-heading"
      className="border-t border-slate-200/80 bg-slate-50/70 py-16 text-zinc-900 sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <header className="mb-9 flex flex-col gap-6 sm:mb-11 sm:flex-row sm:items-end sm:justify-between">
          <div className="max-w-3xl">
            <p className="mb-3 inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white px-3.5 py-1.5 text-xs font-bold text-zinc-700">
              <span aria-hidden="true" className="h-2 w-2 rounded-full bg-zinc-900" />
              Career &amp; education
            </p>
            <h2
              id="career-heading"
              className="text-3xl font-black leading-tight tracking-tight text-black sm:text-4xl lg:text-5xl"
            >
              Professional Experience &amp; Education
            </h2>
            <p className="mt-3 max-w-2xl text-sm leading-relaxed text-zinc-600 sm:text-base">
              Explore my work experience, technical training, and academic qualifications.
            </p>
          </div>

          <a
            href="#contact"
            className="inline-flex w-fit shrink-0 items-center gap-2 rounded-full bg-zinc-900 px-5 py-3 text-sm font-bold text-white shadow-[0_6px_18px_rgba(0,0,0,0.14)] transition hover:-translate-y-0.5 hover:bg-zinc-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-zinc-900 focus-visible:ring-offset-2"
          >
            Let&apos;s connect
            <ArrowRight aria-hidden="true" className="h-4 w-4" />
          </a>
        </header>

        <div className="grid items-stretch gap-5 lg:grid-cols-2 lg:gap-6">
          <section
            aria-labelledby="work-experience-heading"
            className="rounded-3xl border border-slate-200/90 bg-white p-5 shadow-[0_8px_28px_rgba(15,23,42,0.045)] sm:p-7 lg:p-8"
          >
            <header className="mb-7 flex items-center gap-4 border-b border-slate-100 pb-5">
              <span
                aria-hidden="true"
                className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-zinc-900 text-white"
              >
                <Briefcase className="h-5 w-5" />
              </span>
              <div>
                <h3
                  id="work-experience-heading"
                  className="text-xl font-extrabold tracking-tight text-zinc-900 sm:text-2xl"
                >
                  Work Experience
                </h3>
                <p className="mt-1 text-sm text-slate-500">Professional roles and training</p>
              </div>
            </header>

            <ol aria-label="Professional experience timeline" className="space-y-0">
              {experienceList.map((item) => (
                <li
                  key={`${item.title}-${item.period}`}
                  className="relative ml-[5px] border-l border-slate-200 pb-8 pl-6 last:border-transparent last:pb-0"
                >
                  <span
                    aria-hidden="true"
                    className="absolute -left-[7px] top-1.5 z-10 h-3 w-3 rounded-full bg-zinc-900 ring-4 ring-white"
                  />
                  <article>
                    <div className="flex flex-col gap-2 sm:flex-row sm:items-start sm:justify-between">
                      <h4 className="text-base font-bold leading-snug text-zinc-900 sm:text-[17px]">
                        {item.title}
                      </h4>
                      <span className="inline-flex w-fit shrink-0 items-center gap-1.5 rounded-full bg-slate-100 px-3 py-1 text-xs font-semibold text-slate-700">
                        <CalendarDays aria-hidden="true" className="h-3.5 w-3.5" />
                        {item.period}
                      </span>
                    </div>

                    <p className="mt-2 text-sm font-semibold text-zinc-800">{item.company}</p>
                    {item.location && (
                      <p className="mt-1 inline-flex items-center gap-1.5 text-sm text-slate-500">
                        <MapPin aria-hidden="true" className="h-3.5 w-3.5 shrink-0" />
                        {item.location}
                      </p>
                    )}
                    {item.description && (
                      <p className="mt-2 text-sm leading-relaxed text-slate-600">
                        {item.description}
                      </p>
                    )}
                    {item.bullets && (
                      <ul className="mt-3 space-y-2">
                        {item.bullets.map((bullet) => (
                          <li
                            key={bullet}
                            className="flex items-start gap-2.5 text-sm leading-relaxed text-slate-600"
                          >
                            <Check
                              aria-hidden="true"
                              className="mt-0.5 h-4 w-4 shrink-0 text-zinc-900"
                            />
                            <span>{bullet}</span>
                          </li>
                        ))}
                      </ul>
                    )}
                  </article>
                </li>
              ))}
            </ol>
          </section>

          <section
            id="education"
            aria-labelledby="education-heading"
            className="scroll-mt-28 rounded-3xl border border-slate-200/90 bg-white p-5 shadow-[0_8px_28px_rgba(15,23,42,0.045)] sm:p-7 lg:p-8"
          >
            <header className="mb-7 flex items-center gap-4 border-b border-slate-100 pb-5">
              <span
                aria-hidden="true"
                className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-zinc-900 text-white"
              >
                <GraduationCap className="h-5 w-5" />
              </span>
              <div>
                <h3
                  id="education-heading"
                  className="text-xl font-extrabold tracking-tight text-zinc-900 sm:text-2xl"
                >
                  Education
                </h3>
                <p className="mt-1 text-sm text-slate-500">Academic qualifications and milestones</p>
              </div>
            </header>

            <ol aria-label="Education timeline" className="space-y-0">
              {educationList.map((item) => (
                <li
                  key={item.title}
                  className="relative ml-[5px] border-l border-slate-200 pb-7 pl-6 last:border-transparent last:pb-0"
                >
                  <span
                    aria-hidden="true"
                    className="absolute -left-[7px] top-1.5 z-10 h-3 w-3 rounded-full bg-zinc-900 ring-4 ring-white"
                  />
                  <article>
                    <div className="flex flex-col gap-2 sm:flex-row sm:items-start sm:justify-between">
                      <h4 className="text-base font-bold leading-snug text-zinc-900 sm:text-[17px]">
                        {item.title}
                      </h4>
                      {item.badge && (
                        <span className="inline-flex w-fit shrink-0 rounded-full bg-slate-100 px-3 py-1 text-xs font-semibold text-slate-700">
                          {item.badge}
                        </span>
                      )}
                    </div>

                    {item.institution && (
                      <p className="mt-2 text-sm font-medium leading-relaxed text-zinc-700">
                        {item.institution}
                      </p>
                    )}
                    {item.status && (
                      <p className="mt-1 inline-flex items-center gap-2 text-sm font-medium text-emerald-700">
                        <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-emerald-600" />
                        {item.status}
                      </p>
                    )}
                  </article>
                </li>
              ))}
            </ol>
          </section>
        </div>
      </div>
    </section>
  );
}
