'use client';

import { motion } from 'framer-motion';
import { ExternalLink, Github, ArrowLeft, ArrowRight } from 'lucide-react';
import Link from 'next/link';
import Image from 'next/image';
import { urlForImage } from '@/sanity/lib/image';

export default function ProjectsClient({ allProjects }: { allProjects: any[] }) {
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
            {allProjects.map((project, index) => {
              const imageObj = project.coverImage || project.image;
              const imageUrl = imageObj 
                ? typeof imageObj === 'string' 
                  ? imageObj 
                  : urlForImage(imageObj)?.url() || '/placeholder.jpg'
                : '/placeholder.jpg';
              
              return (
              <motion.div
                key={project._id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="group glass rounded-3xl overflow-hidden hover:border-primary/50 transition-all duration-500 flex flex-col"
              >
                {/* Project Image */}
                <div className="relative h-72 overflow-hidden">
                  <Image 
                    src={imageUrl} 
                    alt={project.title}
                    fill
                    className="object-cover group-hover:scale-110 transition-transform duration-700"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent flex items-end p-6 translate-y-full group-hover:translate-y-0 transition-transform duration-500">
                    <div className="flex gap-4">
                      {project.github && (
                        <a href={project.github} className="p-3 bg-white/10 rounded-full hover:bg-white/20 transition-colors">
                          <Github size={20} />
                        </a>
                      )}
                      {project.live && project.live !== '#' && (
                        <a href={project.live} className="p-3 bg-primary rounded-full hover:bg-primary/80 transition-colors">
                          <ExternalLink size={20} />
                        </a>
                      )}
                    </div>
                  </div>
                </div>

                {/* Project Content */}
                <div className="p-8 flex flex-col flex-grow">
                  <div className="flex items-start justify-between mb-4">
                    <h3 className="text-2xl md:text-3xl font-bold group-hover:text-primary transition-colors flex-grow">
                      {project.title}
                    </h3>
                  </div>

                  {/* Short Description */}
                  <p className="text-foreground/70 mb-4">
                    {project.description}
                  </p>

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
        </div>
      </div>
    </div>
  );
}
