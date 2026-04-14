'use client';

import { useRef, useEffect } from 'react';
import { motion } from 'framer-motion';
import { ExternalLink, Github, ArrowRight } from 'lucide-react';
import Link from 'next/link';
import Image from 'next/image';

const projects = [
  {
    id: 1,
    title: 'ArchonAI',
    description: 'Enterprise-grade AI project intelligence engine for architectural analysis.',
    tags: ['Next.js', 'FastAPI', 'PostgreSQL', 'Celery'],
    links: { github: 'https://github.com/hassan-khan-web/ArchonAI', live: '#' },
    image: '/archonAI.png'
  },
  {
    id: 2,
    title: 'CoreX CLI Agent',
    description: 'Local-first autonomous coding agent powered by Ollama with NEXUS Protocol.',
    tags: ['Python', 'Ollama', 'CLI', 'AI'],
    links: { github: 'https://github.com/hassan-khan-web/Corex-CLI-Agent', live: '#' },
    image: '/corex-cli-agent.png'
  },
  {
    id: 3,
    title: 'Flux',
    description: 'AI-powered knowledge acquisition engine for RAG systems and web intelligence.',
    tags: ['FastAPI', 'Redis', 'PostgreSQL', 'LLM'],
    links: { github: 'https://github.com/hassan-khan-web/Flux', live: '#' },
    image: '/flux.png'
  },
  {
    id: 4,
    title: 'ScholarForge',
    description: 'AI-powered research assistant and academic report generation platform.',
    tags: ['FastAPI', 'React', 'PostgreSQL', 'OpenRouter', 'Celery'],
    links: { github: 'https://github.com/hassan-khan-web/ScholarForge', live: '#' },
    image: '/scholarforge.png'
  }
];

const SpotlightButton = () => {
  const btnRef = useRef<HTMLButtonElement>(null);
  const spanRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      if (!(e.target as HTMLElement).getBoundingClientRect) return;
      const { width } = (e.target as HTMLElement).getBoundingClientRect();
      const offset = e.offsetX;
      const left = `${(offset / width) * 100}%`;

      (spanRef.current as any)?.animate({ left }, { duration: 250, fill: "forwards" });
    };

    const handleMouseLeave = () => {
      (spanRef.current as any)?.animate(
        { left: "50%" },
        { duration: 100, fill: "forwards" }
      );
    };

    if (btnRef.current) {
      btnRef.current.addEventListener("mousemove", handleMouseMove as EventListener);
      btnRef.current.addEventListener("mouseleave", handleMouseLeave as EventListener);
    }

    return () => {
      if (btnRef.current) {
        btnRef.current.removeEventListener("mousemove", handleMouseMove as EventListener);
        btnRef.current.removeEventListener("mouseleave", handleMouseLeave as EventListener);
      }
    };
  }, []);

  return (
    <motion.button
      whileTap={{ scale: 0.985 }}
      ref={btnRef}
      className="relative w-full max-w-xs overflow-hidden rounded-lg bg-primary/20 border border-primary/50 px-8 py-4 text-lg font-bold text-white shadow-lg hover:border-primary/70 transition-colors"
    >
      <span className="pointer-events-none relative z-10 mix-blend-screen font-semibold">
        View All {projects.length} Projects
      </span>
      <span
        ref={spanRef}
        className="pointer-events-none absolute left-[50%] top-[50%] h-32 w-32 -translate-x-[50%] -translate-y-[50%] rounded-full bg-gradient-to-r from-secondary via-accent to-secondary blur-md opacity-80"
      />
    </motion.button>
  );
};

export default function Projects() {
  const containerRef = useRef<HTMLDivElement>(null);

  const displayProjects = projects.slice(0, 3);
  const remainingProjects = projects.length - 3;

  return (
    <section id="projects" className="py-24 bg-black/50">
      <div className="container mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-20"
        >
          <h2 className="text-4xl md:text-6xl font-black mb-4">Selected Works</h2>
          <p className="text-foreground/60 max-w-xl mx-auto">
            A curated list of projects that demonstrate my passion for quality code and exceptional design.
          </p>
        </motion.div>

        <div ref={containerRef} className="relative">
          {/* Carousel */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {displayProjects.map((project, index) => (
              <motion.div
                key={`${project.id}-${index}`}
                initial={{ opacity: 0, x: 50 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -50 }}
                transition={{ duration: 0.5 }}
                className="group glass rounded-3xl overflow-hidden hover:border-primary/50 transition-all duration-500"
              >
                <div className="relative h-64 overflow-hidden">
                  <Image 
                    src={project.image} 
                    alt={project.title}
                    fill
                    className="object-cover group-hover:scale-110 transition-transform duration-700"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent flex items-end p-6 translate-y-full group-hover:translate-y-0 transition-transform duration-500">
                    <div className="flex gap-4">
                      <a href={project.links.github} target="_blank" rel="noopener noreferrer" className="p-3 bg-white/10 rounded-full hover:bg-white/20 transition-colors">
                        <Github size={20} />
                      </a>
                      <a href={project.links.live} target="_blank" rel="noopener noreferrer" className="p-3 bg-primary rounded-full hover:bg-primary/80 transition-colors">
                        <ExternalLink size={20} />
                      </a>
                    </div>
                  </div>
                </div>
                
                <div className="p-8">
                  <div className="flex flex-wrap gap-2 mb-4">
                    {project.tags.map(tag => (
                      <span key={tag} className="text-[10px] uppercase tracking-widest font-bold px-2 py-1 rounded bg-white/5 border border-white/10 text-primary">
                        {tag}
                      </span>
                    ))}
                  </div>
                  <h3 className="text-2xl font-bold mb-2 group-hover:text-primary transition-colors">{project.title}</h3>
                  <p className="text-foreground/60 text-sm leading-relaxed mb-6">{project.description}</p>
                  
                  <Link 
                    href={`/projects/${project.id}`}
                    className="inline-flex items-center gap-2 text-primary hover:gap-3 transition-all font-semibold"
                  >
                    View Details
                    <ArrowRight size={16} />
                  </Link>
                </div>
              </motion.div>
            ))}
          </div>

          {/* View All Button */}
          {remainingProjects > 0 && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-center mt-16"
            >
              <Link href="/projects">
                <SpotlightButton />
              </Link>
            </motion.div>
          )}
        </div>
      </div>
    </section>
  );
}
