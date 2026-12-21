import React, { useEffect, useRef, useState } from 'react';
import { motion, useInView } from 'framer-motion';
import { Code2, Cpu, Cloud, MapPin, GraduationCap } from 'lucide-react';
import { PROFILE, STATS } from '../data/portfolio';
import SpotlightCard from './SpotlightCard';

function AnimatedCounter({ value, decimals = 0, suffix = '' }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, amount: 0.5 });
  const [display, setDisplay] = useState(0);

  useEffect(() => {
    if (!inView) return;
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) {
      setDisplay(value);
      return;
    }

    const duration = 1200;
    const start = performance.now();
    let raf;
    const tick = (now) => {
      const t = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - t, 3);
      setDisplay(value * eased);
      if (t < 1) {
        raf = requestAnimationFrame(tick);
      } else {
        setDisplay(value);
      }
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [inView, value]);

  return (
    <span ref={ref}>
      {display.toFixed(decimals)}
      {suffix}
    </span>
  );
}

const PILLARS = [
  {
    icon: Code2,
    title: 'Web Development',
    desc: 'Building responsive React.js & Tailwind CSS interfaces with clean code and smooth animations.',
    color: 'from-violet-500 to-purple-500',
  },
  {
    icon: Cpu,
    title: 'Software & CS Core',
    desc: 'Strong grounding in Data Structures & Algorithms, Operating Systems, DBMS, and System Design.',
    color: 'from-cyan-500 to-blue-500',
  },
  {
    icon: Cloud,
    title: 'App & Cloud Interests',
    desc: 'Exploring cross-platform app development, cloud computing, and deep learning models (CNN).',
    color: 'from-pink-500 to-violet-500',
  },
];

export default function AboutStats() {
  return (
    <section
      id="about"
      className="relative py-24 px-4 sm:px-6 scroll-mt-20 bg-gradient-to-b from-[#141427] via-[#0e0e1d] to-[#0a0a0f]"
    >
      <div className="mx-auto max-w-6xl">
        {/* Centered Reference Heading */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.65 }}
          className="text-center mb-16"
        >
          <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-black neon-text mb-5">
            About Me
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-pink-500 via-violet-500 to-cyan-400 mx-auto rounded-full mb-5" />
          <p className="text-base sm:text-lg text-gray-300 max-w-2xl mx-auto">
            Passionate about crafting clean, interactive web experiences and scalable software solutions.
          </p>
        </motion.div>

        {/* Portrait + Bio Split */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center mb-14">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.65 }}
            className="lg:col-span-4 flex justify-center"
          >
            <div className="relative group">
              <div
                aria-hidden="true"
                className="absolute -inset-2 rounded-3xl bg-gradient-to-tr from-violet-600 via-cyan-500 to-pink-500 opacity-50 blur-xl group-hover:opacity-80 transition-opacity duration-500"
              />
              <div className="relative w-64 sm:w-72 aspect-[4/5] rounded-2xl overflow-hidden border border-violet-400/35 bg-[#141427] shadow-2xl">
                <img
                  src={PROFILE.photo}
                  alt={PROFILE.name}
                  className="h-full w-full object-cover object-top transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#0a0a0f] via-[#0a0a0f]/75 to-transparent p-4 pt-12">
                  <p className="font-display font-bold text-white text-lg">
                    {PROFILE.name}
                  </p>
                  <p className="text-xs font-mono text-cyan-300">
                    Web &amp; Software Developer
                  </p>
                </div>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.65 }}
            className="lg:col-span-8 space-y-6"
          >
            <SpotlightCard className="p-6 sm:p-8">
              <h3 className="font-display text-2xl font-bold text-white mb-3">
                Hello! I&apos;m <span className="neon-text-soft">{PROFILE.name}</span>
              </h3>
              <p className="text-gray-300 leading-relaxed text-sm sm:text-base">
                I&apos;m a dedicated <strong className="text-white">Web Developer &amp; Software Developer</strong>{' '}
                from Varanasi, currently pursuing a <strong className="text-cyan-300">Bachelor of Computer Application (BCA)</strong>{' '}
                at Mahatma Gandhi Kashi Vidhyapeeth (MGKVP). I enjoy turning real-world problems into fast, modern,
                user-friendly web applications using React.js, JavaScript, HTML5, CSS3, and Tailwind CSS.
              </p>
              <div className="mt-5 flex flex-wrap gap-3 text-xs font-mono">
                <span className="inline-flex items-center gap-1.5 rounded-full border border-violet-400/30 bg-violet-500/15 px-3.5 py-1.5 text-violet-200">
                  <GraduationCap className="w-3.5 h-3.5 text-cyan-300" />
                  BCA (2025) Pursuing.
                </span>
                <span className="inline-flex items-center gap-1.5 rounded-full border border-cyan-400/30 bg-cyan-500/15 px-3.5 py-1.5 text-cyan-200">
                  <MapPin className="w-3.5 h-3.5 text-pink-400" />
                   Varanasi
                </span>
              </div>
            </SpotlightCard>

            {/* Stats Grid */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3.5">
              {STATS.map((stat, idx) => (
                <motion.div
                  key={stat.label}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.3 }}
                  transition={{ duration: 0.5, delay: idx * 0.08 }}
                >
                  <SpotlightCard className="p-4 text-center h-full">
                    <p className="font-display text-2xl sm:text-3xl font-black neon-text">
                      <AnimatedCounter
                        value={stat.value}
                        decimals={stat.decimals}
                        suffix={stat.suffix}
                      />
                    </p>
                    <p className="mt-1 text-xs font-semibold text-white">
                      {stat.label}
                    </p>
                    <p className="mt-0.5 text-[11px] text-gray-400">{stat.sub}</p>
                  </SpotlightCard>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>

        {/* Pillars */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {PILLARS.map((item, idx) => {
            const Icon = item.icon;
            return (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{ duration: 0.55, delay: idx * 0.1 }}
                whileHover={{ y: -5 }}
              >
                <SpotlightCard className="p-6 h-full group">
                  <div
                    className={`inline-flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br ${item.color} text-white shadow-lg transition-transform duration-300 group-hover:scale-110 group-hover:rotate-3`}
                  >
                    <Icon className="w-6 h-6" />
                  </div>
                  <h3 className="mt-4 font-display text-lg font-bold text-white">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-gray-300">
                    {item.desc}
                  </p>
                </SpotlightCard>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
