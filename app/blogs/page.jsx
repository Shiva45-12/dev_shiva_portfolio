import Link from 'next/link';
import Navbar from '../../src/components/Navbar';
import Footer from '../../src/components/Footer';
import BlogsList from '../../src/components/BlogsList';
import {
  SITE_URL,
  fetchPublishedBlogs,
  getBlogSlug,
  resolveBlogImage,
} from '../../src/utils/blogUtils';

const pageUrl = `${SITE_URL}/blogs`;
const pageTitle = 'Blogs | Shiva Vishwakarma – Web, MERN Stack & App Development Guides';
const pageDescription =
  'Read technical guides, development cost breakdowns, Next.js and MERN Stack architecture articles, and software engineering insights by Shiva Vishwakarma.';

export const dynamic = 'force-dynamic';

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
    type: 'website',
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
        alt: 'Blogs & Technical Articles by Shiva Vishwakarma',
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

export default async function BlogsPage() {
  const initialBlogs = await fetchPublishedBlogs(0);

  const itemListElements = (initialBlogs || []).map((blog, index) => {
    const slug = getBlogSlug(blog);
    const imgUrl = resolveBlogImage(blog);
    const absoluteImg = /^https?:\/\//i.test(imgUrl)
      ? imgUrl
      : new URL(imgUrl, SITE_URL).toString();

    return {
      '@type': 'ListItem',
      position: index + 1,
      url: `${SITE_URL}/blogs/${encodeURIComponent(slug)}`,
      item: {
        '@type': 'BlogPosting',
        headline: blog.title,
        image: absoluteImg,
        datePublished: blog.publishedAt || blog.createdAt,
        author: {
          '@type': 'Person',
          name: blog.authorName || 'Shiva Vishwakarma',
        },
      },
    };
  });

  const structuredData = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'CollectionPage',
        '@id': `${pageUrl}#collection`,
        url: pageUrl,
        name: pageTitle,
        description: pageDescription,
        inLanguage: 'en-IN',
        isPartOf: {
          '@id': `${SITE_URL}/#website`,
        },
        author: {
          '@id': `${SITE_URL}/#person`,
        },
      },
      ...(itemListElements.length > 0
        ? [
            {
              '@type': 'ItemList',
              '@id': `${pageUrl}#itemlist`,
              numberOfItems: itemListElements.length,
              itemListElement: itemListElements,
            },
          ]
        : []),
      {
        '@type': 'BreadcrumbList',
        '@id': `${pageUrl}#breadcrumb`,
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
            item: pageUrl,
          },
        ],
      },
    ],
  };

  return (
    <div className="min-h-screen bg-[#fcfcfd] text-zinc-900 selection:bg-black selection:text-white">
      <Navbar />

      <main className="relative overflow-hidden">
        {/* Top Centered Header Banner matching reference aesthetic */}
        <section className="relative border-b border-slate-200/75 bg-gradient-to-b from-slate-100/80 via-slate-50/70 to-[#fcfcfd] pt-28 pb-12 sm:pt-32 sm:pb-16">
          {/* Subtle Dotted Background Texture */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 opacity-40"
            style={{
              backgroundImage: 'radial-gradient(#cbd5e1 1px, transparent 1px)',
              backgroundSize: '22px 22px',
            }}
          />

          <div className="relative z-10 mx-auto max-w-4xl px-4 text-center sm:px-6 lg:px-8">
            <h1 className="text-3xl font-black tracking-tight text-zinc-900 sm:text-4xl lg:text-[44px]">
              Blogs
            </h1>

            <nav aria-label="Breadcrumb" className="mt-3">
              <ol className="flex flex-wrap items-center justify-center gap-2 text-xs font-bold tracking-widest uppercase text-slate-500 sm:text-[13px]">
                <li>
                  <Link href="/" className="transition-colors hover:text-black">
                    HOME
                  </Link>
                </li>
                <li aria-hidden="true">/</li>
                <li aria-current="page" className="text-zinc-900">
                  BLOGS
                </li>
              </ol>
            </nav>

            <p className="mx-auto mt-4 max-w-2xl text-sm leading-relaxed text-slate-600 sm:text-[15px]">
              Insights, practical architecture breakdowns, and development guides on Next.js, MERN Stack, REST APIs, and cross-platform mobile apps.
            </p>
          </div>
        </section>

        {/* Blog Grid Section */}
        <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
          <BlogsList initialBlogs={initialBlogs} />
        </section>
      </main>

      <Footer />

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
      />
    </div>
  );
}
