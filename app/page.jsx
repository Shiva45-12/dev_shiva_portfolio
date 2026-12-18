import process from 'node:process';
import Navbar from '../src/components/Navbar';
import Hero from '../src/components/Hero';
import About from '../src/components/About';
import Skills from '../src/components/Skills';
import Projects from '../src/components/Projects';
import Testimonials from '../src/components/Testimonials';
import Experience from '../src/components/Experience';
import Education from '../src/components/Education';
import Contact from '../src/components/Contact';
import Footer from '../src/components/Footer';
import { isPublishedProject } from '../src/utils/projectSeo';

export const dynamic = 'force-dynamic';

const apiBaseUrl = (process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5001/api').replace(/\/+$/, '');

async function fetchInitialList(endpoint) {
  try {
    const response = await fetch(`${apiBaseUrl}/${endpoint}`, {
      cache: 'no-store',
      signal: AbortSignal.timeout(7000),
    });

    if (!response.ok) {
      console.warn(`[SEO SSR] ${endpoint} returned HTTP ${response.status}; using client loading fallback.`);
      return undefined;
    }

    const result = await response.json();
    if (!Array.isArray(result?.data)) {
      console.warn(`[SEO SSR] ${endpoint} response did not contain a data array; using client loading fallback.`);
      return undefined;
    }

    return result.data;
  } catch (error) {
    console.warn(`[SEO SSR] Could not fetch ${endpoint}; using client loading fallback.`, error);
    return undefined;
  }
}

export default async function HomePage() {
  const [initialSkills, fetchedProjects, fetchedTestimonials] = await Promise.all([
    fetchInitialList('skills'),
    fetchInitialList('projects'),
    fetchInitialList('testimonials'),
  ]);
  const initialProjects = fetchedProjects?.filter(isPublishedProject);
  const initialTestimonials = fetchedTestimonials?.filter((item) => item.status !== 'Hidden');

  return (
    <div className="min-h-screen bg-white text-zinc-900 selection:bg-black selection:text-white relative">
      <Navbar />
      <main>
        <Hero />
        <About />
        <Skills initialSkills={initialSkills} />
        <Projects initialProjects={initialProjects} />
        <Testimonials initialTestimonials={initialTestimonials} />
        <Experience />
        <Education />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}
