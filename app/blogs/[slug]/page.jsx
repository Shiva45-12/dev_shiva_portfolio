import { cache } from 'react';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import Navbar from '../../../src/components/Navbar';
import Footer from '../../../src/components/Footer';
import BlogDetailClient from '../../../src/components/BlogDetailClient';
import {
  SITE_URL,
  extractHeadingsAndInjectIds,
  fetchPublishedBlogBySlug,
  getBlogSlug,
  resolveBlogImage,
} from '../../../src/utils/blogUtils';

export const revalidate = 300;

const getBlogDetail = cache(async (slug) => fetchPublishedBlogBySlug(slug, 300));

const toAbsoluteUrl = (pathOrUrl) =>
  /^https?:\/\//i.test(pathOrUrl) ? pathOrUrl : new URL(pathOrUrl, SITE_URL).toString();

// eslint-disable-next-line react-refresh/only-export-components
export async function generateMetadata({ params }) {
  const { slug } = await params;
  const result = await getBlogDetail(slug);
  const blog = result?.blog;

  if (!blog) {
    return {
      title: 'Blog Article Not Found | Shiva Vishwakarma',
      description: 'The requested technical blog article could not be found.',
    };
  }

  const canonicalSlug = getBlogSlug(blog);
  const canonicalUrl = `${SITE_URL}/blogs/${encodeURIComponent(canonicalSlug)}`;
  const metaTitle = blog.metaTitle || `${blog.title} | Shiva Vishwakarma`;
  const metaDescription = String(
    blog.metaDescription || blog.excerpt || 'Technical article by Shiva Vishwakarma'
  )
    .trim()
    .slice(0, 160);
  const coverUrl = toAbsoluteUrl(resolveBlogImage(blog));

  return {
    title: {
      absolute: metaTitle,
    },
    description: metaDescription,
    alternates: {
      canonical: canonicalUrl,
    },
    openGraph: {
      type: 'article',
      locale: 'en_IN',
      url: canonicalUrl,
      title: metaTitle,
      description: metaDescription,
      siteName: 'Shiva Vishwakarma Portfolio',
      publishedTime: blog.publishedAt || blog.createdAt,
      modifiedTime: blog.updatedAt || blog.publishedAt || blog.createdAt,
      authors: [blog.authorName || 'Shiva Vishwakarma'],
      images: [
        {
          url: coverUrl,
          width: 1200,
          height: 630,
          alt: blog.imageAlt || blog.title,
        },
      ],
    },
    twitter: {
      card: 'summary_large_image',
      title: metaTitle,
      description: metaDescription,
      creator: '@Shiva_45_12',
      images: [coverUrl],
    },
  };
}

export default async function BlogDetailPage({ params }) {
  const { slug } = await params;
  const result = await getBlogDetail(slug);

  if (!result?.blog) {
    notFound();
  }

  const { blog, recentBlogs } = result;
  const canonicalSlug = getBlogSlug(blog);
  const canonicalUrl = `${SITE_URL}/blogs/${encodeURIComponent(canonicalSlug)}`;
  const coverUrl = resolveBlogImage(blog);
  const absoluteCoverUrl = toAbsoluteUrl(coverUrl);
  const { processedHtml, headings } = extractHeadingsAndInjectIds(blog.content || '');

  const validFaqs = Array.isArray(blog.faqs)
    ? blog.faqs.filter((f) => f?.question?.trim() && f?.answer?.trim())
    : [];

  const structuredData = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'BlogPosting',
        '@id': `${canonicalUrl}#article`,
        mainEntityOfPage: {
          '@type': 'WebPage',
          '@id': canonicalUrl,
        },
        headline: blog.title,
        description: blog.metaDescription || blog.excerpt || blog.title,
        image: [absoluteCoverUrl],
        datePublished: blog.publishedAt || blog.createdAt,
        dateModified: blog.updatedAt || blog.publishedAt || blog.createdAt,
        articleSection: blog.category || 'Technology',
        keywords: Array.isArray(blog.tags) ? blog.tags.join(', ') : '',
        author: {
          '@type': 'Person',
          name: blog.authorName || 'Shiva Vishwakarma',
          url: SITE_URL,
        },
        publisher: {
          '@id': `${SITE_URL}/#person`,
        },
        inLanguage: 'en-IN',
      },
      {
        '@type': 'BreadcrumbList',
        '@id': `${canonicalUrl}#breadcrumb`,
        itemListElement: [
          {
            '@type': 'ListItem',
            position: 1,
            name: 'Home',
            item: `${SITE_URL}/`,
          },
          {
            '@type': 'ListItem',
            position: 2,
            name: 'Blogs',
            item: `${SITE_URL}/blogs`,
          },
          {
            '@type': 'ListItem',
            position: 3,
            name: blog.title,
            item: canonicalUrl,
          },
        ],
      },
      ...(validFaqs.length > 0
        ? [
            {
              '@type': 'FAQPage',
              '@id': `${canonicalUrl}#faq`,
              mainEntity: validFaqs.map((faq) => ({
                '@type': 'Question',
                name: faq.question.trim(),
                acceptedAnswer: {
                  '@type': 'Answer',
                  text: faq.answer.trim(),
                },
              })),
            },
          ]
        : []),
    ],
  };

  return (
    <div className="min-h-screen bg-[#fcfcfd] text-zinc-900 selection:bg-black selection:text-white">
      <Navbar />

      {/* Top Centered Header Banner matching reference layout */}
      <header className="relative border-b border-slate-200/75 bg-gradient-to-b from-slate-100/80 via-slate-50/70 to-[#fcfcfd] pt-28 pb-10 sm:pt-32 sm:pb-14">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 opacity-40"
          style={{
            backgroundImage: 'radial-gradient(#cbd5e1 1px, transparent 1px)',
            backgroundSize: '22px 22px',
          }}
        />

        <div className="relative z-10 mx-auto max-w-4xl px-4 text-center sm:px-6 lg:px-8">
          <h1 className="text-2xl font-black leading-tight tracking-tight text-zinc-900 sm:text-3xl lg:text-[40px]">
            {blog.title}
          </h1>

          <nav aria-label="Breadcrumb" className="mt-3.5">
            <ol className="flex flex-wrap items-center justify-center gap-2 text-xs font-bold tracking-widest uppercase text-slate-500 sm:text-[13px]">
              <li>
                <Link href="/" className="transition-colors hover:text-black">
                  HOME
                </Link>
              </li>
              <li aria-hidden="true">/</li>
              <li>
                <Link href="/blogs" className="transition-colors hover:text-black">
                  BLOGS
                </Link>
              </li>
              <li aria-hidden="true">/</li>
              <li aria-current="page" className="text-zinc-900">
                DETAILS
              </li>
            </ol>
          </nav>
        </div>
      </header>

      <main className="mx-auto max-w-7xl px-4 py-10 sm:px-6 sm:py-12 lg:px-8">
        <BlogDetailClient
          blog={blog}
          processedHtml={processedHtml}
          headings={headings}
          recentBlogs={recentBlogs}
          canonicalUrl={canonicalUrl}
          coverUrl={coverUrl}
        />
      </main>

      <Footer />

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
      />
    </div>
  );
}
