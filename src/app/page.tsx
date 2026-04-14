import Navbar from '@/components/Navbar';
import Hero from '@/components/Hero';
import About from '@/components/About';
import VelocitySkillsRibbon from '@/components/VelocitySkillsRibbon';
import Projects from '@/components/Projects';
import Contact from '@/components/Contact';

export default function Home() {
  return (
    <main className="min-h-screen text-foreground selection:bg-primary/30 selection:text-primary">
      <Navbar />
      <Hero />
      <About />
      <VelocitySkillsRibbon />
      <Projects />
      <Contact />
      
      <footer className="py-12 border-t border-white/5 text-center">
        <p className="text-sm text-foreground/40">
          © {new Date().getFullYear()} Portfolio. Built with Next.js & Framer Motion.
        </p>
      </footer>
    </main>
  );
}
