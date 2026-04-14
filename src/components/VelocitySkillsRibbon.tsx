'use client';

import {
  motion,
  useMotionValue,
  useAnimationFrame,
  useTransform,
} from 'framer-motion';
import { useRef } from 'react';

function wrap(min: number, max: number, v: number) {
  const range = max - min;
  return ((((v - min) % range) + range) % range) + min;
}

interface VelocityRibbonProps {
  children: React.ReactNode;
  baseVelocity?: number;
  direction?: 'left' | 'right';
}

function VelocityRibbon({ children, baseVelocity = 50, direction = 'left' }: VelocityRibbonProps) {
  const baseX = useMotionValue(0);
  const animationRef = useRef(null);

  useAnimationFrame((t, delta) => {
    let moveBy = baseVelocity * (delta / 1000);
    
    if (direction === 'right') {
      moveBy = -moveBy;
    }

    baseX.set(baseX.get() + moveBy);
  });

  const x = useTransform(baseX, (v) => `${wrap(-50, 0, v)}%`);

  return (
    <div className="overflow-hidden whitespace-nowrap flex py-8">
      <motion.div
        ref={animationRef}
        style={{ x }}
        className="flex gap-8 pr-8"
      >
        {children}
        {children}
        {children}
        {children}
      </motion.div>
    </div>
  );
}

const skills = [
  'LLMs',
  'RAG PIPELINES',
  'EMBEDDINGS',
  'VECTOR SEARCH',
  'PROMPT DESIGN',
  'PYTHON',
  'FASTAPI',
  'APIs',
  'DATA FLOWS',
  'JSON STRUCTURING',
  'DEBUGGING',
  'SYSTEM DESIGN',
];

export default function VelocitySkillsRibbon() {
  return (
    <section className="relative py-24 bg-gradient-to-b from-black/50 to-black/30 overflow-hidden">
      {/* Top ribbon */}
      <div className="mb-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-8 px-6"
        >
          <h2 className="text-4xl md:text-6xl font-black mb-4">
            Core Expertise
          </h2>
          <p className="text-foreground/60 max-w-2xl mx-auto">
            Technologies and skills that power intelligent systems
          </p>
        </motion.div>

        <VelocityRibbon baseVelocity={0.5} direction="left">
          {skills.map((skill, index) => (
            <span
              key={index}
              className="inline-flex items-center gap-8 text-xl md:text-3xl font-bold text-primary/80 hover:text-primary transition-colors cursor-default"
            >
              {skill}
              <span className="text-foreground/20">●</span>
            </span>
          ))}
        </VelocityRibbon>
      </div>

      {/* Bottom ribbon - opposite direction */}
      <VelocityRibbon baseVelocity={0.4} direction="right">
        {skills.map((skill, index) => (
          <span
            key={index}
            className="inline-flex items-center gap-8 text-xl md:text-3xl font-bold text-primary/60 hover:text-primary/80 transition-colors cursor-default"
          >
            {skill}
            <span className="text-foreground/20">●</span>
          </span>
        ))}
      </VelocityRibbon>

      {/* Gradient overlays for fade effect */}
      <div className="absolute left-0 top-0 bottom-0 w-32 bg-gradient-to-r from-black via-black/50 to-transparent pointer-events-none z-20" />
      <div className="absolute right-0 top-0 bottom-0 w-32 bg-gradient-to-l from-black via-black/50 to-transparent pointer-events-none z-20" />
    </section>
  );
}
