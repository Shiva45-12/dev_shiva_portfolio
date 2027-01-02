'use client';

import Image from 'next/image';
import Link from 'next/link';
import { ArrowUp } from 'lucide-react';

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const socialLinks = [
    {
      name: 'GitHub',
      url: 'https://github.com/Shiva45-12',
      svg: (
        <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
          <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0024 12c0-6.63-5.37-12-12-12z" />
        </svg>
      ),
    },
    {
      name: 'LinkedIn',
      url: 'https://www.linkedin.com/in/shiva-vishwakarma-b13888308',
      svg: (
        <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
          <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z" />
        </svg>
      ),
    },
    {
      name: 'Instagram',
      url: 'https://www.instagram.com/ram__bhakt_shiva_vishwakarma45?psln=MWF4cGFhMTZ0cWJrdQ==',
      svg: (
        <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
          <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
        </svg>
      ),
    },
    {
      name: 'YouTube',
      url: 'https://www.youtube.com/@ShivaVishwakarma-45',
      svg: (
        <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
          <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C21.003 3.55 12 3.55 12 3.55s-9.003 0-9.376.495A3.016 3.016 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c.388.495 9.376.495 9.376.495s9.003 0 9.376-.495a3.016 3.016 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
        </svg>
      ),
    },
    {
      name: 'X',
      url: 'https://x.com/Shiva_45_12',
      svg: (
        <svg className="w-3.5 h-3.5 fill-current" viewBox="0 0 24 24">
          <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
        </svg>
      ),
    },
  ];

  return (
    <footer className="relative bg-white text-zinc-800 py-6 sm:py-8 border-t border-slate-200/80 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 xl:px-12">
        <div className="flex flex-col md:flex-row items-center justify-between gap-5 sm:gap-6">
          
          {/* ============================================================== */}
          {/* LEFT: SV LOGO (Increased size, duplicate side text removed) */}
          {/* ============================================================== */}
          <div className="flex items-center">
            <Link
              href="/"
              className="inline-flex items-center transition-transform duration-300 hover:scale-105"
            >
              <Image
                src="/logo.png"
                alt="Shiva Vishwakarma - Software Developer"
                width={168}
                height={56}
                className="h-10 sm:h-12 md:h-14 w-auto object-contain"
              />
            </Link>
          </div>

          {/* ============================================================== */}
          {/* CENTER: QUICK LINKS & COPYRIGHT */}
          {/* ============================================================== */}
          <div className="flex flex-col items-center gap-2 text-center">
            <nav aria-label="Footer navigation" className="flex flex-wrap items-center justify-center gap-x-1 gap-y-1 text-xs font-medium text-zinc-700">
              <Link href="/about" className="inline-flex items-center min-h-[38px] px-2.5 py-1.5 rounded-lg hover:text-black transition-colors">About</Link>
              <Link href="/#skills" className="inline-flex items-center min-h-[38px] px-2.5 py-1.5 rounded-lg hover:text-black transition-colors">Skills</Link>
              <Link href="/projects" className="inline-flex items-center min-h-[38px] px-2.5 py-1.5 rounded-lg hover:text-black transition-colors">Projects</Link>
              <Link href="/blogs" className="inline-flex items-center min-h-[38px] px-2.5 py-1.5 rounded-lg hover:text-black transition-colors">Blog</Link>
              <Link href="/#experience" className="inline-flex items-center min-h-[38px] px-2.5 py-1.5 rounded-lg hover:text-black transition-colors">Experience</Link>
              <Link href="/#education" className="inline-flex items-center min-h-[38px] px-2.5 py-1.5 rounded-lg hover:text-black transition-colors">Education</Link>
              <Link href="/contact" className="inline-flex items-center min-h-[38px] px-2.5 py-1.5 rounded-lg hover:text-black transition-colors">Contact</Link>
            </nav>
            <p className="text-xs sm:text-[13px] text-zinc-600 font-normal">
              © {new Date().getFullYear()} Shiva Vishwakarma · Software &amp; MERN Stack Developer in Lucknow.
            </p>
          </div>

          {/* ============================================================== */}
          {/* RIGHT: SOCIAL LINKS & BACK TO TOP BUTTON */}
          {/* ============================================================== */}
          <div className="flex items-center gap-2 sm:gap-2.5">
            {socialLinks.map((social) => (
              <a
                key={social.name}
                href={social.url}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={social.name}
                title={social.name}
                className="w-9 h-9 sm:w-10 sm:h-10 rounded-full border border-slate-200 bg-white flex items-center justify-center text-zinc-800 shadow-xs hover:border-black hover:bg-black hover:text-white transition-all duration-200 cursor-pointer active:scale-95"
              >
                {social.svg}
              </a>
            ))}

            {/* Back to top button */}
            <button
              onClick={scrollToTop}
              aria-label="Back to top"
              title="Back to top"
              className="w-9 h-9 sm:w-10 sm:h-10 rounded-full bg-black text-white flex items-center justify-center shadow-md hover:bg-zinc-800 hover:-translate-y-0.5 active:scale-95 transition-all duration-200 cursor-pointer ml-1 sm:ml-2"
            >
              <ArrowUp className="w-4 h-4 text-white" />
            </button>
          </div>

        </div>
      </div>
    </footer>
  );
}
