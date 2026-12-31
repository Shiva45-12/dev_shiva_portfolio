'use client';

/* global process */

import { useEffect, useMemo, useRef, useState } from 'react';
import Link from 'next/link';
import {
  Calendar,
  Eye,
  User,
  Clock,
  ChevronDown,
  ChevronUp,
  ListOrdered,
  Send,
  Phone,
  CheckCircle2,
  AlertCircle,
  Copy,
  Check,
  ArrowRight,
  Sparkles,
  BookOpen,
} from 'lucide-react';
import { FaWhatsapp, FaFacebookF, FaTwitter, FaLinkedinIn } from 'react-icons/fa';
import {
  formatBlogDate,
  formatBlogReadTime,
  getBlogSlug,
  resolveBlogImage,
} from '../utils/blogUtils';

const API_URL = (process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5001/api').replace(/\/+$/, '');

export default function BlogDetailClient({
  blog,
  processedHtml,
  headings = [],
  recentBlogs = [],
  canonicalUrl,
  coverUrl,
}) {
  const slug = getBlogSlug(blog);
  const [views, setViews] = useState(Number(blog?.views || 0));
  const [isExpanded, setIsExpanded] = useState(false);
  const [activeHeadingId, setActiveHeadingId] = useState(headings[0]?.id || '');
  const [openFaqIndex, setOpenFaqIndex] = useState(0);
  const [copied, setCopied] = useState(false);

  // Blog Enquiry state
  const [enquiryName, setEnquiryName] = useState('');
  const [enquiryPhone, setEnquiryPhone] = useState('');
  const [enquiryMessage, setEnquiryMessage] = useState('');
  const [enquiryStatus, setEnquiryStatus] = useState({ type: '', text: '' });
  const [submittingEnquiry, setSubmittingEnquiry] = useState(false);

  const viewCountedRef = useRef(false);

  const faqs = Array.isArray(blog?.faqs)
    ? blog.faqs.filter((f) => f?.question?.trim() && f?.answer?.trim())
    : [];

  const tags = Array.isArray(blog?.tags)
    ? blog.tags.map((t) => String(t).trim()).filter(Boolean)
    : [];

  const shouldOfferCollapse = useMemo(() => {
    const rawLen = String(processedHtml || '').length;
    return rawLen > 1800 || headings.length > 3;
  }, [processedHtml, headings.length]);

  // Increment view count once on mount
  useEffect(() => {
    if (!slug || viewCountedRef.current) return;
    viewCountedRef.current = true;

    const controller = new AbortController();
    fetch(`${API_URL}/blogs/public/${encodeURIComponent(slug)}/view`, {
      method: 'POST',
      signal: controller.signal,
    })
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => {
        if (data?.success && typeof data?.data?.views === 'number') {
          setViews(data.data.views);
        }
      })
      .catch(() => {
        // Non-critical telemetry; ignore transient errors
      });

    return () => controller.abort();
  }, [slug]);

  // Highlight active heading while reading when expanded
  useEffect(() => {
    if (headings.length === 0) return;

    const handleScroll = () => {
      const offset = 150;
      let currentId = headings[0].id;
      for (const h of headings) {
        const el = document.getElementById(h.id);
        if (el) {
          const top = el.getBoundingClientRect().top;
          if (top <= offset) {
            currentId = h.id;
          }
        }
      }
      setActiveHeadingId(currentId);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, [headings]);

  const scrollToSection = (id) => {
    setIsExpanded(true);
    setActiveHeadingId(id);

    requestAnimationFrame(() => {
      setTimeout(() => {
        const target = document.getElementById(id);
        if (target) {
          const y = target.getBoundingClientRect().top + window.scrollY - 110;
          window.scrollTo({ top: Math.max(0, y), behavior: 'smooth' });
        }
      }, 60);
    });
  };

  const shareText = encodeURIComponent(blog?.title || 'Check out this article by Shiva Vishwakarma');
  const shareUrl = encodeURIComponent(canonicalUrl || `https://www.shivavishwakarma.tech/blogs/${slug}`);

  const shareLinks = [
    {
      name: 'WhatsApp',
      href: `https://api.whatsapp.com/send?text=${shareText}%20${shareUrl}`,
      icon: FaWhatsapp,
      className: 'bg-[#25D366] text-white hover:bg-[#1ebe5d]',
    },
    {
      name: 'Facebook',
      href: `https://www.facebook.com/sharer/sharer.php?u=${shareUrl}`,
      icon: FaFacebookF,
      className: 'bg-[#1877F2] text-white hover:bg-[#1465d3]',
    },
    {
      name: 'X (Twitter)',
      href: `https://twitter.com/intent/tweet?url=${shareUrl}&text=${shareText}`,
      icon: FaTwitter,
      className: 'bg-zinc-900 text-white hover:bg-black',
    },
    {
      name: 'LinkedIn',
      href: `https://www.linkedin.com/sharing/share-offsite/?url=${shareUrl}`,
      icon: FaLinkedinIn,
      className: 'bg-[#0A66C2] text-white hover:bg-[#08529e]',
    },
  ];

  const handleCopyLink = async () => {
    try {
      await navigator.clipboard.writeText(canonicalUrl || window.location.href);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      setCopied(false);
    }
  };

  const handleEnquirySubmit = async (e) => {
    e.preventDefault();
    setEnquiryStatus({ type: '', text: '' });

    const cleanName = enquiryName.trim();
    const digits = enquiryPhone.replace(/\D/g, '');
    const normalizedPhone =
      digits.length === 12 && digits.startsWith('91') ? digits.slice(2) : digits;

    if (cleanName.length < 2) {
      setEnquiryStatus({ type: 'error', text: 'Please enter your name.' });
      return;
    }

    if (!/^\d{10}$/.test(normalizedPhone)) {
      setEnquiryStatus({
        type: 'error',
        text: 'Please enter a valid 10-digit mobile number.',
      });
      return;
    }

    setSubmittingEnquiry(true);
    try {
      const response = await fetch('/api/blog-enquiry', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: cleanName,
          phone: normalizedPhone,
          message: enquiryMessage.trim(),
          blogTitle: blog?.title || '',
          blogSlug: slug,
        }),
      });

      const result = await response.json();
      if (!response.ok || !result?.success) {
        throw new Error(result?.message || 'Unable to submit enquiry right now.');
      }

      setEnquiryStatus({
        type: 'success',
        text: result.message || 'Enquiry submitted successfully!',
      });
      setEnquiryName('');
      setEnquiryPhone('');
      setEnquiryMessage('');
    } catch (err) {
      setEnquiryStatus({
        type: 'error',
        text: err?.message || 'Something went wrong. Please try again.',
      });
    } finally {
      setSubmittingEnquiry(false);
    }
  };

  const dateFormatted = formatBlogDate(blog?.publishedAt || blog?.createdAt);
  const authorName = blog?.authorName || 'Shiva Vishwakarma';
  const authorRole = blog?.authorRole || 'Software & MERN Stack Developer';

  return (
    <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-10">
      {/* LEFT MAIN COLUMN (8 cols) */}
      <article className="min-w-0 space-y-7 lg:col-span-8">
        {/* Author, Meta & Share Bar */}
        <div className="flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-slate-200/80 bg-white px-5 py-4 shadow-[0_6px_24px_rgba(15,23,42,0.03)]">
          <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-xs font-medium text-slate-600 sm:text-[13px]">
            <div className="inline-flex items-center gap-2">
              <span className="flex h-7 w-7 items-center justify-center rounded-full bg-zinc-900 text-white">
                <User aria-hidden="true" className="h-3.5 w-3.5" />
              </span>
              <span>
                By: <strong className="font-bold text-zinc-900">{authorName}</strong>
                {authorRole ? <span className="text-slate-500"> ({authorRole})</span> : null}
              </span>
            </div>

            <div className="inline-flex items-center gap-1.5 text-slate-500">
              <Calendar aria-hidden="true" className="h-3.5 w-3.5 text-zinc-700" />
              <time dateTime={blog?.publishedAt || blog?.createdAt || ''}>{dateFormatted}</time>
            </div>

            <div className="inline-flex items-center gap-1.5 text-slate-500">
              <Clock aria-hidden="true" className="h-3.5 w-3.5 text-zinc-700" />
              <span>{formatBlogReadTime(blog)}</span>
            </div>

            <div className="inline-flex items-center gap-1.5 text-slate-500">
              <Eye aria-hidden="true" className="h-3.5 w-3.5 text-zinc-700" />
              <span>{views} Views</span>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <span className="mr-1 text-xs font-semibold text-slate-500">Share:</span>
            {shareLinks.map((item) => {
              const Icon = item.icon;
              return (
                <a
                  key={item.name}
                  href={item.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`Share on ${item.name}`}
                  title={`Share on ${item.name}`}
                  className={`flex h-8 w-8 items-center justify-center rounded-full text-xs transition-transform hover:scale-105 ${item.className}`}
                >
                  <Icon aria-hidden="true" />
                </a>
              );
            })}
          </div>
        </div>

        {/* Excerpt Highlight Box */}
        {blog?.excerpt && (
          <div className="rounded-r-2xl rounded-l-md border border-slate-200/80 border-l-4 border-l-zinc-900 bg-slate-50/90 px-5 py-4 sm:px-6 sm:py-5">
            <p className="text-[15px] leading-relaxed font-medium text-slate-700 sm:text-base">
              {blog.excerpt}
            </p>
          </div>
        )}

        {/* Featured Cover Image */}
        <figure className="overflow-hidden rounded-2xl border border-slate-200/80 bg-white shadow-[0_10px_30px_rgba(15,23,42,0.04)]">
          <img
            src={coverUrl || resolveBlogImage(blog)}
            alt={blog?.imageAlt || blog?.title}
            className="h-auto max-h-[480px] w-full object-cover"
          />
        </figure>

        {/* Rich HTML Article Body with Read More / Show Less Toggle */}
        <div className="rounded-2xl border border-slate-200/80 bg-white p-6 shadow-[0_6px_25px_rgba(15,23,42,0.03)] sm:p-8">
          <div className="relative">
            <div
              className={`blog-rich-content text-[15.5px] leading-[1.8] text-slate-700 transition-all duration-300 [&_a]:font-semibold [&_a]:text-zinc-900 [&_a]:underline [&_a]:underline-offset-2 [&_blockquote]:my-5 [&_blockquote]:rounded-r-xl [&_blockquote]:border-l-4 [&_blockquote]:border-zinc-900 [&_blockquote]:bg-slate-50 [&_blockquote]:px-5 [&_blockquote]:py-3.5 [&_blockquote]:italic [&_blockquote]:text-slate-700 [&_code]:rounded [&_code]:bg-slate-100 [&_code]:px-1.5 [&_code]:py-0.5 [&_code]:text-[13px] [&_code]:font-mono [&_code]:text-zinc-900 [&_h2]:mt-8 [&_h2]:mb-3.5 [&_h2]:scroll-mt-28 [&_h2]:text-2xl [&_h2]:font-extrabold [&_h2]:tracking-tight [&_h2]:text-zinc-900 [&_h3]:mt-6 [&_h3]:mb-2.5 [&_h3]:scroll-mt-28 [&_h3]:text-xl [&_h3]:font-bold [&_h3]:text-zinc-900 [&_img]:my-5 [&_img]:h-auto [&_img]:max-w-full [&_img]:rounded-xl [&_img]:border [&_img]:border-slate-200 [&_ol]:mb-4 [&_ol]:list-decimal [&_ol]:space-y-2 [&_ol]:pl-6 [&_p]:mb-4 [&_pre]:my-5 [&_pre]:overflow-x-auto [&_pre]:rounded-xl [&_pre]:bg-zinc-950 [&_pre]:p-4 [&_pre]:text-sm [&_pre]:text-slate-100 [&_pre_code]:bg-transparent [&_pre_code]:p-0 [&_pre_code]:text-slate-100 [&_table]:my-5 [&_table]:w-full [&_table]:border-collapse [&_td]:border [&_td]:border-slate-200 [&_td]:px-3.5 [&_td]:py-2.5 [&_th]:border [&_th]:border-slate-200 [&_th]:bg-slate-50 [&_th]:px-3.5 [&_th]:py-2.5 [&_th]:text-left [&_th]:font-bold [&_th]:text-zinc-900 [&_ul]:mb-4 [&_ul]:list-disc [&_ul]:space-y-2 [&_ul]:pl-6 ${
                shouldOfferCollapse && !isExpanded ? 'max-h-[760px] overflow-hidden' : ''
              }`}
              dangerouslySetInnerHTML={{
                __html: processedHtml || `<p>${blog?.excerpt || ''}</p>`,
              }}
            />

            {shouldOfferCollapse && !isExpanded && (
              <div
                aria-hidden="true"
                className="pointer-events-none absolute right-0 bottom-0 left-0 h-28 bg-gradient-to-t from-white via-white/90 to-transparent"
              />
            )}
          </div>

          {shouldOfferCollapse && (
            <div className="mt-6 flex justify-center">
              <button
                type="button"
                onClick={() => setIsExpanded((prev) => !prev)}
                className="inline-flex items-center gap-2 rounded-full border border-zinc-900 bg-zinc-900 px-6 py-2.5 text-xs font-bold tracking-wide text-white shadow-sm transition-all hover:bg-black hover:shadow-md cursor-pointer"
              >
                <span>{isExpanded ? 'Show Less' : 'Read More'}</span>
                {isExpanded ? (
                  <ChevronUp className="h-4 w-4" />
                ) : (
                  <ChevronDown className="h-4 w-4" />
                )}
              </button>
            </div>
          )}

          {/* Topic Tags */}
          {tags.length > 0 && (
            <div className="mt-8 flex flex-wrap items-center gap-2 border-t border-slate-100 pt-5">
              <span className="mr-1 text-xs font-bold uppercase tracking-wider text-slate-600">
                Topics:
              </span>
              {tags.map((tag) => (
                <span
                  key={tag}
                  className="rounded-full border border-slate-200 bg-slate-50 px-3 py-1 text-xs font-semibold text-zinc-700"
                >
                  #{tag}
                </span>
              ))}
            </div>
          )}
        </div>

        {/* Bottom Share Article Card */}
        <div className="flex flex-col justify-between gap-4 rounded-2xl border border-slate-200/80 bg-white p-6 shadow-[0_6px_24px_rgba(15,23,42,0.03)] sm:flex-row sm:items-center">
          <div>
            <h2 className="text-base font-bold text-zinc-900">Share Article</h2>
            <p className="mt-0.5 text-xs text-slate-500">
              Found this guide useful? Share it with your team or network.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            {shareLinks.map((item) => {
              const Icon = item.icon;
              return (
                <a
                  key={item.name}
                  href={item.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`Share article on ${item.name}`}
                  className={`flex h-9 w-9 items-center justify-center rounded-full text-sm transition-transform hover:scale-105 ${item.className}`}
                >
                  <Icon aria-hidden="true" />
                </a>
              );
            })}

            <button
              type="button"
              onClick={handleCopyLink}
              className="inline-flex h-9 items-center gap-1.5 rounded-full border border-slate-200 bg-slate-50 px-3.5 text-xs font-semibold text-zinc-800 transition-colors hover:bg-slate-100 cursor-pointer"
            >
              {copied ? (
                <>
                  <Check className="h-3.5 w-3.5 text-emerald-600" />
                  <span>Copied!</span>
                </>
              ) : (
                <>
                  <Copy className="h-3.5 w-3.5" />
                  <span>Copy Link</span>
                </>
              )}
            </button>
          </div>
        </div>

        {/* Frequently Asked Questions Accordion */}
        {faqs.length > 0 && (
          <section
            aria-labelledby="blog-faq-heading"
            className="rounded-2xl border border-slate-200/80 bg-white p-6 shadow-[0_6px_24px_rgba(15,23,42,0.03)] sm:p-8"
          >
            <div className="mb-6 flex items-center gap-3">
              <span aria-hidden="true" className="h-6 w-1 rounded-full bg-zinc-900" />
              <h2 id="blog-faq-heading" className="text-xl font-extrabold text-zinc-900 sm:text-2xl">
                Frequently Asked Questions
              </h2>
            </div>

            <div className="space-y-3">
              {faqs.map((faq, idx) => {
                const isOpen = openFaqIndex === idx;
                return (
                  <div
                    key={`${faq.question}-${idx}`}
                    className={`overflow-hidden rounded-xl border transition-colors ${
                      isOpen
                        ? 'border-zinc-900/30 bg-slate-50/70'
                        : 'border-slate-200/90 bg-white hover:border-slate-300'
                    }`}
                  >
                    <button
                      type="button"
                      onClick={() => setOpenFaqIndex(isOpen ? -1 : idx)}
                      aria-expanded={isOpen}
                      className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left text-sm font-bold text-zinc-900 sm:text-[15px] cursor-pointer"
                    >
                      <span>{faq.question}</span>
                      <ChevronDown
                        aria-hidden="true"
                        className={`h-4 w-4 shrink-0 text-zinc-700 transition-transform duration-200 ${
                          isOpen ? 'rotate-180' : ''
                        }`}
                      />
                    </button>
                    {isOpen && (
                      <div className="border-t border-slate-200/70 px-5 py-4 text-sm leading-relaxed text-slate-600">
                        {faq.answer}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </section>
        )}
      </article>

      {/* RIGHT STICKY SIDEBAR (4 cols) */}
      <aside className="lg:col-span-4">
        <div className="space-y-6 lg:sticky lg:top-24">
          {/* Table of Contents */}
          {headings.length > 0 && (
            <div className="rounded-2xl border border-slate-200/80 bg-white p-5 shadow-[0_6px_24px_rgba(15,23,42,0.03)]">
              <div className="mb-4 flex items-center gap-2 border-b border-slate-100 pb-3">
                <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-zinc-900 text-white">
                  <ListOrdered aria-hidden="true" className="h-3.5 w-3.5" />
                </span>
                <h2 className="text-sm font-extrabold tracking-tight text-zinc-900">
                  Table of Contents
                </h2>
              </div>

              <nav aria-label="Table of Contents" className="max-h-72 space-y-1 overflow-y-auto pr-1">
                {headings.map((heading) => {
                  const isActive = activeHeadingId === heading.id;
                  return (
                    <button
                      key={heading.id}
                      type="button"
                      onClick={() => scrollToSection(heading.id)}
                      className={`block w-full rounded-lg px-3 py-2 text-left text-[13px] leading-snug transition-colors cursor-pointer ${
                        heading.level === 3 ? 'pl-6' : ''
                      } ${
                        isActive
                          ? 'bg-zinc-900 font-semibold text-white'
                          : 'text-slate-600 hover:bg-slate-100 hover:text-zinc-900'
                      }`}
                    >
                      {heading.text}
                    </button>
                  );
                })}
              </nav>
            </div>
          )}

          {/* Blog Enquiry Form Card */}
          <div className="rounded-2xl border border-slate-200/80 bg-white p-5 shadow-[0_6px_24px_rgba(15,23,42,0.03)] sm:p-6">
            <div className="mb-4">
              <h2 className="text-base font-extrabold text-zinc-900">Blog Enquiry</h2>
              <p className="mt-1 text-xs leading-relaxed text-slate-500">
                Have a question or want to build something similar? Leave your number and Shiva will call you back.
              </p>
            </div>

            <form onSubmit={handleEnquirySubmit} className="space-y-3.5">
              <div>
                <label htmlFor="blog-enquiry-name" className="sr-only">
                  Your Name
                </label>
                <input
                  id="blog-enquiry-name"
                  type="text"
                  required
                  value={enquiryName}
                  onChange={(e) => setEnquiryName(e.target.value)}
                  placeholder="Your Name *"
                  className="w-full rounded-xl border border-slate-200 bg-slate-50/70 px-3.5 py-2.5 text-sm text-zinc-900 placeholder:text-slate-500 focus:border-zinc-900 focus:bg-white focus:outline-none transition-colors"
                />
              </div>

              <div>
                <label htmlFor="blog-enquiry-phone" className="sr-only">
                  10-Digit Mobile
                </label>
                <input
                  id="blog-enquiry-phone"
                  type="tel"
                  required
                  inputMode="numeric"
                  maxLength={13}
                  value={enquiryPhone}
                  onChange={(e) => setEnquiryPhone(e.target.value)}
                  placeholder="10-Digit Mobile *"
                  className="w-full rounded-xl border border-slate-200 bg-slate-50/70 px-3.5 py-2.5 text-sm text-zinc-900 placeholder:text-slate-500 focus:border-zinc-900 focus:bg-white focus:outline-none transition-colors"
                />
              </div>

              <div>
                <label htmlFor="blog-enquiry-msg" className="sr-only">
                  Write your query or message (Optional)
                </label>
                <textarea
                  id="blog-enquiry-msg"
                  rows={3}
                  value={enquiryMessage}
                  onChange={(e) => setEnquiryMessage(e.target.value)}
                  placeholder="Write your query or message (Optional)..."
                  className="w-full resize-none rounded-xl border border-slate-200 bg-slate-50/70 px-3.5 py-2.5 text-sm text-zinc-900 placeholder:text-slate-500 focus:border-zinc-900 focus:bg-white focus:outline-none transition-colors"
                />
              </div>

              {enquiryStatus.text && (
                <div
                  role="status"
                  className={`flex items-start gap-2 rounded-xl px-3 py-2.5 text-xs font-medium ${
                    enquiryStatus.type === 'success'
                      ? 'bg-emerald-50 text-emerald-800 border border-emerald-200'
                      : 'bg-rose-50 text-rose-700 border border-rose-200'
                  }`}
                >
                  {enquiryStatus.type === 'success' ? (
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0" />
                  ) : (
                    <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
                  )}
                  <span>{enquiryStatus.text}</span>
                </div>
              )}

              <button
                type="submit"
                disabled={submittingEnquiry}
                className="flex w-full items-center justify-center gap-2 rounded-xl bg-zinc-900 px-4 py-3 text-xs font-bold tracking-wide text-white shadow-sm transition-all hover:bg-black disabled:opacity-60 cursor-pointer"
              >
                <Send aria-hidden="true" className="h-3.5 w-3.5" />
                <span>{submittingEnquiry ? 'Submitting...' : 'Submit Enquiry'}</span>
              </button>
            </form>
          </div>

          {/* Recent Articles Sidebar */}
          {recentBlogs.length > 0 && (
            <div className="rounded-2xl border border-slate-200/80 bg-white p-5 shadow-[0_6px_24px_rgba(15,23,42,0.03)]">
              <div className="mb-4 flex items-center justify-between border-b border-slate-100 pb-3">
                <div className="flex items-center gap-2">
                  <BookOpen aria-hidden="true" className="h-4 w-4 text-zinc-800" />
                  <h2 className="text-sm font-extrabold text-zinc-900">Recent Articles</h2>
                </div>
                <Link
                  href="/blogs"
                  className="text-[11px] font-bold text-slate-500 hover:text-zinc-900 transition-colors"
                >
                  View All
                </Link>
              </div>

              <div className="space-y-3.5">
                {recentBlogs.map((item) => {
                  const itemSlug = getBlogSlug(item);
                  return (
                    <Link
                      key={item._id || itemSlug}
                      href={`/blogs/${encodeURIComponent(itemSlug)}`}
                      className="group flex items-start gap-3 rounded-xl p-1.5 transition-colors hover:bg-slate-50"
                    >
                      <img
                        src={resolveBlogImage(item)}
                        alt={item.imageAlt || item.title}
                        loading="lazy"
                        className="h-14 w-20 shrink-0 rounded-lg border border-slate-200/80 bg-slate-100 object-cover"
                      />
                      <div className="min-w-0 flex-1">
                        <h3 className="line-clamp-2 text-xs font-bold leading-snug text-zinc-900 group-hover:underline">
                          {item.title}
                        </h3>
                        <p className="mt-1 text-[11px] font-medium text-slate-500">
                          {formatBlogDate(item.publishedAt || item.createdAt)}
                        </p>
                      </div>
                    </Link>
                  );
                })}
              </div>
            </div>
          )}

          {/* Dark Promo CTA Card */}
          <div className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-zinc-950 via-zinc-900 to-slate-900 p-6 text-white shadow-[0_14px_34px_rgba(15,23,42,0.18)]">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -top-10 -right-10 h-32 w-32 rounded-full bg-white/10 blur-2xl"
            />
            <div className="relative z-10 space-y-4">
              <div className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/10 px-3 py-1 text-[11px] font-semibold text-zinc-100">
                <Sparkles aria-hidden="true" className="h-3 w-3" />
                <span>Available for Projects</span>
              </div>

              <div>
                <h2 className="text-lg font-extrabold tracking-tight text-white">
                  Build Your Dream Software
                </h2>
                <p className="mt-1.5 text-xs leading-relaxed text-zinc-300">
                  Looking for a MERN Stack web app, Next.js business website, admin dashboard, or Flutter app in Lucknow?
                </p>
              </div>

              <div className="space-y-2.5 pt-1">
                <a
                  href="tel:+918112580707"
                  className="flex w-full items-center justify-center gap-2 rounded-xl border border-white/20 bg-white/10 px-4 py-2.5 text-xs font-bold text-white transition-colors hover:bg-white/20"
                >
                  <Phone aria-hidden="true" className="h-3.5 w-3.5" />
                  <span>+91 81125 80707</span>
                </a>

                <Link
                  href="/contact"
                  className="flex w-full items-center justify-center gap-2 rounded-xl bg-white px-4 py-2.5 text-xs font-bold text-zinc-950 transition-colors hover:bg-zinc-100"
                >
                  <span>Start a Project</span>
                  <ArrowRight aria-hidden="true" className="h-3.5 w-3.5" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </aside>
    </div>
  );
}
