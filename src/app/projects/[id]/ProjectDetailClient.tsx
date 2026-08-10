'use client';

import { motion } from 'framer-motion';
import { ExternalLink, Github, ArrowLeft, Zap, Code2 } from 'lucide-react';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { urlForImage } from '@/sanity/lib/image';

export default function ProjectDetailClient({ project }: { project: any }) {
  if (!project) {
    notFound();
  }

  const imageObj = project.coverImage || project.image;
  const imageUrl = imageObj 
    ? typeof imageObj === 'string' 
      ? imageObj 
      : urlForImage(imageObj)?.url() || '/placeholder.jpg'
    : '/placeholder.jpg';

  return (
    <div className="min-h-screen bg-background text-foreground">
      {/* Header Navigation */}
      <div className="fixed top-0 left-0 right-0 z-50 bg-black/40 backdrop-blur-md border-b border-white/10">
        <div className="container mx-auto px-6 py-6 flex items-center gap-4">
          <Link href="/projects" className="flex items-center gap-2 hover:text-primary transition-colors">
            <ArrowLeft size={20} />
            <span>Back</span>
          </Link>
        </div>
      </div>

      {/* Hero Section */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        className="relative h-96 md:h-[500px] overflow-hidden pt-24"
      >
        {/* Background Image with Overlay */}
        <div className="absolute inset-0">
          <img 
            src={imageUrl}
            alt={project.title}
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-black/50 to-black"></div>
        </div>

        {/* Hero Content */}
        <div className="relative h-full flex flex-col justify-end p-6 md:p-12 container mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
          >
            <div className="flex items-center gap-3 mb-4">
              <div className="w-12 h-12 rounded-full bg-primary/20 border border-primary flex items-center justify-center">
                <Zap size={24} className="text-primary" />
              </div>
              <span className="text-primary font-semibold">{project.year}</span>
            </div>
            <h1 className="text-4xl md:text-6xl font-black mb-2">{project.title}</h1>
            {project.subtitle && <p className="text-xl text-primary font-semibold">{project.subtitle}</p>}
          </motion.div>
        </div>
      </motion.div>

      {/* Main Content */}
      <div className="container mx-auto px-6 py-20">
        {/* Quick Links */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="flex flex-wrap gap-4 mb-16"
        >
          {project.github && (
            <a
              href={project.github}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-6 py-3 bg-white/5 border border-white/20 rounded-lg hover:bg-white/10 hover:border-primary/50 transition-all duration-300"
            >
              <Github size={20} />
              <span>View Code</span>
            </a>
          )}
          {project.live && project.live !== '#' && (
            <a
              href={project.live}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-6 py-3 bg-primary/20 border border-primary/50 rounded-lg hover:bg-primary/30 transition-all duration-300"
            >
              <ExternalLink size={20} />
              <span>Live Demo</span>
            </a>
          )}
        </motion.div>

        {/* Description Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-20"
        >
          <h2 className="text-3xl font-bold mb-6">Overview</h2>
          <p className="text-lg text-foreground/70 leading-relaxed max-w-3xl">
            {project.longDescription || project.description}
          </p>
        </motion.div>

        {/* Key Features Grid */}
        {project.keyFeatures && project.keyFeatures.length > 0 && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mb-20"
          >
            <h2 className="text-3xl font-bold mb-12">Key Features of the project</h2>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {project.keyFeatures.map((feature: any, index: number) => (
                <motion.div
                  key={feature.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  className="glass rounded-2xl p-6 hover:border-primary/50 transition-all duration-300"
                >
                  <div className="text-3xl mb-4">{feature.icon || '✨'}</div>
                  <h3 className="text-xl font-bold mb-2">{feature.title}</h3>
                  <p className="text-foreground/60 text-sm">{feature.description}</p>
                </motion.div>
              ))}
            </div>
          </motion.div>
        )}

        {/* Tech Stack Section */}
        {project.techStack && project.techStack.length > 0 && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mb-20"
          >
            <h2 className="text-3xl font-bold mb-12">Technology Stack</h2>
            <div className="grid md:grid-cols-2 gap-8">
              {project.techStack.map((section: any, index: number) => (
                <motion.div
                  key={section.category}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  className="glass rounded-2xl p-6"
                >
                  <div className="flex items-center gap-2 mb-4">
                    <Code2 size={20} className="text-primary" />
                    <h3 className="text-lg font-bold">{section.category}</h3>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {section.technologies.map((tech: string) => (
                      <span
                        key={tech}
                        className="px-3 py-1 text-sm bg-primary/10 border border-primary/30 rounded-full text-primary hover:bg-primary/20 transition-colors"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        )}

        {/* Architecture Section */}
        {project.architecture && project.architecture.length > 0 && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mb-20"
          >
            <h2 className="text-3xl font-bold mb-8">Architecture Highlights</h2>
            <div className="glass rounded-2xl p-8">
              <div className="space-y-4">
                {project.architecture.map((item: string, index: number) => (
                  <motion.div
                    key={item}
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: index * 0.05 }}
                    className="flex gap-4 items-start"
                  >
                    <div className="w-6 h-6 rounded-full bg-primary/20 border border-primary flex items-center justify-center flex-shrink-0 mt-1">
                      <div className="w-2 h-2 rounded-full bg-primary"></div>
                    </div>
                    <p className="text-foreground/80 pt-1">{item}</p>
                  </motion.div>
                ))}
              </div>
            </div>
          </motion.div>
        )}

        {/* Project Highlights */}
        {project.highlights && project.highlights.length > 0 && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mb-20"
          >
            <h2 className="text-3xl font-bold mb-8">Project Highlights</h2>
            <div className="grid md:grid-cols-2 gap-4">
              {project.highlights.map((highlight: string, index: number) => (
                <motion.div
                  key={highlight}
                  initial={{ opacity: 0, scale: 0.95 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.05 }}
                  className="flex gap-3 items-start p-4 glass rounded-lg"
                >
                  <div className="text-primary text-xl mt-1">✓</div>
                  <p className="text-foreground/80">{highlight}</p>
                </motion.div>
              ))}
            </div>
          </motion.div>
        )}



        {/* CTA Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="bg-gradient-to-r from-primary/10 to-accent/10 rounded-3xl p-12 border border-primary/20 text-center"
        >
          <h2 className="text-3xl font-bold mb-6">Interested in this project?</h2>
          <p className="text-foreground/70 mb-8 max-w-2xl mx-auto">
            Check out the source code on GitHub or explore more projects in the portfolio.
          </p>
          <div className="flex flex-wrap gap-4 justify-center">
            {project.github && (
              <a
                href={project.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-8 py-3 bg-white/10 border border-white/20 rounded-lg hover:bg-white/20 transition-all duration-300 font-semibold"
              >
                <Github size={20} />
                View Code
              </a>
            )}
            <Link
              href="/projects"
              className="inline-flex items-center gap-2 px-8 py-3 bg-primary/20 border border-primary rounded-lg hover:bg-primary/30 transition-all duration-300 font-semibold text-primary"
            >
              Back to Projects
            </Link>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
