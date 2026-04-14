'use client';

import { motion } from 'framer-motion';
import { ExternalLink, Github, ArrowLeft, Zap, Code2, Cloud, Lock } from 'lucide-react';
import Link from 'next/link';
import { notFound } from 'next/navigation';

interface ProjectDetail {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  image: string;
  year: string;
  github: string;
  live: string;
  tags: string[];
  keyFeatures: { title: string; description: string; icon: string }[];
  architecture: string[];
  techStack: { category: string; technologies: string[] }[];
  highlights: string[];
}

const projectsData: Record<string, ProjectDetail> = {
  '1': {
    id: '1',
    title: 'ArchonAI Platform',
    subtitle: 'Engineering Maturity, Quantified & Architected',
    description: 'A hybrid AI-powered project intelligence engine that analyzes software repositories and evaluates their architectural quality, infrastructure maturity, and production readiness. It provides structured grading, detailed architectural feedback, intelligent tech stack recommendations, and actionable upgrade roadmaps — all through a premium, enterprise-grade interactive dashboard.',
    image: '/archonAI.png',
    year: '2024',
    github: 'https://github.com/hassan-khan-web/ArchonAI',
    live: '#',
    tags: ['Next.js', 'FastAPI', 'PostgreSQL', 'Celery', 'Redis', 'pgvector', 'Groq LLM', 'TypeScript'],
    keyFeatures: [
      {
        title: 'Objective Maturity Scoring',
        description: 'Hybrid evaluation combining deterministic analysis with AI-powered architectural reasoning',
        icon: '📊'
      },
      {
        title: '12-Layer Analysis Pipeline',
        description: 'Comprehensive evaluation: static scanning, security analysis, infrastructure audit, complexity analysis',
        icon: '🔍'
      },
      {
        title: 'Tech Stack Recommendations',
        description: 'Intelligent suggestions based on architectural patterns and project maturity',
        icon: '🎯'
      },
      {
        title: 'Actionable Roadmaps',
        description: 'Detailed transformation guidance for project improvements and upgrades',
        icon: '🗺️'
      },
      {
        title: 'Premium Dashboard',
        description: 'Interactive Emerald Neural themed UI with real-time analysis updates',
        icon: '✨'
      },
      {
        title: 'Report Export',
        description: 'PDF and Markdown report generation for stakeholder communication',
        icon: '📄'
      }
    ],
    architecture: [
      'Next.js 16 + React 19 frontend with TypeScript',
      'FastAPI backend with async/await operations',
      'PostgreSQL with pgvector for semantic analysis',
      'Celery + Redis for async task processing',
      'Multi-tenant governance policy engine',
      'JWT authentication with OAuth integration'
    ],
    techStack: [
      {
        category: 'Frontend',
        technologies: ['Next.js 16', 'React 19', 'TypeScript', 'Tailwind CSS 4', 'Framer Motion', 'Mermaid.js']
      },
      {
        category: 'Backend',
        technologies: ['FastAPI', 'Python 3.10', 'SQLAlchemy', 'Pydantic', 'Groq LLM', 'python-jose']
      },
      {
        category: 'Database & Cache',
        technologies: ['PostgreSQL', 'pgvector', 'Redis', 'Alembic Migrations']
      },
      {
        category: 'Infrastructure',
        technologies: ['Docker', 'Docker Compose', 'Celery', 'Uvicorn', 'asyncpg']
      }
    ],
    highlights: [
      'Analyzes architectural quality across 12 distinct layers',
      'Generates Mermaid diagrams for architecture visualization',
      'Supports multi-tenant environments with custom governance policies',
      'Real-time analysis status updates via polling',
      'ZIP upload, GitHub integration, and URL-based repository ingestion',
      'Containerized microservice architecture'
    ]
  },
  '2': {
    id: '2',
    title: 'CoreX CLI Agent',
    subtitle: 'Local-First Autonomous CLI Coding Agent',
    description: 'An open-source, local-first autonomous coding agent that runs entirely on your machine through the terminal. Powered by Ollama and introducing the NEXUS Protocol — a proprietary 4-phase development cycle that audits projects, maps dependencies, executes changes through a validated staging layer, and verifies results with automated testing.',
    image: '/corex-cli-agent.png',
    year: '2024',
    github: 'https://github.com/hassan-khan-web/Corex-CLI-Agent',
    live: '#',
    tags: ['Python', 'Ollama', 'Typer', 'Rich', 'LLM', 'CLI', 'Open Source'],
    keyFeatures: [
      {
        title: 'NEXUS Protocol',
        description: '4-phase development cycle: Audit, Dependency Mapping, Atomic Execution, Verification',
        icon: '⚙️'
      },
      {
        title: 'Privacy-First Design',
        description: 'All operations run locally - no code leaves your machine',
        icon: '🔒'
      },
      {
        title: 'Project Understanding',
        description: 'Scans codebase to learn naming conventions, patterns, and architecture',
        icon: '🧠'
      },
      {
        title: 'Content Validation',
        description: 'Multi-layer validation pipeline prevents empty or truncated files',
        icon: '✅'
      },
      {
        title: 'Hardware Monitoring',
        description: 'GPU (NVIDIA/AMD) and CPU telemetry with real-time metrics',
        icon: '📈'
      },
      {
        title: 'Interactive Terminal UI',
        description: 'Rich animated panels, live spinners, and structured output',
        icon: '🎨'
      }
    ],
    architecture: [
      'Modular Python design with focused responsibilities',
      'Ollama integration for local LLM inference',
      'Sandboxed filesystem operations with path validation',
      'Virtual staging layer (VFS) for safe file changes',
      'Automated test/lint verification',
      'Per-project configuration with rules and knowledge base'
    ],
    techStack: [
      {
        category: 'Core',
        technologies: ['Python 3.8+', 'Ollama', 'OpenAI Python SDK', 'httpx']
      },
      {
        category: 'Terminal UI',
        technologies: ['Typer', 'Rich', 'questionary', 'psutil']
      },
      {
        category: 'Hardware Monitoring',
        technologies: ['pynvml (NVIDIA)', 'nvidia-smi', 'rocm-smi (AMD)', 'psutil']
      },
      {
        category: 'Analysis',
        technologies: ['AST parsing', 'Regex-based parsing', 'Path validation', 'Syntax validation']
      }
    ],
    highlights: [
      'Complete local-first execution - no API calls',
      '4-phase NEXUS Protocol ensures structured development',
      'Learns project conventions before writing code',
      'Validates dependencies against guardrails',
      'Rollback mechanism for failed operations',
      'Session memory with persistent knowledge base'
    ]
  },
  '3': {
    id: '3',
    title: 'Flux',
    subtitle: 'Solving Cold Start for RAG Systems',
    description: 'An acquisition-only, model-agnostic knowledge acquisition API purpose-built for modern AI systems. Flux takes user queries, fans out across multiple web data providers, scrapes and parses content, enriches data with AI-powered polishing, scores results for relevance and credibility, deduplicates semantically similar content, and generates vector embeddings.',
    image: '/flux.png',
    year: '2024',
    github: 'https://github.com/hassan-khan-web/Flux',
    live: '#',
    tags: ['FastAPI', 'Redis', 'PostgreSQL', 'Tavily', 'OpenRouter', 'Embeddings', 'RAG'],
    keyFeatures: [
      {
        title: 'Hybrid Web Search',
        description: 'Tavily API, ScrapingBee, ZenRows integration with automatic provider fallback',
        icon: '🌐'
      },
      {
        title: 'Deep Content Extraction',
        description: 'Trafilatura + BeautifulSoup for semantic-aware full-text extraction',
        icon: '📰'
      },
      {
        title: 'Semantic Deduplication',
        description: 'Embedding-based cosine similarity or TF-IDF lexical deduplication',
        icon: '🔄'
      },
      {
        title: 'LLM-as-Judge Scoring',
        description: 'OpenRouter-powered relevance and credibility evaluation',
        icon: '⚖️'
      },
      {
        title: 'Vector Embeddings',
        description: 'sentence-transformers for dense vector generation ready for storage',
        icon: '📊'
      },
      {
        title: 'Multi-Format Output',
        description: 'Markdown, JSON, or Vector format with token estimation',
        icon: '📦'
      }
    ],
    architecture: [
      'Query Hydration with Redis LRU caching (6-hour TTL)',
      'Multi-phase acquisition pipeline with provider health scoring',
      'Parallel deep scraping of top 10 results',
      'Semantic deduplication with embedding validation',
      'PostgreSQL persistence with async SQLAlchemy',
      'Asynchronous task distribution via Celery + Redis'
    ],
    techStack: [
      {
        category: 'Backend',
        technologies: ['FastAPI', 'Python 3.10', 'SQLAlchemy', 'Pydantic']
      },
      {
        category: 'Web Scraping',
        technologies: ['Trafilatura', 'BeautifulSoup4', 'lxml', 'httpx']
      },
      {
        category: 'Data & Cache',
        technologies: ['PostgreSQL', 'Redis', 'Celery', 'asyncpg']
      },
      {
        category: 'AI Integration',
        technologies: ['OpenRouter API', 'sentence-transformers', 'Tavily API']
      }
    ],
    highlights: [
      'Solves the Cold Start problem for RAG systems',
      'Health-aware provider fallbacks ensure reliability',
      'Parallel processing of scraping and CPU tasks',
      'Token counting for LLM context window optimization',
      'Docker Compose deployment with Redis + PostgreSQL',
      'Real-time provider health monitoring'
    ]
  },
  '4': {
    id: '4',
    title: 'ScholarForge',
    subtitle: 'AI-Powered Research Assistant & Report Generation',
    description: 'An advanced full-stack AI-powered research assistant and academic report generation platform. Automatically synthesizes information from multiple sources including live web searches and user-uploaded documents to produce comprehensive, structured, long-form academic or technical reports with intelligent multi-agent review system.',
    image: '/scholarforge.png',
    year: '2024',
    github: 'https://github.com/hassan-khan-web/ScholarForge',
    live: '#',
    tags: ['FastAPI', 'React', 'PostgreSQL', 'OpenRouter', 'Celery', 'Tavily', 'LLM'],
    keyFeatures: [
      {
        title: '7-Step Report Generation',
        description: 'From topic analysis through web research to finalized reports with citations',
        icon: '📋'
      },
      {
        title: 'Multi-Format Templates',
        description: '6 report types: Literature Review, Case Study, White Paper, Manual, Article, Custom',
        icon: '📐'
      },
      {
        title: 'The Council System',
        description: '4-agent recursive review with Legion, Nexus, Inquisitor, and Artisan roles',
        icon: '👥'
      },
      {
        title: 'Multi-Model Selection',
        description: 'Support for multiple AI models via OpenRouter with automatic fallback',
        icon: '🤖'
      },
      {
        title: 'Research Hooks',
        description: 'Save, manage, and merge key findings with AI-powered synthesis',
        icon: '🔗'
      },
      {
        title: 'Export Options',
        description: 'PDF, DOCX, Markdown, Plain Text, and JSON formats',
        icon: '💾'
      }
    ],
    architecture: [
      'FastAPI backend with async task processing via Celery',
      'React frontend with Jinja2 server-side rendering',
      'PostgreSQL database with SQLAlchemy ORM',
      'Redis message broker for task queue',
      'Tavily API for web search and scraping',
      'OpenRouter for LLM integration with multiple models'
    ],
    techStack: [
      {
        category: 'Backend',
        technologies: ['FastAPI', 'Python 3.10', 'SQLAlchemy', 'Pydantic', 'Alembic']
      },
      {
        category: 'Frontend',
        technologies: ['React', 'Jinja2', 'Tailwind CSS', 'marked.js']
      },
      {
        category: 'Task Processing',
        technologies: ['Celery', 'Redis', 'Flower', 'asyncio']
      },
      {
        category: 'Document Generation',
        technologies: ['Pypandoc', 'XeLaTeX', 'Matplotlib', 'python-docx', 'PyMuPDF']
      }
    ],
    highlights: [
      'Multi-agent review system for high-quality output',
      'Dynamic depth tiers from 6-23+ pages',
      'Automatic data visualization generation',
      'Interactive chat assistant for research discussions',
      'Voice input support for queries',
      'Project organization with chat history and session management'
    ]
  }
};

