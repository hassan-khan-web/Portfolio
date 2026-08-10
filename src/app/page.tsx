import Navbar from '@/components/Navbar';
import Hero from '@/components/Hero';
import About from '@/components/About';
import VelocitySkillsRibbon from '@/components/VelocitySkillsRibbon';
import Projects from '@/components/Projects';
import Contact from '@/components/Contact';
import { client } from '@/sanity/lib/client';
import { projectsQuery } from '@/sanity/lib/queries';

export const revalidate = 0; // Disable cache so it updates immediately when new projects are published

export default async function Home() {
  const allProjects = await client.fetch(projectsQuery);

  return (
    <main className="min-h-screen text-foreground selection:bg-primary/30 selection:text-primary">
      <Navbar />
      <Hero />
      <About />
      <VelocitySkillsRibbon />
      <Projects projects={allProjects} />
      <Contact />
      
      <footer className="py-12 border-t border-white/5 text-center">
        <p className="text-sm text-foreground/40">
          © {new Date().getFullYear()} Portfolio. Built with Next.js & Framer Motion.
        </p>
      </footer>
    </main>
  );
}
