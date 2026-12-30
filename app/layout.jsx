import { Caveat, Outfit, Plus_Jakarta_Sans } from 'next/font/google';
import './globals.css';

const outfit = Outfit({
  subsets: ['latin'],
  weight: ['300', '400', '500', '600', '700', '800'],
  variable: '--font-outfit',
  display: 'swap',
});

const jakarta = Plus_Jakarta_Sans({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-jakarta',
  display: 'swap',
});

const caveat = Caveat({
  subsets: ['latin'],
  weight: ['600', '700'],
  variable: '--font-caveat',
  display: 'swap',
});

const siteUrl = 'https://www.shivavishwakarma.tech';
const homeUrl = `${siteUrl}/`;
const siteTitle = 'Shiva Vishwakarma | Software & MERN Stack Developer in Lucknow';
const siteDescription =
  'Shiva Vishwakarma is a Software Developer in Lucknow, India, specializing in MERN Stack, React, Next.js, Node.js and building modern web applications.';

// eslint-disable-next-line react-refresh/only-export-components
export const metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: siteTitle,
    template: '%s | Shiva Vishwakarma',
  },
  description: siteDescription,
  authors: [
    {
      name: 'Shiva Vishwakarma',
      url: homeUrl,
    },
  ],
  creator: 'Shiva Vishwakarma',
  publisher: 'Shiva Vishwakarma',
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  alternates: {
    canonical: homeUrl,
  },
  openGraph: {
    type: 'website',
    locale: 'en_IN',
    url: homeUrl,
    title: siteTitle,
    description: siteDescription,
    siteName: 'Shiva Vishwakarma Portfolio',
    images: [
      {
        url: '/og-image.png',
        width: 1200,
        height: 630,
        alt: 'Shiva Vishwakarma - Software Developer & MERN Stack Specialist in Lucknow',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: siteTitle,
    description: siteDescription,
    creator: '@Shiva_45_12',
    images: ['/og-image.png'],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  icons: {
    icon: [
      { url: '/favicon.png?v=3', type: 'image/png', sizes: '192x192' },
      { url: '/favicon.ico?v=3' },
    ],
    shortcut: '/favicon.png?v=3',
    apple: [{ url: '/apple-touch-icon.png?v=3', sizes: '180x180', type: 'image/png' }],
  },
};

// eslint-disable-next-line react-refresh/only-export-components
export const viewport = {
  themeColor: '#ffffff',
  width: 'device-width',
  initialScale: 1,
  maximumScale: 5,
};

// JSON-LD Structured Data for Google Rich Snippets & Entity SEO
const structuredData = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'Person',
      '@id': `${siteUrl}/#person`,
      name: 'Shiva Vishwakarma',
      alternateName: ['Shiva Vishwakarma Developer', 'Shiva Vishwakarma MERN Stack Developer'],
      jobTitle: 'Software Developer & MERN Stack Specialist',
      hasOccupation: {
        '@type': 'Occupation',
        name: 'MERN Stack Developer',
        occupationLocation: {
          '@type': 'City',
          name: 'Lucknow',
        },
        skills:
          'HTML, CSS, JavaScript, React.js, Next.js, Node.js, Express.js, MongoDB, Tailwind CSS, NestJS, Flutter',
      },
      description:
        'Shiva Vishwakarma is a Software Developer and MERN Stack Specialist in Lucknow, Uttar Pradesh, India, building custom web applications, e-commerce platforms, ERP/CRM dashboards, and REST APIs with React.js, Next.js, Node.js, Express.js, MongoDB, NestJS, and Flutter.',
      url: homeUrl,
      image: `${siteUrl}/og-image.png`,
      email: 'mailto:sv575014@gmail.com',
      telephone: '+918112580707',
      address: {
        '@type': 'PostalAddress',
        addressLocality: 'Lucknow',
        addressRegion: 'Uttar Pradesh',
        addressCountry: 'India',
      },
      sameAs: [
        'https://github.com/Shiva45-12',
        'https://www.linkedin.com/in/shiva-vishwakarma-b13888308',
        'https://www.instagram.com/ram__bhakt_shiva_vishwakarma45',
        'https://www.upwork.com/freelancers/~01c647272fc5d9cb27',
        'https://www.youtube.com/@ShivaVishwakarma-45',
        'https://x.com/Shiva_45_12',
      ],
      worksFor: {
        '@type': 'Organization',
        name: 'DigiCoder Technology Pvt. Ltd.',
        alternateName: 'DigiCoders Technologies (P) Ltd.',
        url: 'https://digicoders.in',
      },
      alumniOf: [
        {
          '@type': 'EducationalOrganization',
          name: 'Dr. A.P.J. Abdul Kalam Technical University (AKTU)',
        },
        {
          '@type': 'EducationalOrganization',
          name: 'Government Polytechnic, Kanpur Dehat',
        },
      ],
      knowsAbout: [
        'HTML5',
        'CSS3',
        'JavaScript',
        'TypeScript',
        'React.js',
        'Next.js',
        'Node.js',
        'Express.js',
        'MongoDB',
        'NestJS',
        'Flutter',
        'Tailwind CSS',
        'Redux Toolkit',
        'REST API Development',
        'Custom Web Application Development',
        'Ecommerce Website Development',
        'Admin Dashboard Development',
        'ERP Software Development',
        'CRM Software Development',
        'Responsive Website Development',
      ],
    },
    {
      '@type': 'WebSite',
      '@id': `${siteUrl}/#website`,
      url: homeUrl,
      name: 'Shiva Vishwakarma Portfolio',
      description: siteDescription,
      publisher: {
        '@id': `${siteUrl}/#person`,
      },
      inLanguage: 'en-IN',
    },
    {
      '@type': 'ProfilePage',
      '@id': `${siteUrl}/#profilepage`,
      url: homeUrl,
      name: siteTitle,
      mainEntity: {
        '@id': `${siteUrl}/#person`,
      },
    },
  ],
};

export default function RootLayout({ children }) {
  return (
    <html
      lang="en"
      className={`scroll-smooth ${outfit.variable} ${jakarta.variable} ${caveat.variable}`}
    >
      <head>
        {/* JSON-LD Structured Data */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
        />
      </head>
      <body className="bg-white text-zinc-900 selection:bg-black selection:text-white overflow-x-hidden antialiased">
        {children}
      </body>
    </html>
  );
}
