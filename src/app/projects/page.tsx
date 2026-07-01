'use client';

import { motion } from 'framer-motion';
import { ExternalLink, Github, ArrowLeft, ArrowRight } from 'lucide-react';
import Link from 'next/link';
import Image from 'next/image';

const allProjects = [
  {
    id: 1,
    title: 'ArchonAI Platform',
    description: 'Enterprise-grade AI project intelligence engine for architectural analysis and software maturity evaluation.',
    longDescription: 'A comprehensive platform that analyzes software repositories through 12-layer analysis pipeline: static scanning, structural evaluation, architectural critique, security analysis, and more. Provides scored evaluations, tech stack recommendations, and actionable roadmaps.',
    tags: ['Next.js', 'FastAPI', 'PostgreSQL', 'Celery', 'Redis', 'Groq LLM'],
    links: { github: 'https://github.com/hassan-khan-web/ArchonAI', live: '#' },
    image: '/archonAI.png',
    year: '2026'
  },
  {
    id: 2,
    title: 'CoreX CLI Agent',
    description: 'Local-first autonomous coding agent powered by Ollama with NEXUS Protocol for structured development.',
    longDescription: 'A privacy-first AI coding assistant that runs entirely locally using Ollama. Features the NEXUS Protocol - a 4-phase development cycle: audit, dependency mapping, atomic execution, and verification. Includes project analysis, code generation, and automated testing.',
    tags: ['Python', 'Ollama', 'CLI', 'Typer', 'Rich Terminal UI'],
    links: { github: 'https://github.com/hassan-khan-web/Corex-CLI-Agent', live: '#' },
    image: '/corex-cli-agent.png',
    year: '2026'
  },
  {
    id: 3,
    title: 'Flux',
    description: 'AI-powered knowledge acquisition engine for RAG systems solving the Cold Start problem in AI pipelines.',
    longDescription: 'Enterprise knowledge acquisition API that transforms raw web data into clean, scored, deduplicated AI-ready knowledge. Features hybrid search across multiple providers, semantic deduplication, LLM-based evaluation, and vector embeddings generation.',
    tags: ['FastAPI', 'Redis', 'PostgreSQL', 'Tavily API', 'OpenRouter', 'pgvector'],
    links: { github: 'https://github.com/hassan-khan-web/Flux', live: '#' },
    image: '/flux.png',
    year: '2026'
  },
  {
    id: 4,
    title: 'ScholarForge',
    description: 'Advanced AI-powered research assistant and academic report generation platform for synthesizing information.',
    longDescription: 'Full-stack AI-powered research assistant that automatically synthesizes information from multiple sources including live web searches and user-uploaded documents to produce comprehensive, structured long-form academic or technical reports.',
    tags: ['FastAPI', 'React', 'PostgreSQL', 'OpenRouter', 'Celery', 'Redis'],
    links: { github: 'https://github.com/hassan-khan-web/ScholarForge', live: '#' },
    image: '/scholarforge.png',
    year: '2025'
  }
];

