'use client';

import { motion } from 'framer-motion';
import MagnetButton from '@/components/MagnetButton';
import { ArrowRight, Heart, Download, Share2, Zap } from 'lucide-react';
import Link from 'next/link';

export default function MagnetButtonDemo() {
  return (
    <div className="min-h-screen bg-background text-foreground py-20">
      {/* Header */}
      <div className="container mx-auto px-6 mb-20">
        <Link href="/#projects" className="text-primary hover:text-primary/80 transition-colors mb-8 inline-block">
          ← Back
        </Link>
        
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-20"
        >
          <h1 className="text-5xl md:text-7xl font-black mb-6">Magnet Button</h1>
          <p className="text-foreground/60 text-lg max-w-2xl mx-auto">
            An advanced interactive button component with magnetic hover effects, inner parallax, and premium animations.
          </p>
        </motion.div>
      </div>

      {/* Button Variants Section */}
      <section className="container mx-auto px-6 mb-20">
        <motion.h2
          initial={{ opacity: 0, x: -20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          className="text-3xl font-bold mb-12"
        >
          Button Variants
        </motion.h2>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          {/* Primary variant */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="flex flex-col items-center justify-center gap-6 p-12 rounded-2xl bg-white/5 border border-white/10"
          >
            <div className="text-center mb-4">
              <h3 className="font-bold text-lg mb-2">Primary</h3>
              <p className="text-sm text-foreground/50">Default variant</p>
            </div>
            <MagnetButton variant="primary">
              <span className="flex items-center gap-2">
                Click Me
                <ArrowRight size={18} />
              </span>
            </MagnetButton>
          </motion.div>

          {/* Secondary variant */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="flex flex-col items-center justify-center gap-6 p-12 rounded-2xl bg-white/5 border border-white/10"
          >
            <div className="text-center mb-4">
              <h3 className="font-bold text-lg mb-2">Secondary</h3>
              <p className="text-sm text-foreground/50">Subtle variant</p>
            </div>
            <MagnetButton variant="secondary">
              <span className="flex items-center gap-2">
                Explore
                <ArrowRight size={18} />
              </span>
            </MagnetButton>
          </motion.div>

          {/* Glass variant */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="flex flex-col items-center justify-center gap-6 p-12 rounded-2xl bg-white/5 border border-white/10"
          >
            <div className="text-center mb-4">
              <h3 className="font-bold text-lg mb-2">Glass</h3>
              <p className="text-sm text-foreground/50">Glassmorphic</p>
            </div>
            <MagnetButton variant="glass">
              <span className="flex items-center gap-2">
                Discover
                <Zap size={18} />
              </span>
            </MagnetButton>
          </motion.div>

          {/* Glow variant */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3 }}
            className="flex flex-col items-center justify-center gap-6 p-12 rounded-2xl bg-white/5 border border-white/10"
          >
            <div className="text-center mb-4">
              <h3 className="font-bold text-lg mb-2">Glow</h3>
              <p className="text-sm text-foreground/50">With aura effect</p>
            </div>
            <MagnetButton variant="glow">
              <span className="flex items-center gap-2">
                Illuminate
                <Heart size={18} />
              </span>
            </MagnetButton>
          </motion.div>
        </div>
      </section>

      {/* Icon Variants Section */}
      <section className="container mx-auto px-6 mb-20">
        <motion.h2
          initial={{ opacity: 0, x: -20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          className="text-3xl font-bold mb-12"
        >
          With Icons
        </motion.h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="flex flex-col items-center justify-center gap-8 p-12 rounded-2xl bg-white/5 border border-white/10"
          >
            <MagnetButton variant="primary" magnetStrength={0.5}>
              <span className="flex items-center gap-3">
                <Download size={20} />
                Download
              </span>
            </MagnetButton>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="flex flex-col items-center justify-center gap-8 p-12 rounded-2xl bg-white/5 border border-white/10"
          >
            <MagnetButton variant="glow" magnetStrength={0.4}>
              <span className="flex items-center gap-3">
                <Share2 size={20} />
                Share
              </span>
            </MagnetButton>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="flex flex-col items-center justify-center gap-8 p-12 rounded-2xl bg-white/5 border border-white/10"
          >
            <MagnetButton variant="glass">
              <span className="flex items-center gap-3">
                <Zap size={20} />
                Activate
              </span>
            </MagnetButton>
          </motion.div>
        </div>
      </section>

      {/* Features Section */}
      <section className="container mx-auto px-6 mb-20">
        <motion.h2
          initial={{ opacity: 0, x: -20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          className="text-3xl font-bold mb-12"
        >
          Key Features
        </motion.h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {[
            {
              title: 'Magnetic Hover Effect',
              description: 'Button smoothly moves toward cursor with configurable strength and max distance.',
            },
            {
              title: 'Inner Parallax',
              description: 'Content inside moves slightly less than button for layered depth effect.',
            },
            {
              title: 'Spring Animation',
              description: 'Framer Motion spring physics (stiffness: 150, damping: 12) for natural feel.',
            },
            {
              title: 'Scale & Shadow',
              description: 'Hover state includes subtle scale-up and enhanced shadow for premium feel.',
            },
            {
              title: 'Rotation Effect',
              description: 'Optional rotation based on cursor position for added dynamism.',
            },
            {
              title: 'High Performance',
              description: 'Optimized with useRef and spring animations to avoid lag and re-renders.',
            },
          ].map((feature, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="p-8 rounded-2xl bg-gradient-to-br from-white/5 to-white/[0.02] border border-white/10"
            >
              <div className="flex items-start gap-4">
                <div className="w-2 h-2 rounded-full bg-primary mt-2 flex-shrink-0" />
                <div>
                  <h3 className="font-bold text-lg mb-2">{feature.title}</h3>
                  <p className="text-foreground/60">{feature.description}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Props Documentation */}
      <section className="container mx-auto px-6 mb-20">
        <motion.h2
          initial={{ opacity: 0, x: -20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          className="text-3xl font-bold mb-12"
        >
          Props Configuration
        </motion.h2>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="rounded-2xl bg-gradient-to-br from-white/5 to-white/[0.02] border border-white/10 overflow-hidden"
        >
          <div className="p-8 overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-white/10">
                  <th className="text-left py-3 px-4 font-bold text-primary">Prop</th>
                  <th className="text-left py-3 px-4 font-bold text-primary">Type</th>
                  <th className="text-left py-3 px-4 font-bold text-primary">Default</th>
                  <th className="text-left py-3 px-4 font-bold text-primary">Description</th>
                </tr>
              </thead>
              <tbody>
                {[
                  {
                    prop: 'children',
                    type: 'ReactNode',
                    default: '-',
                    desc: 'Button content (text, icons, etc.)',
                  },
                  {
                    prop: 'variant',
                    type: 'primary | secondary | glass | glow',
                    default: 'primary',
                    desc: 'Visual style variant',
                  },
                  {
                    prop: 'magnetStrength',
                    type: 'number',
                    default: '0.4',
                    desc: 'How much button moves (0-1)',
                  },
                  {
                    prop: 'maxDistance',
                    type: 'number',
                    default: '150',
                    desc: 'Max distance to trigger magnet (px)',
                  },
                  {
                    prop: 'innerParallaxStrength',
                    type: 'number',
                    default: '0.6',
                    desc: 'Inner content parallax ratio',
                  },
                  {
                    prop: 'rotationStrength',
                    type: 'number',
                    default: '0.03',
                    desc: 'Rotation intensity',
                  },
                  {
                    prop: 'disabled',
                    type: 'boolean',
                    default: 'false',
                    desc: 'Disable button interaction',
                  },
                  {
                    prop: 'onClick',
                    type: '() => void',
                    default: 'undefined',
                    desc: 'Click handler',
                  },
                ].map((row, index) => (
                  <tr key={index} className="border-b border-white/5 hover:bg-white/[0.02] transition-colors">
                    <td className="py-3 px-4">
                      <code className="text-primary font-mono">{row.prop}</code>
                    </td>
                    <td className="py-3 px-4 text-foreground/70">
                      <code className="font-mono text-sm">{row.type}</code>
                    </td>
                    <td className="py-3 px-4 text-foreground/70 font-mono text-sm">{row.default}</td>
                    <td className="py-3 px-4 text-foreground/60">{row.desc}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </motion.div>
      </section>

      {/* Usage Example */}
      <section className="container mx-auto px-6 mb-20">
        <motion.h2
          initial={{ opacity: 0, x: -20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          className="text-3xl font-bold mb-12"
        >
          Usage Example
        </motion.h2>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="rounded-2xl bg-gradient-to-br from-black to-black/50 border border-white/10 p-8 overflow-x-auto"
        >
          <pre className="font-mono text-sm text-foreground/80">
            <code>{`import MagnetButton from '@/components/MagnetButton';

export default function Example() {
  return (
    <MagnetButton
      variant="primary"
      magnetStrength={0.4}
      maxDistance={150}
      onClick={() => console.log('Clicked!')}
    >
      <span className="flex items-center gap-2">
        Click Me
        <ArrowRight size={18} />
      </span>
    </MagnetButton>
  );
}`}</code>
          </pre>
        </motion.div>
      </section>

      {/* Interactive Demo */}
      <section className="container mx-auto px-6 mb-20">
        <motion.h2
          initial={{ opacity: 0, x: -20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          className="text-3xl font-bold mb-12"
        >
          Customize & Test
        </motion.h2>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="rounded-2xl bg-gradient-to-br from-white/5 to-white/[0.02] border border-white/10 p-12 text-center"
        >
          <p className="text-foreground/60 mb-8">
            Move your cursor to experience the magnetic effect in all buttons above.
          </p>
          <MagnetButton
            variant="glow"
            magnetStrength={0.5}
            maxDistance={200}
            innerParallaxStrength={0.7}
            rotationStrength={0.05}
          >
            <span className="flex items-center gap-2">
              Premium Magnet Effect
              <Zap size={20} />
            </span>
          </MagnetButton>
        </motion.div>
      </section>

      {/* CTA Footer */}
      <section className="container mx-auto px-6 text-center py-20 border-t border-white/10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <h2 className="text-3xl font-bold mb-6">Ready to use this component?</h2>
          <p className="text-foreground/60 mb-8 max-w-2xl mx-auto">
            The MagnetButton component is fully reusable and customizable. Check out the horizontal scroll section on the homepage to see it in action.
          </p>
          <Link href="/">
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="px-10 py-4 bg-primary text-black font-bold rounded-full hover:bg-primary/80 transition-all duration-300 shadow-lg shadow-primary/50"
            >
              Explore Portfolio
            </motion.button>
          </Link>
        </motion.div>
      </section>
    </div>
  );
}
