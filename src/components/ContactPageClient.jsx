'use client';

/* global process */

import { useEffect, useState } from 'react';
import Image from 'next/image';
import {
  AlertCircle,
  ArrowRight,
  CheckCircle2,
  Download,
  Edit3,
  LayoutGrid,
  Loader2,
  Mail,
  MapPin,
  MessageSquare,
  Phone,
  Rocket,
  Send,
  Share2,
  User,
} from 'lucide-react';
import { FaGithub, FaInstagram, FaLinkedinIn, FaYoutube } from 'react-icons/fa';
import { FaXTwitter } from 'react-icons/fa6';
import shivaImg from '../assets/shiva.png';

const QUICK_TOPICS = [
  'Web Development',
  'MERN Stack App',
  'E-Commerce Website',
  'Admin / ERP Panel',
  'Flutter Mobile App',
  'Full-Time / Hire',
];

export default function ContactPageClient() {
  const [selectedTopic, setSelectedTopic] = useState(QUICK_TOPICS[0]);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: QUICK_TOPICS[0],
    message: '',
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');
  const [cvDownloadUrl, setCvDownloadUrl] = useState('/Shiva_Vishwakarma_Resume.pdf');

  useEffect(() => {
    const apiBase = (process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5001/api').replace(
      /\/+$/,
      ''
    );
    fetch(`${apiBase}/cv`)
      .then((res) => res.json())
      .then((data) => {
        if (data?.success && data.data) {
          if (data.data.cloudinaryUrl) {
            setCvDownloadUrl(data.data.cloudinaryUrl);
          } else if (data.data.fileUrl) {
            const origin = apiBase.replace(/\/api$/, '');
            setCvDownloadUrl(`${origin}${data.data.fileUrl}`);
          }
        }
      })
      .catch(() => {});
  }, []);

  const handleTopicSelect = (topic) => {
    setSelectedTopic(topic);
    setFormData((prev) => ({ ...prev, subject: topic }));
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (name === 'subject' && QUICK_TOPICS.includes(value)) {
      setSelectedTopic(value);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!formData.name.trim() || !formData.email.trim() || !formData.message.trim()) return;

    setIsSubmitting(true);
    setErrorMessage('');

    try {
      const composedMessage = formData.subject
        ? `Subject: ${formData.subject}\n\n${formData.message.trim()}`
        : formData.message.trim();

      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          name: formData.name.trim(),
          email: formData.email.trim(),
          message: composedMessage,
        }),
      });

      const data = await response.json();

      if (response.ok && data.success) {
        setIsSubmitting(false);
        setIsSubmitted(true);
        setFormData({
          name: '',
          email: '',
          subject: selectedTopic,
          message: '',
        });
        setTimeout(() => setIsSubmitted(false), 6000);
      } else {
        throw new Error(data.message || 'Failed to send message. Please try again.');
      }
    } catch (err) {
      console.error('Contact Form Submission Error:', err);
      setIsSubmitting(false);
      setErrorMessage(err.message || 'Failed to send message. Please try again.');
      setTimeout(() => setErrorMessage(''), 6000);
    }
  };

  const socialLinks = [
    { name: 'GitHub', href: 'https://github.com/Shiva45-12', icon: FaGithub },
    {
      name: 'LinkedIn',
      href: 'https://www.linkedin.com/in/shiva-vishwakarma-b13888308',
      icon: FaLinkedinIn,
    },
    {
      name: 'Instagram',
      href: 'https://www.instagram.com/ram__bhakt_shiva_vishwakarma45?psln=MWF4cGFhMTZ0cWJrdQ==',
      icon: FaInstagram,
    },
    {
      name: 'YouTube',
      href: 'https://www.youtube.com/@ShivaVishwakarma-45',
      icon: FaYoutube,
    },
    { name: 'X (Twitter)', href: 'https://x.com/Shiva_45_12', icon: FaXTwitter },
  ];

  const scrollToForm = () => {
    const el = document.getElementById('drop-message-form');
    if (el) {
      const y = el.getBoundingClientRect().top + window.scrollY - 100;
      window.scrollTo({ top: Math.max(0, y), behavior: 'smooth' });
    }
  };

  return (
    <div className="space-y-8 sm:space-y-10">
      {/* ============================================================== */}
      {/* 2. TOP 4-COLUMN CONTACT INFO STRIP */}
      {/* ============================================================== */}
      <section aria-label="Direct Contact Details">
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {/* Phone Card */}
          <a
            href="tel:+918112580707"
            className="group flex items-center gap-3.5 rounded-[22px] border border-slate-200/90 bg-white px-5 py-4 shadow-[0_8px_26px_rgba(15,23,42,0.045)] transition-all hover:-translate-y-0.5 hover:border-slate-300 hover:shadow-[0_14px_32px_rgba(15,23,42,0.08)]"
          >
            <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-slate-200 bg-slate-50 text-zinc-900 transition-colors group-hover:bg-black group-hover:text-white">
              <Phone aria-hidden="true" className="h-4 w-4" />
            </span>
            <div className="min-w-0">
              <p className="text-[11px] font-bold uppercase tracking-wider text-slate-400">
                Phone
              </p>
              <p className="truncate text-sm font-extrabold text-zinc-900">+91 81125 80707</p>
              <p className="text-[11px] font-medium text-slate-500">Mon - Sat, 9AM - 9PM</p>
            </div>
          </a>

          {/* Email Card */}
          <a
            href="mailto:sv575014@gmail.com"
            className="group flex items-center gap-3.5 rounded-[22px] border border-slate-200/90 bg-white px-5 py-4 shadow-[0_8px_26px_rgba(15,23,42,0.045)] transition-all hover:-translate-y-0.5 hover:border-slate-300 hover:shadow-[0_14px_32px_rgba(15,23,42,0.08)]"
          >
            <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-slate-200 bg-slate-50 text-zinc-900 transition-colors group-hover:bg-black group-hover:text-white">
              <Mail aria-hidden="true" className="h-4 w-4" />
            </span>
            <div className="min-w-0">
              <p className="text-[11px] font-bold uppercase tracking-wider text-slate-400">
                Email
              </p>
              <p className="truncate text-sm font-extrabold text-zinc-900">sv575014@gmail.com</p>
              <p className="text-[11px] font-medium text-slate-500">I&apos;ll reply soon</p>
            </div>
          </a>

          {/* Location Card */}
          <div className="flex items-center gap-3.5 rounded-[22px] border border-slate-200/90 bg-white px-5 py-4 shadow-[0_8px_26px_rgba(15,23,42,0.045)]">
            <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-slate-200 bg-slate-50 text-zinc-900">
              <MapPin aria-hidden="true" className="h-4 w-4" />
            </span>
            <div className="min-w-0">
              <p className="text-[11px] font-bold uppercase tracking-wider text-slate-400">
                Location
              </p>
              <p className="truncate text-sm font-extrabold text-zinc-900">Lucknow, India</p>
              <p className="text-[11px] font-medium text-slate-500">Uttar Pradesh</p>
            </div>
          </div>

          {/* Follow Me Card */}
          <div className="flex items-center gap-3.5 rounded-[22px] border border-slate-200/90 bg-white px-5 py-4 shadow-[0_8px_26px_rgba(15,23,42,0.045)]">
            <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-slate-200 bg-slate-50 text-zinc-900">
              <Share2 aria-hidden="true" className="h-4 w-4" />
            </span>
            <div className="min-w-0 flex-1">
              <p className="mb-1.5 text-[11px] font-bold uppercase tracking-wider text-slate-400">
                Follow Me
              </p>
              <div className="flex flex-wrap items-center gap-1.5">
                {socialLinks.map((social) => {
                  const Icon = social.icon;
                  return (
                    <a
                      key={social.name}
                      href={social.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={social.name}
                      title={social.name}
                      className="flex h-7 w-7 items-center justify-center rounded-full bg-zinc-900 text-xs text-white transition-transform hover:scale-110 hover:bg-black"
                    >
                      <Icon aria-hidden="true" />
                    </a>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ============================================================== */}
      {/* 3. QUICK TOPIC PILLS ROW (Selects Subject in Form Automatically) */}
      {/* ============================================================== */}
      <div className="flex flex-wrap items-center justify-center gap-2.5">
        {QUICK_TOPICS.map((topic) => {
          const isActive = selectedTopic === topic;
          return (
            <button
              key={topic}
              type="button"
              onClick={() => handleTopicSelect(topic)}
              className={`rounded-full px-4 py-2 text-xs font-bold transition-all cursor-pointer sm:px-5 ${
                isActive
                  ? 'bg-black text-white shadow-[0_6px_16px_rgba(0,0,0,0.18)]'
                  : 'border border-slate-200/90 bg-white text-zinc-700 shadow-2xs hover:border-slate-300 hover:bg-slate-50 hover:text-black'
              }`}
            >
              {topic}
            </button>
          );
        })}
      </div>

      {/* ============================================================== */}
      {/* 4. MAIN 2-COLUMN SPLIT: DROP ME A MESSAGE + DARK FEATURE CARD */}
      {/* ============================================================== */}
      <section
        id="drop-message-form"
        aria-label="Send Message and Collaboration"
        className="grid grid-cols-1 items-stretch gap-6 lg:grid-cols-12 lg:gap-8"
      >
        {/* LEFT CARD: DROP ME A MESSAGE FORM (Cols 1-6) */}
        <div className="rounded-[32px] border border-slate-200/90 bg-white p-6 shadow-[0_14px_40px_rgba(15,23,42,0.055)] sm:p-8 lg:col-span-6">
          <div className="inline-flex items-center gap-2 rounded-full border border-slate-200 bg-slate-50 px-3.5 py-1.5 text-xs font-bold text-zinc-800">
            <MessageSquare aria-hidden="true" className="h-3.5 w-3.5 text-zinc-900" />
            <span>Send a Message</span>
          </div>

          <h2 className="mt-4 text-2xl font-black tracking-tight text-black sm:text-3xl">
            Drop Me a Message
          </h2>
          <p className="mt-2 text-xs leading-relaxed text-zinc-600 sm:text-sm">
            I&apos;d love to hear from you. Whether you have a project, opportunity, or just want to
            say hello!
          </p>

          <form onSubmit={handleSubmit} className="mt-6 space-y-4">
            {/* Name & Email Row */}
            <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2">
              <div className="relative">
                <label htmlFor="contact-name" className="sr-only">
                  Your Name
                </label>
                <User
                  aria-hidden="true"
                  className="pointer-events-none absolute top-1/2 left-4 h-4 w-4 -translate-y-1/2 text-zinc-500"
                />
                <input
                  id="contact-name"
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  placeholder="Your Name *"
                  required
                  disabled={isSubmitting}
                  className="w-full rounded-2xl border border-slate-200 bg-slate-50/70 py-3 pr-4 pl-10 text-xs font-medium text-zinc-900 placeholder:text-slate-400 focus:border-black focus:bg-white focus:outline-none sm:text-sm disabled:opacity-60"
                />
              </div>

              <div className="relative">
                <label htmlFor="contact-email" className="sr-only">
                  Your Email
                </label>
                <Mail
                  aria-hidden="true"
                  className="pointer-events-none absolute top-1/2 left-4 h-4 w-4 -translate-y-1/2 text-zinc-500"
                />
                <input
                  id="contact-email"
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="Your Email *"
                  required
                  disabled={isSubmitting}
                  className="w-full rounded-2xl border border-slate-200 bg-slate-50/70 py-3 pr-4 pl-10 text-xs font-medium text-zinc-900 placeholder:text-slate-400 focus:border-black focus:bg-white focus:outline-none sm:text-sm disabled:opacity-60"
                />
              </div>
            </div>

            {/* Subject Dropdown */}
            <div className="relative">
              <label htmlFor="contact-subject" className="sr-only">
                Subject
              </label>
              <LayoutGrid
                aria-hidden="true"
                className="pointer-events-none absolute top-1/2 left-4 h-4 w-4 -translate-y-1/2 text-zinc-500"
              />
              <select
                id="contact-subject"
                name="subject"
                value={formData.subject}
                onChange={handleChange}
                required
                disabled={isSubmitting}
                className="w-full appearance-none rounded-2xl border border-slate-200 bg-slate-50/70 py-3 pr-10 pl-10 text-xs font-semibold text-zinc-900 focus:border-black focus:bg-white focus:outline-none sm:text-sm disabled:opacity-60 cursor-pointer"
              >
                {QUICK_TOPICS.map((topic) => (
                  <option key={topic} value={topic}>
                    {topic}
                  </option>
                ))}
                <option value="General Enquiry">General Enquiry</option>
              </select>
            </div>

            {/* Message Textarea */}
            <div className="relative">
              <label htmlFor="contact-message" className="sr-only">
                Your Message
              </label>
              <Edit3
                aria-hidden="true"
                className="pointer-events-none absolute top-3.5 left-4 h-4 w-4 text-zinc-500"
              />
              <textarea
                id="contact-message"
                name="message"
                value={formData.message}
                onChange={handleChange}
                placeholder="Your Message *"
                rows={4}
                required
                disabled={isSubmitting}
                className="w-full resize-none rounded-2xl border border-slate-200 bg-slate-50/70 py-3 pr-4 pl-10 text-xs font-medium text-zinc-900 placeholder:text-slate-400 focus:border-black focus:bg-white focus:outline-none sm:text-sm disabled:opacity-60"
              />
            </div>

            {/* Feedback Alerts */}
            {errorMessage && (
              <div
                role="alert"
                className="flex items-center gap-2 rounded-2xl border border-red-200 bg-red-50 px-4 py-2.5 text-xs font-medium text-red-700"
              >
                <AlertCircle className="h-4 w-4 shrink-0 text-red-500" />
                <span>{errorMessage}</span>
              </div>
            )}

            {isSubmitted && (
              <div
                role="status"
                className="flex items-center gap-2 rounded-2xl border border-emerald-200 bg-emerald-50 px-4 py-2.5 text-xs font-semibold text-emerald-800"
              >
                <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-600" />
                <span>Message sent successfully! Shiva will get back to you shortly.</span>
              </div>
            )}

            {/* Submit Button */}
            <button
              type="submit"
              disabled={isSubmitting}
              className="inline-flex items-center justify-center gap-2.5 rounded-full bg-black px-7 py-3.5 text-xs font-bold text-white shadow-[0_8px_22px_rgba(0,0,0,0.2)] transition-all hover:-translate-y-0.5 hover:bg-zinc-800 active:scale-95 disabled:opacity-60 sm:text-sm cursor-pointer"
            >
              {isSubmitting ? (
                <>
                  <Loader2 className="h-4 w-4 animate-spin" />
                  <span>Sending Message...</span>
                </>
              ) : (
                <>
                  <Send aria-hidden="true" className="h-4 w-4" />
                  <span>Send Message</span>
                  <ArrowRight aria-hidden="true" className="h-4 w-4" />
                </>
              )}
            </button>
          </form>
        </div>

        {/* RIGHT CARD: DARK "LET'S WORK TOGETHER" + PORTRAIT CARD (Cols 7-12) */}
        <div className="relative flex min-h-[430px] flex-col justify-between overflow-hidden rounded-[32px] bg-gradient-to-br from-zinc-900 via-zinc-950 to-black p-6 text-white shadow-[0_22px_50px_rgba(15,23,42,0.22)] sm:p-8 lg:col-span-6">
          {/* Decorative Curved Orbit & Light Corner Shape */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute top-6 right-10 h-64 w-64 rounded-full border border-white/10"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-12 bottom-0 h-56 w-56 rotate-12 rounded-3xl bg-white/[0.06]"
          />

          {/* Top Left Text & Signature */}
          <div className="relative z-20 max-w-full sm:max-w-[58%]">
            <h2 className="text-2xl font-black leading-[1.15] tracking-tight text-white sm:text-3xl">
              Let&apos;s Work
              <br />
              Together
            </h2>

            <p className="mt-3 text-xs leading-relaxed text-zinc-300 sm:text-sm">
              I&apos;m always open to new projects, freelance opportunities, and Software Developer
              collaborations.
            </p>

            <p className="font-handwriting mt-6 -rotate-3 text-3xl font-bold tracking-wide text-white/95 sm:text-4xl">
              Shiva Vishwakarma
            </p>
          </div>

          {/* Shiva Transparent Cutout Positioned on Right */}
          <div className="pointer-events-none relative z-10 mx-auto mt-4 flex h-60 w-56 items-end justify-center sm:absolute sm:right-2 sm:bottom-0 sm:mt-0 sm:h-[88%] sm:w-[48%] lg:w-[50%]">
            <Image
              src={shivaImg}
              alt="Shiva Vishwakarma - Software Developer & MERN Stack Specialist"
              sizes="(max-width: 640px) 224px, 320px"
              quality={90}
              className="h-full w-auto object-contain object-bottom drop-shadow-[0_14px_26px_rgba(0,0,0,0.45)]"
            />
          </div>

          {/* Bottom Glass Action Pills */}
          <div className="relative z-20 mt-6 flex flex-wrap items-center gap-3 sm:mt-0">
            <a
              href={cvDownloadUrl}
              download="Shiva_Vishwakarma_Resume.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/10 px-5 py-2.5 text-xs font-bold text-white backdrop-blur-md transition-all hover:bg-white/20"
            >
              <span>Download CV</span>
              <Download aria-hidden="true" className="h-3.5 w-3.5" />
            </a>

            <a
              href="https://www.linkedin.com/in/shiva-vishwakarma-b13888308"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/10 px-5 py-2.5 text-xs font-bold text-white backdrop-blur-md transition-all hover:bg-white/20"
            >
              <FaLinkedinIn aria-hidden="true" className="h-3.5 w-3.5" />
              <span>Connect on LinkedIn</span>
            </a>
          </div>
        </div>
      </section>

      {/* ============================================================== */}
      {/* 5. LOCATION CARD WITH EMBEDDED LUCKNOW MAP */}
      {/* ============================================================== */}
      <section aria-labelledby="contact-location-heading">
        <div className="rounded-[32px] border border-slate-200/90 bg-white p-5 shadow-[0_14px_38px_rgba(15,23,42,0.05)] sm:p-6">
          <div className="grid grid-cols-1 items-center gap-6 lg:grid-cols-12">
            {/* Left Location Info */}
            <div className="px-2 lg:col-span-4">
              <div className="inline-flex items-center gap-1.5 text-xs font-bold text-zinc-800">
                <MapPin aria-hidden="true" className="h-4 w-4 text-zinc-900" />
                <span>Our Location</span>
              </div>

              <h2
                id="contact-location-heading"
                className="mt-2 text-2xl font-black tracking-tight text-black sm:text-[28px]"
              >
                Lucknow, India
              </h2>

              <p className="mt-2 text-xs leading-relaxed text-zinc-600 sm:text-sm">
                You can find me in Lucknow, Uttar Pradesh. Feel free to visit or connect with me
                online for web, ERP, and Flutter projects.
              </p>

              <a
                href="https://www.google.com/maps/search/?api=1&query=Lucknow,Uttar+Pradesh,India"
                target="_blank"
                rel="noopener noreferrer"
                className="mt-5 inline-flex items-center gap-2 rounded-full bg-black px-6 py-3 text-xs font-bold text-white shadow-md transition-all hover:-translate-y-0.5 hover:bg-zinc-800"
              >
                <span>Get Direction</span>
                <Send aria-hidden="true" className="h-3.5 w-3.5" />
              </a>
            </div>

            {/* Right Real Google Maps Interactive Frame */}
            <div className="relative h-60 w-full overflow-hidden rounded-[22px] border border-slate-200/90 bg-slate-100 sm:h-72 lg:col-span-8">
              <iframe
                title="Shiva Vishwakarma Location - Lucknow, Uttar Pradesh Google Map"
                src="https://maps.google.com/maps?q=Lucknow,%20Uttar%20Pradesh,%20India&t=&z=13&ie=UTF8&iwloc=&output=embed"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                allowFullScreen
                className="h-full w-full border-0"
              />
            </div>
          </div>
        </div>
      </section>

      {/* ============================================================== */}
      {/* 6. BOTTOM DARK CTA STRIP */}
      {/* ============================================================== */}
      <section aria-label="Start a Project Call to Action">
        <div className="relative overflow-hidden rounded-[30px] bg-gradient-to-r from-black via-zinc-950 to-zinc-900 px-6 py-7 text-white shadow-[0_22px_50px_rgba(15,23,42,0.22)] sm:px-10 sm:py-8">
          {/* Subtle Ambient Glow + Bottom-Right Dots */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-12 right-1/3 h-44 w-64 rounded-full bg-white/5 blur-2xl"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute right-6 bottom-4 hidden grid-cols-6 gap-2 opacity-20 sm:grid"
          >
            {Array.from({ length: 18 }).map((_, idx) => (
              <span key={idx} className="h-1 w-1 rounded-full bg-white" />
            ))}
          </div>

          <div className="relative z-10 flex flex-col items-start justify-between gap-5 sm:flex-row sm:items-center">
            <div className="flex items-center gap-4 sm:gap-5">
              <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl border border-white/15 bg-white/10 text-white">
                <Rocket aria-hidden="true" className="h-6 w-6 -rotate-12" />
              </span>
              <div>
                <h2 className="text-xl font-black tracking-tight text-white sm:text-2xl">
                  Let&apos;s Build Something Great Together!
                </h2>
                <p className="mt-1 text-xs text-zinc-300 sm:text-sm">
                  Your idea + My skills = Real Success
                </p>
              </div>
            </div>

            <button
              type="button"
              onClick={scrollToForm}
              className="group inline-flex shrink-0 items-center gap-2 rounded-full bg-white px-6 py-3 text-xs font-extrabold text-black shadow-lg transition-all hover:-translate-y-0.5 hover:bg-zinc-100 sm:text-sm cursor-pointer"
            >
              <span>Start a Project</span>
              <ArrowRight
                aria-hidden="true"
                className="h-4 w-4 transition-transform group-hover:translate-x-1"
              />
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
