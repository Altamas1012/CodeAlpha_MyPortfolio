import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  ArrowUpRight,
  BookOpen,
  CheckCircle2,
  FileText,
  Search,
  Sparkles,
  X,
} from 'lucide-react';
import { GithubIcon } from './SocialIcons';
import { PROFILE, PROJECTS } from '../data/portfolio';
import SpotlightCard from './SpotlightCard';

function MgkvpPreview() {
  const docs = [
    { name: 'DSA Unit Notes', tag: 'PDF' },
    { name: 'DBMS Lab Manual', tag: 'DOC' },
    { name: 'OS Question Bank', tag: 'PDF' },
    { name: 'Web Dev Guide', tag: 'JS' },
  ];

  return (
    <div className="relative h-60 sm:h-64 w-full rounded-xl border border-violet-500/20 bg-[#0c0c19] p-4 overflow-hidden flex flex-col justify-between">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-12 -right-12 h-40 w-40 rounded-full bg-violet-500/25 blur-2xl"
      />
      <div className="flex items-center justify-between gap-2 pb-3 border-b border-white/[0.07]">
        <div className="flex items-center gap-1.5">
          <span className="h-2.5 w-2.5 rounded-full bg-pink-500/80" />
          <span className="h-2.5 w-2.5 rounded-full bg-amber-300/80" />
          <span className="h-2.5 w-2.5 rounded-full bg-cyan-400/80" />
        </div>
        <div className="flex-1 mx-2 h-6 rounded-md bg-white/[0.05] border border-violet-400/20 px-2.5 flex items-center gap-1.5 text-[10px] font-mono text-gray-300">
          <Search className="w-3 h-3 text-cyan-400" />
          mgkvp-materials.app
        </div>
        <span className="text-[10px] font-mono text-violet-200 px-2 py-0.5 rounded bg-violet-500/20">
          BCA
        </span>
      </div>

      <div className="grid grid-cols-2 gap-2.5 my-3">
        {docs.map((doc, idx) => (
          <motion.div
            key={doc.name}
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.12 + idx * 0.08 }}
            whileHover={{ y: -2 }}
            className="rounded-lg border border-violet-400/20 bg-white/[0.04] p-2.5 flex items-center gap-2 hover:border-cyan-400/45 transition-colors"
          >
            <div className="h-7 w-7 rounded-md bg-gradient-to-br from-violet-500/30 to-cyan-500/30 text-cyan-300 flex items-center justify-center shrink-0">
              {idx % 2 === 0 ? (
                <BookOpen className="w-3.5 h-3.5" />
              ) : (
                <FileText className="w-3.5 h-3.5" />
              )}
            </div>
            <div className="min-w-0">
              <p className="text-[11px] font-medium text-gray-100 truncate">
                {doc.name}
              </p>
              <p className="text-[9px] font-mono text-gray-400">{doc.tag} · Ready</p>
            </div>
          </motion.div>
        ))}
      </div>

      <div className="flex items-center justify-between text-[10px] font-mono text-gray-400 pt-2 border-t border-white/[0.07]">
        <span className="flex items-center gap-1.5 text-cyan-300">
          <span className="h-1.5 w-1.5 rounded-full bg-cyan-400 animate-pulse" />
          Adopted by multiple users
        </span>
        <span>React + Tailwind</span>
      </div>
    </div>
  );
}

