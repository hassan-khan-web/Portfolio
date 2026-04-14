'use client';

import { motion } from 'framer-motion';
import { ArrowRight, ChevronDown } from 'lucide-react';
import GridHoverBackground from './GridHoverBackground';

export default function Hero() {
  return (
    <section id="home" className="relative h-screen flex items-center justify-center pt-20 overflow-hidden">
      {/* Grid Hover Background - First so events pass through */}
      <GridHoverBackground />

      {/* Floating Blobs */}
      <div className="absolute top-[20%] left-[10%] w-72 h-72 bg-primary/20 rounded-full blur-[120px] animate-float pointer-events-none" />
      <div className="absolute bottom-[20%] right-[10%] w-96 h-96 bg-secondary/20 rounded-full blur-[150px] animate-float pointer-events-none" style={{ animationDelay: '2s' }} />

      <div className="container mx-auto px-6 text-center relative z-20 pointer-events-none">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <motion.span 
            className="inline-block px-4 py-1.5 rounded-full border border-white/10 bg-white/5 text-sm font-medium text-primary mb-6 pointer-events-auto"
            whileHover={{ scale: 1.05 }}
          >
            Available for new opportunities
          </motion.span>
          
          <h1 className="text-5xl md:text-8xl font-black mb-8 leading-tight">
            Building Logic <br /> 
            Designing Beauty.
          </h1>
          
          <p className="max-w-2xl mx-auto text-lg md:text-xl text-foreground/60 mb-12">
            Full-stack Developer specializing in creating high-performance, 
            visually stunning digital experiences that push boundaries.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-6 pointer-events-auto">
            <motion.a
              href="#projects"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="px-8 py-4 bg-primary text-white rounded-full font-bold flex items-center gap-2 hover:bg-primary/90 transition-all shadow-[0_0_20px_rgba(99,102,241,0.4)]"
            >
              View Work <ArrowRight size={20} />
            </motion.a>
            <motion.a
              href="#contact"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="px-8 py-4 glass rounded-full font-bold hover:bg-white/5 transition-all"
            >
              Let's Talk
            </motion.a>
          </div>
        </motion.div>
      </div>

      {/* Scroll Indicator */}
      <motion.div 
        className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 opacity-40 z-10 pointer-events-none"
        animate={{ y: [0, 10, 0] }}
        transition={{ duration: 2, repeat: Infinity }}
      >
        <span className="text-xs uppercase tracking-widest">Scroll Down</span>
        <ChevronDown size={20} />
      </motion.div>
    </section>
  );
}
