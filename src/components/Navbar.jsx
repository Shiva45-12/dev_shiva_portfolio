'use client';
/* global process */

import { useState, useEffect } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Download, Menu, X, Home, ArrowUpRight, Send } from 'lucide-react';

export default function Navbar() {
  const pathname = usePathname();
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [cvDownloadUrl, setCvDownloadUrl] = useState('/Shiva_Vishwakarma_Resume.pdf');

  useEffect(() => {
    const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5001/api';
    fetch(`${API_URL}/cv`)
      .then((r) => r.json())
      .then((d) => {
        if (d?.success && d.data) {
          if (d.data.cloudinaryUrl) {
            setCvDownloadUrl(d.data.cloudinaryUrl);
          } else if (d.data.fileUrl) {
            const base = API_URL.replace('/api', '');
            setCvDownloadUrl(`${base}${d.data.fileUrl}`);
          }
        }
      })
      .catch(() => {});
  }, []);

  const navLinks = [
    { name: 'Home', href: '/', hasIcon: true },
    { name: 'About', href: '/about' },
    { name: 'Projects', href: '/projects' },
    { name: 'Blog', href: '/blogs' },
  ];

  const isRouteActive = (href) => {
    if (href === '/') return pathname === '/';
    return pathname === href || pathname.startsWith(`${href}/`);
  };

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const isContactActive = isRouteActive('/contact');

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled
          ? 'py-2 bg-white/80 backdrop-blur-xl shadow-[0_2px_15px_rgba(0,0,0,0.06)]'
          : 'py-2 sm:py-3 bg-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between gap-3 sm:gap-4">
          
          {/* ============================================================== */}
          {/* LEFT: BRAND PILL CAPSULE (Logo + Shiva Vishwakarma + Software Developer) */}
          {/* ============================================================== */}
          <Link
            href="/"
            className="group inline-flex items-center select-none cursor-pointer"
          >
            <div className="rounded-full bg-white/95 hover:bg-white shadow-[0_2px_14px_rgba(0,0,0,0.07)] border border-slate-200/80 px-3.5 sm:px-4 py-1.5 flex items-center transition-all duration-300 hover:shadow-[0_4px_18px_rgba(0,0,0,0.1)] hover:scale-[1.01]">
              <Image
                src="/logo.png"
                alt="Shiva Vishwakarma - Software Developer"
                width={144}
                height={48}
                priority
                className="h-6 sm:h-7 md:h-8 w-auto object-contain transition-transform duration-300 group-hover:scale-[1.01]"
              />
            </div>
          </Link>

          {/* ============================================================== */}
          {/* CENTER: FLOATING NAVIGATION LINKS PILL CAPSULE */}
          {/* ============================================================== */}
          <nav
            aria-label="Primary navigation"
            className="hidden lg:flex items-center rounded-full bg-white/95 shadow-[0_2px_18px_rgba(0,0,0,0.07)] border border-slate-200/80 p-1 gap-1 select-none backdrop-blur-md"
          >
            {navLinks.map((link) => {
              const isActive = isRouteActive(link.href);
              return (
                <Link
                  key={link.name}
                  href={link.href}
                  aria-current={isActive ? 'page' : undefined}
                  className={`inline-flex items-center justify-center px-4 py-1.5 rounded-full text-xs sm:text-sm transition-all duration-300 cursor-pointer ${
                    isActive
                      ? 'bg-black text-white font-semibold shadow-[0_2px_8px_rgba(0,0,0,0.25)]'
                      : 'text-zinc-700 hover:text-black font-medium hover:bg-zinc-100/80'
                  }`}
                >
                  {link.hasIcon && (
                    <Home
                      className={`w-3.5 h-3.5 mr-1.5 transition-colors ${
                        isActive ? 'text-white fill-current' : 'text-zinc-600'
                      }`}
                    />
                  )}
                  <span>{link.name}</span>
                </Link>
              );
            })}
          </nav>

          {/* ============================================================== */}
          {/* RIGHT: CONTACT ME SOLID BLACK PILL BUTTON */}
          {/* ============================================================== */}
          <div className="flex items-center gap-2 sm:gap-3">
            {/* Desktop / Tablet Contact Me */}
            <Link
              href="/contact"
              aria-current={isContactActive ? 'page' : undefined}
              className={`hidden sm:inline-flex items-center gap-1.5 px-4 sm:px-5 py-2 rounded-full text-xs sm:text-sm font-semibold text-white bg-black hover:bg-zinc-800 shadow-[0_2px_12px_rgba(0,0,0,0.18)] hover:shadow-[0_4px_16px_rgba(0,0,0,0.25)] transition-all duration-200 group cursor-pointer ${
                isContactActive ? 'ring-2 ring-zinc-900 ring-offset-2' : ''
              }`}
            >
              <span>Contact Me</span>
              <Send className="w-3.5 h-3.5 text-white group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform duration-200" />
            </Link>

            {/* Mobile Contact Me (Compact Pill) */}
            <Link
              href="/contact"
              aria-current={isContactActive ? 'page' : undefined}
              className={`inline-flex sm:hidden items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-semibold text-white bg-black shadow-md cursor-pointer ${
                isContactActive ? 'ring-2 ring-zinc-900 ring-offset-1' : ''
              }`}
            >
              <span>Contact</span>
              <Send className="w-3 h-3 text-white" />
            </Link>

            {/* Mobile Hamburger Toggle Button */}
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="p-1.5 sm:p-2 rounded-full bg-white shadow-[0_2px_10px_rgba(0,0,0,0.08)] border border-slate-200 text-zinc-800 hover:text-black hover:bg-zinc-50 transition-colors lg:hidden cursor-pointer"
              aria-label="Toggle Navigation Menu"
            >
              {isOpen ? <X className="w-4 h-4 text-black" /> : <Menu className="w-4 h-4 text-zinc-800" />}
            </button>
          </div>

        </div>
      </div>

      {/* ============================================================== */}
      {/* MOBILE RESPONSIVE SLIDE-DOWN DRAWER MENU */}
      {/* ============================================================== */}
      {isOpen && (
        <div className="lg:hidden max-w-7xl mx-auto px-4 sm:px-6 pt-2">
          <div className="rounded-3xl bg-white/95 backdrop-blur-2xl border border-slate-200 shadow-2xl p-4 text-left transition-all duration-300">
            <div className="flex flex-col gap-1">
              {navLinks.map((link) => {
                const isActive = isRouteActive(link.href);
                return (
                  <Link
                    key={link.name}
                    href={link.href}
                    aria-current={isActive ? 'page' : undefined}
                    onClick={() => setIsOpen(false)}
                    className={`flex items-center justify-between px-3.5 py-2.5 rounded-2xl text-sm transition-all ${
                      isActive
                        ? 'bg-black text-white font-semibold shadow-md'
                        : 'text-zinc-700 hover:text-black hover:bg-zinc-100 font-medium'
                    }`}
                  >
                    <div className="flex items-center gap-2.5">
                      {link.hasIcon && (
                        <Home className={`w-4 h-4 ${isActive ? 'text-white fill-current' : 'text-zinc-600'}`} />
                      )}
                      <span>{link.name}</span>
                    </div>
                    <ArrowUpRight className={`w-3.5 h-3.5 ${isActive ? 'text-white' : 'text-zinc-400'}`} />
                  </Link>
                );
              })}

              <div className="pt-2 mt-1 border-t border-slate-200 flex flex-col gap-2">
                <Link
                  href="/contact"
                  aria-current={isContactActive ? 'page' : undefined}
                  onClick={() => setIsOpen(false)}
                  className="w-full flex items-center justify-center gap-2 py-2.5 px-4 rounded-2xl text-sm font-semibold text-white bg-black hover:bg-zinc-800 shadow-md cursor-pointer"
                >
                  <span>Contact Me</span>
                  <Send className="w-3.5 h-3.5 text-white" />
                </Link>
                <a
                  href={cvDownloadUrl}
                  download="Shiva_Vishwakarma_Resume.pdf"
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => setIsOpen(false)}
                  className="w-full flex items-center justify-center gap-2 py-2.5 px-4 rounded-2xl text-sm font-semibold text-zinc-900 bg-slate-100 hover:bg-slate-200 border border-slate-200 transition-colors cursor-pointer"
                >
                  <span>Download CV</span>
                  <Download className="w-3.5 h-3.5 text-zinc-700" />
                </a>
              </div>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
