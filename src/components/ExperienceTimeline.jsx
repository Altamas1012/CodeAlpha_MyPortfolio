import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { Calendar, MapPin, ArrowRight } from 'lucide-react';
import { EXPERIENCE } from '../data/portfolio';
import SpotlightCard from './SpotlightCard';

export default function ExperienceTimeline() {
  const containerRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start 75%', 'end 65%'],
  });

  const lineScaleY = useTransform(scrollYProgress, [0, 1], [0, 1]);

  return (
    <section
      id="experience"
      className="relative py-24 px-4 sm:px-6 scroll-mt-20 bg-gradient-to-b from-[#0a0a0f] via-[#101024] to-[#0a0a0f]"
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
            Experience &amp; Leadership
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-pink-500 via-violet-500 to-cyan-400 mx-auto rounded-full mb-5" />
          <p className="text-base sm:text-lg text-gray-300 max-w-2xl mx-auto">
            Hands-on roles in software engineering, teaching, and community leadership.
          </p>
        </motion.div>

        <div ref={containerRef} className="relative pl-7 sm:pl-12 space-y-8">
          <div
            aria-hidden="true"
            className="absolute left-2.5 sm:left-4 top-2 bottom-2 w-[2px] bg-violet-500/20 rounded-full"
          />
          <motion.div
            aria-hidden="true"
            style={{ scaleY: lineScaleY, originY: 0 }}
            className="absolute left-2.5 sm:left-4 top-2 bottom-2 w-[2px] bg-gradient-to-b from-pink-500 via-violet-500 to-cyan-400 rounded-full"
          />

          {EXPERIENCE.map((item, idx) => (
            <motion.div
              key={`${item.role}-${item.period}`}
              initial={{ opacity: 0, x: -16, y: 18 }}
              whileInView={{ opacity: 1, x: 0, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.55, delay: idx * 0.08 }}
              className="relative"
            >
              <span
                aria-hidden="true"
                className="absolute -left-[25px] sm:-left-[39px] top-7 flex h-4 w-4 items-center justify-center rounded-full bg-[#0a0a0f] border-2 border-cyan-400 shadow-[0_0_16px_rgba(6,182,212,0.75)]"
              >
                <span className="h-1.5 w-1.5 rounded-full bg-pink-400" />
              </span>

              <SpotlightCard className="p-6 sm:p-7">
                <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-3">
                  <div>
                    <span className="inline-block mb-2 rounded-full border border-pink-400/30 bg-pink-500/15 px-3 py-0.5 text-[10px] font-mono uppercase tracking-wider text-pink-200">
                      {item.kind}
                    </span>
                    <h3 className="font-display text-xl sm:text-2xl font-bold text-white">
                      {item.role}
                    </h3>
                    <p className="mt-1 text-sm font-semibold text-cyan-300">
                      {item.organization}
                    </p>
                  </div>

                  <div className="flex flex-col sm:items-end gap-1.5 text-xs font-mono text-gray-400 shrink-0">
                    <span className="inline-flex items-center gap-1.5">
                      <Calendar className="w-3.5 h-3.5 text-violet-400" />
                      {item.period}
                    </span>
                    <span className="inline-flex items-center gap-1.5">
                      <MapPin className="w-3.5 h-3.5 text-pink-400" />
                      {item.location}
                    </span>
                  </div>
                </div>

                <ul className="mt-5 space-y-2.5">
                  {item.bullets.map((b) => (
                    <li
                      key={b}
                      className="flex items-start gap-2.5 text-sm leading-relaxed text-gray-200"
                    >
                      <ArrowRight className="w-4 h-4 text-cyan-400 shrink-0 mt-0.5" />
                      <span>{b}</span>
                    </li>
                  ))}
                </ul>

                <div className="mt-5 pt-4 border-t border-white/[0.08] flex flex-wrap gap-2">
                  {item.impacts.map((chip) => (
                    <span
                      key={chip}
                      className="rounded-full border border-violet-400/25 bg-violet-500/15 px-3 py-1 text-[11px] font-mono text-violet-200"
                    >
                      {chip}
                    </span>
                  ))}
                </div>
              </SpotlightCard>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
