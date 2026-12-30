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
import { fetchInitialList } from '../src/utils/portfolioApi';

export const revalidate = 300;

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
