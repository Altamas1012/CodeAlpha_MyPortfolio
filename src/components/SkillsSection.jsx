import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { SKILLS } from '../data/portfolio';
import { SkillLogo, SKILL_ICON_META } from './SkillLogos';
import { SectionParticles } from './AnimatedBackground';
import SpotlightCard from './SpotlightCard';

const CATEGORIES = ['All', 'Frontend', 'Backend & Systems', 'Interests'];

export default function SkillsSection() {
  const [selected, setSelected] = useState('All');

  const filtered =
    selected === 'All'
      ? SKILLS
      : SKILLS.filter((skill) => skill.category === selected);

  return (
    <section
      id="skills"
      className="relative py-24 px-4 sm:px-6 scroll-mt-20 bg-gradient-to-b from-[#0a0a0f] via-[#121226] to-[#141427]"
    >
      <SectionParticles count={16} />
      <div className="relative z-10 mx-auto max-w-6xl">
        {/* Centered Heading matching reference */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.65 }}
          className="text-center mb-12"
        >
          <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-black neon-text mb-5">
            Skills And Technologies
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-pink-500 via-violet-500 to-cyan-400 mx-auto rounded-full mb-5" />
          <p className="text-base sm:text-lg text-gray-300 max-w-2xl mx-auto">
            Tools, languages, and core computer science technologies I build with every day.
          </p>
        </motion.div>

        {/* Filter Tabs */}
        <div className="flex justify-center mb-11">
          <div className="inline-flex flex-wrap justify-center gap-1.5 rounded-2xl border border-violet-500/25 bg-[#0e0e1e]/90 p-1.5">
            {CATEGORIES.map((cat) => {
              const active = selected === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setSelected(cat)}
                  className={`relative px-4 sm:px-5 py-2 text-xs sm:text-sm font-semibold rounded-xl transition-colors ${
                    active ? 'text-white' : 'text-gray-400 hover:text-white'
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="skill-filter-pill"
                      transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                      className="absolute inset-0 rounded-xl bg-gradient-to-r from-violet-600 via-purple-600 to-cyan-500 shadow-[0_0_20px_rgba(139,92,246,0.45)]"
                    />
                  )}
                  <span className="relative z-10">{cat}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Rich Skill Cards Grid with real logo images */}
        <motion.div
          layout
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5"
        >
          <AnimatePresence mode="popLayout">
            {filtered.map((skill) => {
              const meta = SKILL_ICON_META[skill.logo] || SKILL_ICON_META['web-dev'];
              return (
                <motion.div
                  key={skill.name}
                  layout
                  initial={{ opacity: 0, scale: 0.9, y: 18 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                  whileHover={{ y: -6, scale: 1.03, rotateY: 5 }}
                  style={{ transformStyle: 'preserve-3d' }}
                >
                  <SpotlightCard
                    spotlightColor={meta.glow}
                    className="p-5 h-full flex flex-col justify-between group"
                  >
                    <div>
                      <div className="flex items-start justify-between gap-3">
                        {/* Real Official Brand / Tech Icon */}
                        <div
                          className="relative h-14 w-14 rounded-2xl border border-white/10 bg-[#0d0d1b]/95 flex items-center justify-center transition-transform duration-300 group-hover:scale-110"
                          style={{ boxShadow: `0 0 22px ${meta.glow}` }}
                        >
                          <SkillLogo id={skill.logo} className="w-8 h-8" />
                        </div>
                        <span className="rounded-full border border-violet-400/25 bg-violet-500/15 px-2.5 py-1 text-[10px] font-mono uppercase tracking-wider text-violet-200">
                          {skill.category === 'Backend & Systems' ? 'Systems' : skill.category}
                        </span>
                      </div>

                      <h3 className="mt-4 font-display text-lg font-bold text-white group-hover:text-cyan-300 transition-colors">
                        {skill.name}
                      </h3>
                      <p className="mt-1.5 text-xs leading-relaxed text-gray-300">
                        {skill.description}
                      </p>
                    </div>

                    {/* Animated neon progress bar */}
                    <div className="mt-4 pt-3 border-t border-white/[0.06]">
                      <div className="flex items-center justify-between text-[11px] font-mono mb-1.5">
                        <span className="text-gray-400">Proficiency</span>
                        <span className="text-cyan-300 font-semibold">{skill.level}%</span>
                      </div>
                      <div className="h-2 w-full rounded-full bg-white/[0.07] overflow-hidden">
                        <motion.div
                          initial={{ width: 0 }}
                          whileInView={{ width: `${skill.level}%` }}
                          viewport={{ once: true, amount: 0.3 }}
                          transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
                          className="h-full rounded-full bg-gradient-to-r from-violet-500 via-purple-400 to-cyan-400"
                        />
                      </div>
                    </div>
                  </SpotlightCard>
                </motion.div>
              );
            })}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}