function CnnPreview() {
  const classes = [
    { label: 'Class 01', score: 96 },
    { label: 'Class 02', score: 91 },
    { label: 'Class 03', score: 89 },
    { label: 'Class 04', score: 94 },
    { label: 'Class 05', score: 90 },
  ];

  return (
    <div className="relative h-60 sm:h-64 w-full rounded-xl border border-cyan-500/20 bg-[#0c0c19] p-4 overflow-hidden flex flex-col justify-between">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-12 -left-12 h-40 w-40 rounded-full bg-cyan-500/25 blur-2xl"
      />
      <div className="flex items-center justify-between border-b border-white/[0.07] pb-3">
        <div>
          <p className="text-[10px] font-mono uppercase tracking-wider text-gray-400">
            CNN Validation Run
          </p>
          <p className="text-xs font-semibold text-white mt-0.5">
            10-Class Image Dataset
          </p>
        </div>
        <div className="text-right">
          <span className="font-display text-2xl font-black neon-text">92%</span>
          <p className="text-[9px] font-mono text-cyan-300">TOP-1 ACC</p>
        </div>
      </div>

      <div className="space-y-2 my-3">
        {classes.map((c, idx) => (
          <div key={c.label} className="flex items-center gap-2.5 text-[10px] font-mono">
            <span className="w-16 text-gray-400 shrink-0">{c.label}</span>
            <div className="flex-1 h-2 rounded-full bg-white/[0.07] overflow-hidden">
              <motion.div
                initial={{ width: 0 }}
                whileInView={{ width: `${c.score}%` }}
                viewport={{ once: true, amount: 0.4 }}
                transition={{
                  duration: 0.9,
                  delay: 0.1 + idx * 0.08,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="h-full rounded-full bg-gradient-to-r from-pink-500 via-violet-500 to-cyan-400"
              />
            </div>
            <span className="w-8 text-right text-gray-200">{c.score}%</span>
          </div>
        ))}
      </div>

      <div className="flex items-center justify-between text-[10px] font-mono text-gray-400 pt-2 border-t border-white/[0.07]">
        <span className="flex items-center gap-1.5 text-pink-300">
          <Sparkles className="w-3 h-3" />
          Conv2D → Pool → Dense
        </span>
        <span>10 Output Classes</span>
      </div>
    </div>
  );
}

export default function ProjectsSection() {
  const [activeProject, setActiveProject] = useState(null);

  return (
    <section
      id="projects"
      className="relative py-24 px-4 sm:px-6 scroll-mt-20 bg-gradient-to-b from-[#141427] via-[#0e0e1d] to-[#0a0a0f]"
    >
      <div className="mx-auto max-w-6xl">
        {/* Centered Heading */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.65 }}
          className="text-center mb-14"
        >
          <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-black neon-text mb-5">
            Featured Projects
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-pink-500 via-violet-500 to-cyan-400 mx-auto rounded-full mb-5" />
          <p className="text-base sm:text-lg text-gray-300 max-w-2xl mx-auto">
            Real applications and machine learning models built with modern tools.
          </p>
        </motion.div>

        {/* Project Cards */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-7">
          {PROJECTS.map((project, idx) => (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, y: 28 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.6, delay: idx * 0.12 }}
              whileHover={{ y: -5 }}
            >
              <SpotlightCard className="p-6 h-full flex flex-col justify-between group">
                <div>
                  {project.type === 'mgkvp' ? <MgkvpPreview /> : <CnnPreview />}

                  <div className="mt-6 flex items-center justify-between">
                    <span className="font-mono text-xs text-pink-400 font-semibold">
                      PROJECT {project.index}
                    </span>
                    <span className="text-xs text-cyan-300">{project.subtitle}</span>
                  </div>

                  <h3 className="mt-2 font-display text-2xl font-bold text-white group-hover:text-cyan-200 transition-colors">
                    {project.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-gray-300">
                    {project.summary}
                  </p>

                  <div className="mt-4 flex flex-wrap gap-2">
                    {project.tags.map((tag) => (
                      <span
                        key={tag}
                        className="rounded-full border border-violet-400/25 bg-violet-500/15 px-3 py-1 text-[11px] font-mono text-violet-200"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="mt-6 pt-5 border-t border-white/[0.08] flex items-center justify-between gap-3">
                  <button
                    type="button"
                    onClick={() => setActiveProject(project)}
                    className="inline-flex items-center gap-1.5 rounded-full bg-gradient-to-r from-violet-600 to-cyan-500 px-5 py-2 text-xs font-semibold text-white shadow-[0_0_18px_rgba(139,92,246,0.35)] hover:shadow-[0_0_24px_rgba(6,182,212,0.5)] transition-all"
                  >
                    View Details
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </button>
                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1.5 text-xs font-mono text-gray-300 hover:text-cyan-300 transition-colors"
                  >
                    <GithubIcon className="w-3.5 h-3.5" />
                    GitHub
                  </a>
                </div>
              </SpotlightCard>
            </motion.div>
          ))}
        </div>

        {/* GitHub CTA Card */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.55 }}
          className="mt-9"
        >
          <SpotlightCard className="p-6 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
            <div>
              <p className="font-display text-lg font-bold text-white">
                Explore more projects &amp; source code on GitHub
              </p>
              <p className="text-sm text-gray-300 mt-0.5">
                Visit github.com/Altamas1012 to view my repositories and experiments.
              </p>
            </div>
            <a
              href={PROFILE.github}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center justify-center gap-2 rounded-full border border-violet-400/40 bg-violet-500/15 px-5 py-2.5 text-sm font-semibold text-white hover:bg-gradient-to-r hover:from-violet-600 hover:to-cyan-500 transition-all shrink-0"
            >
              <GithubIcon className="w-4 h-4" />
              Visit GitHub
              <ArrowUpRight className="w-4 h-4" />
            </a>
          </SpotlightCard>
        </motion.div>
      </div>

      {/* Case Study Modal */}
      <AnimatePresence>
        {activeProject && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setActiveProject(null)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-md p-4"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.92, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.94, y: 12 }}
              transition={{ duration: 0.25 }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-xl rounded-2xl glass-card-strong p-6 sm:p-7 shadow-[0_24px_80px_rgba(124,58,237,0.35)]"
            >
              <button
                type="button"
                aria-label="Close modal"
                onClick={() => setActiveProject(null)}
                className="absolute top-4 right-4 inline-flex h-9 w-9 items-center justify-center rounded-full border border-white/15 bg-white/5 text-gray-200 hover:bg-violet-500/30 transition-colors"
              >
                <X className="w-4 h-4" />
              </button>

              <span className="font-mono text-xs text-pink-400">
                PROJECT {activeProject.index} · {activeProject.subtitle}
              </span>
              <h3 className="mt-2 font-display text-2xl sm:text-3xl font-bold text-white pr-10">
                {activeProject.title}
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-gray-300">
                {activeProject.summary}
              </p>

              <div className="mt-5 grid grid-cols-3 gap-3">
                {activeProject.metrics.map((m) => (
                  <div
                    key={m.label}
                    className="rounded-xl border border-violet-400/20 bg-white/[0.04] p-3"
                  >
                    <p className="text-[10px] font-mono uppercase text-gray-400">
                      {m.label}
                    </p>
                    <p className="mt-1 text-sm font-bold text-cyan-300">
                      {m.value}
                    </p>
                  </div>
                ))}
              </div>

              <div className="mt-6 space-y-2.5">
                <p className="font-mono text-xs uppercase tracking-wider text-gray-400">
                  Key Highlights
                </p>
                {activeProject.highlights.map((h) => (
                  <div key={h} className="flex items-start gap-2.5 text-sm text-gray-200">
                    <CheckCircle2 className="w-4 h-4 text-cyan-400 shrink-0 mt-0.5" />
                    <span>{h}</span>
                  </div>
                ))}
              </div>

              <div className="mt-7 flex items-center justify-end gap-3">
                <button
                  type="button"
                  onClick={() => setActiveProject(null)}
                  className="rounded-full border border-white/15 px-4 py-2 text-xs font-medium text-gray-200 hover:bg-white/10"
                >
                  Close
                </button>
                <a
                  href={activeProject.githubUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-full bg-gradient-to-r from-violet-600 to-cyan-500 px-5 py-2 text-xs font-semibold text-white"
                >
                  <GithubIcon className="w-3.5 h-3.5" />
                  Open GitHub
                </a>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
