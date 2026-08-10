'use client';

import { useRef, useEffect } from 'react';
import { motion } from 'framer-motion';
import { ExternalLink, Github, ArrowRight } from 'lucide-react';
import Link from 'next/link';
import Image from 'next/image';
import { urlForImage } from '@/sanity/lib/image';

const SpotlightButton = ({ totalProjects }: { totalProjects: number }) => {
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
        View All {totalProjects} Projects
      </span>
      <span
        ref={spanRef}
        className="pointer-events-none absolute left-[50%] top-[50%] h-32 w-32 -translate-x-[50%] -translate-y-[50%] rounded-full bg-gradient-to-r from-secondary via-accent to-secondary blur-md opacity-80"
      />
    </motion.button>
  );
};

export default function Projects({ projects = [] }: { projects?: any[] }) {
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
            {displayProjects.map((project, index) => {
              const imageObj = project.coverImage || project.image;
              const imageUrl = imageObj 
                ? typeof imageObj === 'string' 
                  ? imageObj 
                  : urlForImage(imageObj)?.url() || '/placeholder.jpg'
                : '/placeholder.jpg';
                
              return (
              <motion.div
                key={`${project._id}-${index}`}
                initial={{ opacity: 0, x: 50 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -50 }}
                transition={{ duration: 0.5 }}
                className="group glass rounded-3xl overflow-hidden hover:border-primary/50 transition-all duration-500 flex flex-col"
              >
                <div className="relative h-64 overflow-hidden shrink-0">
                  <Image 
                    src={imageUrl} 
                    alt={project.title}
                    fill
                    className="object-cover group-hover:scale-110 transition-transform duration-700"
                  />

                </div>
                
                <div className="p-8 flex flex-col flex-grow">

                  <h3 className="text-2xl font-bold mb-2 group-hover:text-primary transition-colors">{project.title}</h3>
                  <p className="text-foreground/60 text-sm leading-relaxed mb-6">{project.description}</p>
                  
                  {/* Action Buttons */}
                  <div className="flex gap-3 pt-4 border-t border-white/10 flex-wrap mt-auto">
                    <Link 
                      href={`/projects/${project._id}`}
                      className="flex-1 min-w-[100px] py-2 px-4 bg-primary/20 border border-primary rounded-lg hover:bg-primary/30 transition-colors text-center text-sm font-semibold text-primary flex items-center justify-center gap-2"
                    >
                      Details
                      <ArrowRight size={16} />
                    </Link>
                    {project.github && (
                      <a 
                        href={project.github}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex-1 min-w-[100px] py-2 px-4 bg-white/10 rounded-lg hover:bg-white/20 transition-colors text-center text-sm font-semibold flex items-center justify-center gap-2"
                      >
                        <Github size={16} />
                        Code
                      </a>
                    )}
                    {project.live && project.live !== '#' && (
                      <a 
                        href={project.live}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex-1 min-w-[100px] py-2 px-4 bg-white/10 rounded-lg hover:bg-white/20 transition-colors text-center text-sm font-semibold flex items-center justify-center gap-2"
                      >
                        <ExternalLink size={16} />
                        Live
                      </a>
                    )}
                  </div>
                </div>
              </motion.div>
            )})}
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
                <SpotlightButton totalProjects={projects.length} />
              </Link>
            </motion.div>
          )}
        </div>
      </div>
    </section>
  );
}
