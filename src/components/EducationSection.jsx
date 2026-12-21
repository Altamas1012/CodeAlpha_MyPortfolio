import React from 'react';
import { motion } from 'framer-motion';
import { Calendar, MapPin, BookMarked } from 'lucide-react';
import { EDUCATION } from '../data/portfolio';
import SpotlightCard from './SpotlightCard';

function GpaRing({ gpa, maxGpa }) {
  const radius = 50;
  const circumference = 2 * Math.PI * radius;
  const ratio = gpa / maxGpa;
  const targetOffset = circumference * (1 - ratio);

  return (
    <div className="relative h-32 w-32 flex items-center justify-center shrink-0">
      <svg className="h-32 w-32 -rotate-90" viewBox="0 0 120 120">
        <circle
          cx="60"
          cy="60"
          r={radius}
          fill="none"
          stroke="rgba(139, 92, 246, 0.16)"
          strokeWidth="9"
        />
        <motion.circle
          cx="60"
          cy="60"
          r={radius}
          fill="none"
          stroke="url(#gpaNeonGradient)"
          strokeWidth="9"
          strokeLinecap="round"
          strokeDasharray={circumference}
          initial={{ strokeDashoffset: circumference }}
          whileInView={{ strokeDashoffset: targetOffset }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 1.25, ease: [0.22, 1, 0.36, 1] }}
        />
        <defs>
          <linearGradient id="gpaNeonGradient" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#EC4899" />
            <stop offset="50%" stopColor="#8B5CF6" />
            <stop offset="100%" stopColor="#06B6D4" />
          </linearGradient>
        </defs>
      </svg>
      <div className="absolute inset-0 flex flex-col items-center justify-center text-center">
        <span className="font-display text-2xl font-black neon-text leading-none">
          {gpa.toFixed(1)}
        </span>
        <span className="text-[10px] font-mono text-gray-400 mt-1">
          / {maxGpa.toFixed(1)} GPA
        </span>
      </div>
    </div>
  );
}

export default function EducationSection() {
  return (
    <section
      id="education"
      className="relative py-24 px-4 sm:px-6 scroll-mt-20 bg-gradient-to-b from-[#0a0a0f] via-[#121226] to-[#141427]"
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
            Education
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-pink-500 via-violet-500 to-cyan-400 mx-auto rounded-full mb-5" />
          <p className="text-base sm:text-lg text-gray-300 max-w-2xl mx-auto">
            Academic background and core computer science coursework.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 26 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.65 }}
        >
          <SpotlightCard className="p-6 sm:p-9">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-8">
              <div className="space-y-4">
                <div className="flex flex-wrap items-center gap-2.5">
                  <span className="rounded-full border border-violet-400/35 bg-violet-500/15 px-3.5 py-1 text-[11px] font-mono text-violet-200">
                    {EDUCATION.currentStatus}
                  </span>
                  <span className="inline-flex items-center gap-1.5 text-xs font-mono text-cyan-300">
                    <Calendar className="w-3.5 h-3.5" />
                    {EDUCATION.graduation}
                  </span>
                </div>

                <div>
                  <h3 className="font-display text-2xl sm:text-3xl font-bold text-white">
                    {EDUCATION.institution}
                  </h3>
                  <p className="mt-1.5 text-base sm:text-lg font-semibold neon-text-soft">
                    {EDUCATION.degree}
                  </p>
                  <p className="mt-1 inline-flex items-center gap-1.5 text-sm text-gray-400">
                    <MapPin className="w-4 h-4 text-pink-400" />
                    {EDUCATION.campus}
                  </p>
                </div>

                <div className="pt-2">
                  <p className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-gray-400 mb-3">
                    <BookMarked className="w-3.5 h-3.5 text-cyan-400" />
                    Relevant Coursework
                  </p>
                  <div className="flex flex-wrap gap-2.5">
                    {EDUCATION.coursework.map((course, idx) => (
                      <motion.span
                        key={course}
                        initial={{ opacity: 0, y: 10 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.1 + idx * 0.08 }}
                        whileHover={{ y: -2 }}
                        className="rounded-xl border border-violet-400/25 bg-violet-500/10 px-3.5 py-2 text-xs sm:text-sm font-medium text-gray-100 hover:border-cyan-400/50 hover:text-cyan-200 transition-colors"
                      >
                        {course}
                      </motion.span>
                    ))}
                  </div>
                </div>
              </div>

              <div className="flex md:flex-col items-center gap-4 md:gap-2 pt-4 md:pt-0 border-t md:border-t-0 md:border-l border-violet-500/20 md:pl-9 shrink-0">
                <GpaRing gpa={EDUCATION.gpa} maxGpa={EDUCATION.maxGpa} />
                <div className="md:text-center">
                  <p className="text-sm font-bold text-white">Cumulative GPA</p>
                  <p className="text-xs text-gray-400">Strong academic record</p>
                </div>
              </div>
            </div>
          </SpotlightCard>
        </motion.div>
      </div>
    </section>
  );
}
