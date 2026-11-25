import './globals.css';

const siteUrl = 'https://shivavishwakarma.vercel.app';

export const metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: 'Shiva Vishwakarma | Software Developer & MERN Stack Specialist',
    template: '%s | Shiva Vishwakarma',
  },
  description:
    'Official portfolio of Shiva Vishwakarma - Software Developer & MERN Stack Specialist based in Lucknow, India. Experienced in building responsive, scalable full-stack web applications with React, Next.js, Node.js, Express, MongoDB, and modern Tailwind CSS.',
  keywords: [
    'Shiva Vishwakarma',
    'Shiva Vishwakarma Portfolio',
    'Shiva Vishwakarma Software Developer',
    'Shiva Vishwakarma MERN Stack Developer',
    'Shiva Vishwakarma Lucknow',
    'Shiva Vishwakarma Full Stack Developer',
    'Software Developer Lucknow',
    'MERN Stack Developer Lucknow',
    'Full Stack Web Developer India',
    'React.js Developer Portfolio',
    'Next.js Developer Portfolio',
    'Node.js Developer Lucknow',
    'Express.js Developer',
    'MongoDB Specialist',
    'Tailwind CSS Developer',
    'Freelance Web Developer India',
    'Hire MERN Stack Developer',
    'Best Developer Portfolio 2026',
    'DigiCoders Technologies Shiva Vishwakarma',
    'CoderWar 3.0 Winner',
    'BookVardi Developer',
    'DigiCampusPro Developer',
    'EV Prime Admin Panel',
    'Labo India Developer',
    'Chaya Admin Panel',
    'KTR Consultants Developer',
  ],
  authors: [
    {
      name: 'Shiva Vishwakarma',
      url: 'https://github.com/Shiva45-12',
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
    canonical: siteUrl,
  },
  openGraph: {
    type: 'website',
    locale: 'en_IN',
    url: siteUrl,
    title: 'Shiva Vishwakarma | Software Developer & MERN Stack Specialist',
    description:
      'Passionate Software Developer and MERN Stack Specialist building innovative, scalable web solutions. Explore featured projects, tech stacks, and career milestones.',
    siteName: 'Shiva Vishwakarma Portfolio',
    images: [
      {
        url: '/3DLogo.png',
        width: 1200,
        height: 630,
        alt: 'Shiva Vishwakarma - Software Developer Portfolio',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Shiva Vishwakarma | Software Developer & MERN Stack Specialist',
    description:
      'Building innovative and scalable web applications with modern technologies. Check out my full-stack MERN portfolio.',
    creator: '@Shiva45-12',
    images: ['/3DLogo.png'],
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
      { url: '/favicon.png?v=2', type: 'image/png' },
      { url: '/favicon.ico?v=2' },
    ],
    shortcut: '/favicon.png?v=2',
    apple: '/favicon.png?v=2',
  },
};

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
      alternateName: ['Shiva', 'Shiva Developer', 'Shiva Vishwakarma MERN'],
      jobTitle: 'Software Developer & MERN Stack Specialist',
      description:
        'Passionate Software Developer and MERN Stack Specialist based in Lucknow, India, crafting high-performance web applications with React, Next.js, Node.js, Express, MongoDB, and Tailwind CSS.',
      url: siteUrl,
      image: `${siteUrl}/assets/shiva.png`,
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
      ],
      worksFor: {
        '@type': 'Organization',
        name: 'DigiCoders Technologies Pvt. Ltd.',
        url: 'https://digicoders.in',
      },
      alumniOf: {
        '@type': 'EducationalOrganization',
        name: 'Dr. Rammanohar Lohia Avadh University',
      },
      knowsAbout: [
        'JavaScript',
        'TypeScript',
        'React.js',
        'Next.js',
        'Node.js',
        'Express.js',
        'MongoDB',
        'Tailwind CSS',
        'RESTful APIs',
        'Full Stack Development',
        'MERN Stack Architecture',
        'HTML5',
        'CSS3',
        'Git & GitHub',
        'Redux Toolkit',
        'Web Performance & SEO',
      ],
    },
    {
      '@type': 'WebSite',
      '@id': `${siteUrl}/#website`,
      url: siteUrl,
      name: 'Shiva Vishwakarma Portfolio',
      description:
        'Official personal portfolio of Shiva Vishwakarma - Software Developer & MERN Stack Specialist.',
      publisher: {
        '@id': `${siteUrl}/#person`,
      },
      inLanguage: 'en-US',
    },
    {
      '@type': 'ProfilePage',
      '@id': `${siteUrl}/#profilepage`,
      url: siteUrl,
      name: 'Shiva Vishwakarma - Software Developer Profile',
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
      className="scroll-smooth"
    >
      <head>
        {/* Google Fonts CDN Links */}
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Caveat:wght@600;700&family=Outfit:wght@300;400;500;600;700;800&family=Plus+Jakarta+Sans:wght@400;500;600;700&display=swap"
          rel="stylesheet"
        />
        {/* Explicit Favicon Links with Cache-Busting */}
        <link rel="icon" type="image/png" href="/favicon.png?v=2" />
        <link rel="shortcut icon" href="/favicon.png?v=2" />
        <link rel="apple-touch-icon" href="/favicon.png?v=2" />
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
