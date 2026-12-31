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

const pickSkillFields = (skill) => ({
  _id: skill._id || skill.id,
  name: skill.name,
  iconType: skill.iconType,
  badgeText: skill.badgeText,
  badgeBg: skill.badgeBg,
  badgeColor: skill.badgeColor,
  color: skill.color,
  isActive: skill.isActive,
});

const pickProjectFields = (project) => ({
  _id: project._id || project.id,
  slug: project.slug,
  title: project.title,
  name: project.name,
  category: project.category,
  tech: project.tech,
  technologies: project.technologies,
  liveUrl: project.liveUrl,
  url: project.url,
  link: project.link,
  githubUrl: project.githubUrl,
  cloudinaryImage: project.cloudinaryImage,
  localImage: project.localImage,
  image: project.image,
  imageAlt: project.imageAlt,
  description:
    typeof project.description === 'string'
      ? project.description.slice(0, 220)
      : typeof project.summary === 'string'
        ? project.summary.slice(0, 220)
        : '',
  status: project.status,
});

const pickTestimonialFields = (item) => ({
  _id: item._id || item.id,
  name: item.name,
  clientName: item.clientName,
  role: item.role,
  company: item.company,
  location: item.location,
  rating: item.rating,
  feedback: item.feedback,
  avatar: item.avatar,
  localAvatar: item.localAvatar,
  cloudinaryAvatar: item.cloudinaryAvatar,
  status: item.status,
});

export default async function HomePage() {
  const [fetchedSkills, fetchedProjects, fetchedTestimonials] = await Promise.all([
    fetchInitialList('skills'),
    fetchInitialList('projects'),
    fetchInitialList('testimonials'),
  ]);
  const initialSkills = fetchedSkills?.map(pickSkillFields);
  const initialProjects = fetchedProjects?.filter(isPublishedProject).map(pickProjectFields);
  const initialTestimonials = fetchedTestimonials
    ?.filter((item) => item.status !== 'Hidden')
    .map(pickTestimonialFields);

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