export default function ProjectDetailPage({ params }: { params: { id: string } }) {
  const project = projectsData[params.id];

  if (!project) {
    notFound();
  }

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
            src={project.image}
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
            <p className="text-xl text-primary font-semibold">{project.subtitle}</p>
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
          <a
            href={project.github}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-6 py-3 bg-white/5 border border-white/20 rounded-lg hover:bg-white/10 hover:border-primary/50 transition-all duration-300"
          >
            <Github size={20} />
            <span>View Code</span>
          </a>
          {project.live !== '#' && (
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
            {project.description}
          </p>
        </motion.div>

        {/* Key Features Grid */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-20"
        >
          <h2 className="text-3xl font-bold mb-12">Key Features</h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {project.keyFeatures.map((feature, index) => (
              <motion.div
                key={feature.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="glass rounded-2xl p-6 hover:border-primary/50 transition-all duration-300"
              >
                <div className="text-3xl mb-4">{feature.icon}</div>
                <h3 className="text-xl font-bold mb-2">{feature.title}</h3>
                <p className="text-foreground/60 text-sm">{feature.description}</p>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Tech Stack Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-20"
        >
          <h2 className="text-3xl font-bold mb-12">Technology Stack</h2>
          <div className="grid md:grid-cols-2 gap-8">
            {project.techStack.map((section, index) => (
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
                  {section.technologies.map((tech) => (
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

        {/* Architecture Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-20"
        >
          <h2 className="text-3xl font-bold mb-8">Architecture Highlights</h2>
          <div className="glass rounded-2xl p-8">
            <div className="space-y-4">
              {project.architecture.map((item, index) => (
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

        {/* Project Highlights */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-20"
        >
          <h2 className="text-3xl font-bold mb-8">Project Highlights</h2>
          <div className="grid md:grid-cols-2 gap-4">
            {project.highlights.map((highlight, index) => (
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

        {/* Tags Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-20"
        >
          <h2 className="text-3xl font-bold mb-8">Technologies & Skills</h2>
          <div className="flex flex-wrap gap-3">
            {project.tags.map((tag) => (
              <span
                key={tag}
                className="px-4 py-2 bg-gradient-to-r from-primary/10 to-primary/5 border border-primary/30 rounded-full text-sm font-semibold text-primary hover:border-primary/60 transition-all cursor-pointer"
              >
                {tag}
              </span>
            ))}
          </div>
        </motion.div>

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
            <a
              href={project.github}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-8 py-3 bg-white/10 border border-white/20 rounded-lg hover:bg-white/20 transition-all duration-300 font-semibold"
            >
              <Github size={20} />
              View Code
            </a>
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
