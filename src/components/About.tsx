'use client';

import { motion } from 'framer-motion';
import { Code2, Palette, Rocket, Cpu } from 'lucide-react';

const skills = [
  { name: 'AI Systems', icon: <Cpu className="text-white" />, description: 'LLMs, RAG, Prompting, Workflows' },
  { name: 'Backend', icon: <Code2 className="text-secondary" />, description: 'Python, APIs, Basic DB Handling' },
  { name: 'Data Handling', icon: <Rocket className="text-accent" />, description: 'Structured Data, Retrieval Logic' },
  { name: 'Thinking', icon: <Palette className="text-primary" />, description: 'System Design, Problem Solving' },
];

export default function About() {
  return (
    <section id="about" className="py-24 relative">
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl md:text-5xl font-black mb-6">
              Building <br /> <span className="text-gradient">Intelligent Systems.</span>
            </h2>

            <p className="text-foreground/60 text-lg mb-8 leading-relaxed">
              An aspiring AI product engineer focused on building systems around LLMs and RAG workflows. 
              I enjoy understanding how things work at a deeper level—how data flows, how retrieval is structured, 
              and how outputs can be made more reliable and useful.
              <br /><br />
              Through my projects, I’ve worked on designing AI-driven workflows, experimenting with retrieval logic, 
              and building tools that focus on structured, practical outputs rather than just surface-level results.
              <br /><br />
              I’m continuously improving my backend and data engineering skills, with the goal of building scalable, 
              real-world AI systems that solve meaningful problems.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              {skills.map((skill, index) => (
                <motion.div
                  key={skill.name}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  className="p-6 rounded-2xl bg-white/5 border border-white/10 hover:border-primary/30 transition-all"
                >
                  <div className="mb-4">{skill.icon}</div>
                  <h3 className="font-bold mb-1">{skill.name}</h3>
                  <p className="text-xs text-foreground/50">{skill.description}</p>
                </motion.div>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="relative"
          >
            <div className="aspect-square rounded-[3rem] overflow-hidden glass p-4">
              <img 
                src="/image.jpeg" 
                alt="Profile" 
                className="w-full h-full object-cover rounded-[2.5rem]"
              />
            </div>

            {/* Badge */}
            <div className="absolute -bottom-6 -right-6 glass p-6 rounded-3xl animate-float">
              <span className="text-4xl font-black text-gradient">AI</span>
              <p className="text-xs uppercase tracking-widest font-bold opacity-60">Focused</p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
