'use client';

/* global process */

import { useEffect, useMemo, useState } from 'react';
import Link from 'next/link';
import { Calendar, Clock, Search, ArrowUpRight, BookOpen } from 'lucide-react';
import {
  formatBlogDate,
  getBlogSlug,
  isPublishedBlog,
  resolveBlogImage,
} from '../utils/blogUtils';

const API_URL = (process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5001/api').replace(/\/+$/, '');

export default function BlogsList({ initialBlogs }) {
  const [blogs, setBlogs] = useState(() => (Array.isArray(initialBlogs) ? initialBlogs : []));
  const [loading, setLoading] = useState(() => !Array.isArray(initialBlogs));
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');

  useEffect(() => {
    if (Array.isArray(initialBlogs)) return;

    let active = true;
    const loadBlogs = async () => {
      try {
        const res = await fetch(`${API_URL}/blogs`);
        const data = await res.json();
        if (active && res.ok && Array.isArray(data?.data)) {
          setBlogs(data.data.filter(isPublishedBlog));
        }
      } catch (error) {
        console.error('Failed to fetch blogs on client:', error);
      } finally {
        if (active) setLoading(false);
      }
    };

    loadBlogs();
    return () => {
      active = false;
    };
  }, [initialBlogs]);

  const categories = useMemo(() => {
    const set = new Set(['All']);
    blogs.forEach((b) => {
      if (b.category && String(b.category).trim()) {
        set.add(String(b.category).trim());
      }
    });
    return Array.from(set);
  }, [blogs]);

  const filteredBlogs = useMemo(() => {
    const q = searchQuery.toLowerCase().trim();
    return blogs.filter((blog) => {
      const cat = String(blog.category || 'General').trim();
      const matchesCategory = selectedCategory === 'All' || cat === selectedCategory;
      const matchesSearch =
        !q ||
        String(blog.title || '').toLowerCase().includes(q) ||
        String(blog.excerpt || '').toLowerCase().includes(q) ||
        cat.toLowerCase().includes(q) ||
        (Array.isArray(blog.tags) && blog.tags.some((t) => String(t).toLowerCase().includes(q)));

      return matchesCategory && matchesSearch;
    });
  }, [blogs, searchQuery, selectedCategory]);

  return (
    <div className="space-y-10">
      {/* Clean Filter & Search Toolbar (only shown when articles exist) */}
      {(blogs.length > 0 || loading) && (
        <div className="flex flex-col gap-4 rounded-2xl border border-slate-200/80 bg-white p-4 shadow-[0_6px_25px_rgba(15,23,42,0.03)] sm:flex-row sm:items-center sm:justify-between sm:px-6">
          {/* Category Pills */}
          <div className="flex flex-wrap items-center gap-2">
            {categories.map((cat) => {
              const active = selectedCategory === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setSelectedCategory(cat)}
                  className={`rounded-full px-4 py-1.5 text-xs font-semibold transition-all cursor-pointer ${
                    active
                      ? 'bg-zinc-900 text-white shadow-sm'
                      : 'bg-slate-100 text-slate-600 hover:bg-slate-200 hover:text-zinc-900'
                  }`}
                >
                  {cat}
                </button>
              );
            })}
          </div>

          {/* Search Input */}
          <div className="relative w-full sm:w-72">
            <Search
              aria-hidden="true"
              className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-slate-400"
            />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search articles, guides..."
              aria-label="Search blog articles"
              className="w-full rounded-xl border border-slate-200 bg-slate-50/70 py-2 pr-4 pl-10 text-sm text-zinc-900 placeholder:text-slate-400 focus:border-zinc-900 focus:bg-white focus:outline-none transition-colors"
            />
          </div>
        </div>
      )}

      {/* Loading Skeleton Grid */}
      {loading && (
        <div className="grid grid-cols-1 gap-7 md:grid-cols-2 lg:grid-cols-3">
          {[1, 2, 3, 4, 5, 6].map((n) => (
            <div
              key={n}
              className="overflow-hidden rounded-2xl border border-slate-200/80 bg-white shadow-xs animate-pulse"
            >
              <div className="aspect-[16/10] w-full bg-slate-200/70" />
              <div className="space-y-3 p-6">
                <div className="h-3.5 w-36 rounded bg-slate-200/70" />
                <div className="h-5 w-4/5 rounded bg-slate-200/80" />
                <div className="h-4 w-full rounded bg-slate-100" />
                <div className="h-4 w-2/3 rounded bg-slate-100" />
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Empty State */}
      {!loading && filteredBlogs.length === 0 && (
        <div className="rounded-3xl border border-slate-200/80 bg-white px-6 py-20 text-center shadow-xs">
          <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-slate-100 text-zinc-700">
            <BookOpen className="h-7 w-7" />
          </div>
          <h2 className="text-xl font-bold text-zinc-900">
            {blogs.length === 0 ? 'Articles Coming Soon' : 'No matching articles found'}
          </h2>
          <p className="mx-auto mt-2 max-w-md text-sm text-slate-500">
            {blogs.length === 0
              ? 'New technical guides, MERN Stack tutorials, and web development cost breakdowns will appear here once published.'
              : 'Try adjusting your search keywords or selecting another category.'}
          </p>
          {searchQuery && (
            <button
              type="button"
              onClick={() => {
                setSearchQuery('');
                setSelectedCategory('All');
              }}
              className="mt-5 rounded-full bg-zinc-900 px-5 py-2 text-xs font-semibold text-white hover:bg-black transition-colors cursor-pointer"
            >
              Reset Filters
            </button>
          )}
        </div>
      )}

      {/* 3-Column Blog Grid */}
      {!loading && filteredBlogs.length > 0 && (
        <div className="grid grid-cols-1 gap-7 md:grid-cols-2 lg:grid-cols-3">
          {filteredBlogs.map((blog) => {
            const slug = getBlogSlug(blog);
            const coverSrc = resolveBlogImage(blog);
            const dateLabel = formatBlogDate(blog.publishedAt || blog.createdAt);
            const readTimeLabel = blog.readTime || '3 min read';

            return (
              <article
                key={blog._id || slug}
                className="group flex h-full flex-col overflow-hidden rounded-2xl border border-slate-200/80 bg-white shadow-[0_8px_30px_rgba(15,23,42,0.04)] transition-all duration-300 hover:-translate-y-1.5 hover:border-slate-300/90 hover:shadow-[0_18px_40px_rgba(15,23,42,0.09)]"
              >
                <Link
                  href={`/blogs/${encodeURIComponent(slug)}`}
                  className="flex h-full flex-col"
                >
                  {/* 16:10 Cover Banner Image */}
                  <div className="relative aspect-[16/10] w-full overflow-hidden bg-slate-100">
                    <img
                      src={coverSrc}
                      alt={blog.imageAlt || blog.title}
                      loading="lazy"
                      className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                    />
                    {blog.category && (
                      <span className="absolute top-3 left-3 rounded-full border border-white/40 bg-zinc-900/85 px-3 py-1 text-[11px] font-semibold tracking-wide text-white backdrop-blur-xs">
                        {blog.category}
                      </span>
                    )}
                  </div>

                  {/* Card Body */}
                  <div className="flex flex-1 flex-col p-6">
                    {/* Date & Read Time Row */}
                    <div className="mb-3 flex flex-wrap items-center gap-4 text-xs font-medium text-slate-500">
                      <span className="inline-flex items-center gap-1.5">
                        <Calendar aria-hidden="true" className="h-3.5 w-3.5 text-zinc-700" />
                        <time dateTime={blog.publishedAt || blog.createdAt || ''}>
                          {dateLabel}
                        </time>
                      </span>
                      <span className="inline-flex items-center gap-1.5">
                        <Clock aria-hidden="true" className="h-3.5 w-3.5 text-zinc-700" />
                        <span>{readTimeLabel}</span>
                      </span>
                    </div>

                    {/* Title */}
                    <h2 className="mb-2.5 line-clamp-2 text-[19px] font-bold leading-snug text-zinc-900 transition-colors group-hover:text-black">
                      {blog.title}
                    </h2>

                    {/* Excerpt */}
                    <p className="mb-4 line-clamp-3 flex-1 text-sm leading-relaxed text-slate-600">
                      {blog.excerpt || 'Read the full technical guide and implementation insights.'}
                    </p>

                    {/* Footer Link */}
                    <div className="mt-auto flex items-center justify-between border-t border-slate-100 pt-4 text-xs font-bold text-zinc-900">
                      <span>Read Full Guide</span>
                      <ArrowUpRight
                        aria-hidden="true"
                        className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                      />
                    </div>
                  </div>
                </Link>
              </article>
            );
          })}
        </div>
      )}
    </div>
  );
}