export default function ProjectsPage() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      {/* Header with Back Button */}
      <div className="fixed top-0 left-0 right-0 z-50 bg-black/40 backdrop-blur-md border-b border-white/10">
        <div className="container mx-auto px-6 py-6 flex items-center justify-between">
          <Link href="/#projects" className="flex items-center gap-2 hover:text-primary transition-colors">
            <ArrowLeft size={20} />
            <span>Back</span>
          </Link>
          <h1 className="text-2xl font-bold">All Projects</h1>
          <div className="w-16" /> {/* Spacer for centering */}
        </div>
      </div>

      {/* Main Content */}
      <div className="pt-32 pb-20">
        <div className="container mx-auto px-6">
          {/* Hero Section */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center mb-20"
          >
            <h2 className="text-5xl md:text-7xl font-black mb-4">
              Complete Portfolio
            </h2>
            <p className="text-foreground/60 max-w-2xl mx-auto text-lg">
              Explore all {allProjects.length} projects showcasing expertise in full-stack development, AI/ML, cloud architecture, and enterprise solutions.
            </p>
          </motion.div>

          {/* Projects Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
            {allProjects.map((project, index) => (
              <motion.div
                key={project.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="group glass rounded-3xl overflow-hidden hover:border-primary/50 transition-all duration-500 flex flex-col"
              >
                {/* Project Image */}
                <div className="relative h-72 overflow-hidden">
                  <Image 
                    src={project.image} 
                    alt={project.title}
                    fill
                    className="object-cover group-hover:scale-110 transition-transform duration-700"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent flex items-end p-6 translate-y-full group-hover:translate-y-0 transition-transform duration-500">
                    <div className="flex gap-4">
                      <a href={project.links.github} className="p-3 bg-white/10 rounded-full hover:bg-white/20 transition-colors">
                        <Github size={20} />
                      </a>
                      <a href={project.links.live} className="p-3 bg-primary rounded-full hover:bg-primary/80 transition-colors">
                        <ExternalLink size={20} />
                      </a>
                    </div>
                  </div>
                </div>

                {/* Project Content */}
                <div className="p-8 flex flex-col flex-grow">
                  <div className="flex items-start justify-between mb-4">
                    <h3 className="text-2xl md:text-3xl font-bold group-hover:text-primary transition-colors flex-grow">
                      {project.title}
                    </h3>
                    <span className="text-sm font-bold text-primary/70 ml-4 whitespace-nowrap">{project.year}</span>
                  </div>

                  {/* Short Description */}
                  <p className="text-foreground/70 mb-4">
                    {project.description}
                  </p>

                  {/* Long Description */}
                  <p className="text-foreground/60 text-sm leading-relaxed mb-6 flex-grow">
                    {project.longDescription}
                  </p>

                  {/* Tags */}
                  <div className="flex flex-wrap gap-2 mb-6">
                    {project.tags.map(tag => (
                      <span 
                        key={tag} 
                        className="text-[10px] uppercase tracking-widest font-bold px-3 py-1 rounded-full bg-primary/10 border border-primary/30 text-primary hover:bg-primary/20 transition-colors"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>

                  {/* Action Buttons */}
                  <div className="flex gap-3 pt-4 border-t border-white/10 flex-wrap">
                    <Link 
                      href={`/projects/${project.id}`}
                      className="flex-1 min-w-[100px] py-2 px-4 bg-primary/20 border border-primary rounded-lg hover:bg-primary/30 transition-colors text-center text-sm font-semibold text-primary flex items-center justify-center gap-2"
                    >
                      Details
                      <ArrowRight size={16} />
                    </Link>
                    <a 
                      href={project.links.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex-1 min-w-[100px] py-2 px-4 bg-white/10 rounded-lg hover:bg-white/20 transition-colors text-center text-sm font-semibold flex items-center justify-center gap-2"
                    >
                      <Github size={16} />
                      Code
                    </a>
                    {project.links.live !== '#' && (
                      <a 
                        href={project.links.live}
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
            ))}
          </div>

          {/* Stats Section */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mt-24 pt-12 border-t border-white/10 grid grid-cols-2 md:grid-cols-4 gap-8"
          >
            {[
              { label: 'Total Projects', value: allProjects.length },
              { label: 'Technologies', value: '18+' },
              { label: 'Lines of Code', value: '150K+' },
              { label: 'Years Experience', value: '1.5+' }
            ].map((stat, index) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="text-center"
              >
                <div className="text-4xl md:text-5xl font-black text-primary mb-2">
                  {stat.value}
                </div>
                <div className="text-foreground/60 text-sm uppercase tracking-widest">
                  {stat.label}
                </div>
              </motion.div>
            ))}
          </motion.div>

          {/* CTA Section */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mt-24 text-center"
          >
            <p className="text-foreground/60 mb-8">Looking for a specific type of project or have a new idea?</p>
            <Link href="/#contact">
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="px-12 py-4 bg-primary text-black font-bold rounded-full hover:bg-primary/80 transition-all duration-300 shadow-lg shadow-primary/50"
              >
                Get in Touch
              </motion.button>
            </Link>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
