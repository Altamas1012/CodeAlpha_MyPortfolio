import React from 'react';
import { motion } from 'framer-motion';
import { SiReact } from 'react-icons/si';
import { FaLaptopCode, FaRocket } from 'react-icons/fa6';

// Deterministic pseudo-random generator so positions never jump on re-renders
function seeded(i, offset = 0) {
  const x = Math.sin((i + 1) * 12.9898 + offset * 78.233) * 43758.5453;
  return x - Math.floor(x);
}

/**
 * Exact floating purple neon particle overlay used across sections (e.g. #contact)
 * matching the reference portfolio.
 */
export function SectionParticles({ count = 18, className = '' }) {
  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none absolute inset-0 overflow-hidden ${className}`}
    >
      {Array.from({ length: count }).map((_, i) => {
        const left = `${(seeded(i, 1) * 100).toFixed(2)}%`;
        const top = `${(seeded(i, 2) * 100).toFixed(2)}%`;
        const duration = 2 + seeded(i, 3) * 3;
        const delay = seeded(i, 4) * 2;
        return (
          <motion.div
            key={i}
            className="absolute w-1 h-1 bg-[#8b5cf6] rounded-full opacity-45"
            style={{ left, top }}
            animate={{
              y: [0, -20, 0],
              opacity: [0.2, 0.85, 0.2],
              scale: [0.6, 1.15, 0.6],
            }}
            transition={{
              duration,
              repeat: Infinity,
              delay,
              ease: 'easeInOut',
            }}
          />
        );
      })}
    </div>
  );
}

/**
 * Exact animated background cloned from the reference portfolio:
 * pulsing neon gradient overlay, floating dots, rotating rings & diamond,
 * pulsing circles, floating 3D glass screen, subtle floating tech icons,
 * vertical laser lines, and blurred corner glow orbs.
 */
export function HeroAnimatedBackground() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 overflow-hidden"
    >
      {/* Base gradient + pulsing neon tint */}
      <div className="absolute inset-0 bg-gradient-to-br from-[#0a0a0f] via-[#141427] to-[#1a1a2e]">
        <div className="absolute inset-0 bg-gradient-to-r from-[#8b5cf6]/10 via-[#3b82f6]/10 to-[#06b6d4]/10 animate-pulse" />
      </div>

      {/* Floating neon dots (20 dots) */}
      {Array.from({ length: 20 }).map((_, i) => {
        const left = `${(seeded(i, 11) * 100).toFixed(2)}%`;
        const top = `${(seeded(i, 12) * 100).toFixed(2)}%`;
        const duration = 3 + seeded(i, 13) * 2.2;
        const delay = seeded(i, 14) * 2;
        const isCyan = i % 4 === 0;
        return (
          <motion.div
            key={i}
            className={`absolute w-1 h-1 rounded-full opacity-60 ${
              isCyan ? 'bg-[#06b6d4]' : 'bg-[#8b5cf6]'
            }`}
            style={{ left, top }}
            animate={{
              y: [0, -30, 0],
              opacity: [0.3, 1, 0.3],
              scale: [1, 1.5, 1],
            }}
            transition={{
              duration,
              repeat: Infinity,
              delay,
              ease: 'easeInOut',
            }}
          />
        );
      })}

      {/* Rotating blue hollow circle */}
      <motion.div
        className="absolute top-1/4 left-1/4 w-20 h-20 border-2 border-[#3b82f6]/30 rounded-full"
        animate={{ rotate: 360, scale: [1, 1.2, 1] }}
        transition={{
          rotate: { duration: 20, repeat: Infinity, ease: 'linear' },
          scale: { duration: 4, repeat: Infinity, ease: 'easeInOut' },
        }}
      />

      {/* Rotating cyan diamond square */}
      <motion.div
        className="absolute top-3/4 right-1/4 w-16 h-16 border-2 border-[#06b6d4]/30 rotate-45"
        animate={{ rotate: [45, 405], y: [0, -20, 0] }}
        transition={{
          rotate: { duration: 15, repeat: Infinity, ease: 'linear' },
          y: { duration: 3, repeat: Infinity, ease: 'easeInOut' },
        }}
      />

      {/* Pulsing purple orb */}
      <motion.div
        className="absolute top-1/2 right-1/3 w-12 h-12 bg-[#8b5cf6]/20 rounded-full"
        animate={{ scale: [1, 1.5, 1], opacity: [0.3, 0.8, 0.3] }}
        transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
      />

      {/* Floating 3D glass card mockup */}
      <motion.div
        className="hidden sm:block absolute top-1/3 right-[18%] w-16 h-28 bg-gradient-to-b from-[#3b82f6]/20 to-[#8b5cf6]/20 rounded-lg border border-white/10"
        animate={{ y: [0, -20, 0], rotateY: [0, 12, 0] }}
        transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
        style={{ perspective: 600 }}
      >
        <div className="w-12 h-20 bg-[#3b82f6]/30 rounded-md m-2 animate-pulse" />
      </motion.div>

      {/* Subtle floating real vector tech icons */}
      <motion.div
        className="absolute bottom-1/3 left-1/3 opacity-25 text-[#61DAFB] select-none"
        animate={{ y: [0, -15, 0], rotate: [0, 360] }}
        transition={{
          y: { duration: 5, repeat: Infinity, ease: 'easeInOut' },
          rotate: { duration: 24, repeat: Infinity, ease: 'linear' },
        }}
      >
        <SiReact className="w-9 h-9 sm:w-11 sm:h-11" />
      </motion.div>
      <motion.div
        className="absolute top-1/2 left-[22%] opacity-25 text-[#8b5cf6] select-none"
        animate={{ y: [0, -25, 0], x: [0, 10, 0] }}
        transition={{ duration: 7, repeat: Infinity, delay: 1, ease: 'easeInOut' }}
      >
        <FaLaptopCode className="w-8 h-8 sm:w-10 sm:h-10" />
      </motion.div>
      <motion.div
        className="absolute bottom-1/4 right-1/3 opacity-25 text-[#06b6d4] select-none"
        animate={{ y: [0, -20, 0], rotate: [0, 15, 0] }}
        transition={{ duration: 4, repeat: Infinity, delay: 2, ease: 'easeInOut' }}
      >
        <FaRocket className="w-7 h-7 sm:w-9 sm:h-9" />
      </motion.div>

      {/* Vertical glowing laser beams */}
      <motion.div
        className="absolute top-0 left-1/4 w-px h-full bg-gradient-to-b from-transparent via-[#8b5cf6]/35 to-transparent"
        animate={{ opacity: [0.3, 0.85, 0.3] }}
        transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
      />
      <motion.div
        className="absolute top-0 right-1/3 w-px h-full bg-gradient-to-b from-transparent via-[#06b6d4]/35 to-transparent"
        animate={{ opacity: [0.3, 0.85, 0.3] }}
        transition={{ duration: 4, repeat: Infinity, delay: 1, ease: 'easeInOut' }}
      />

      {/* Blurred pulsing glow dots */}
      <motion.div
        className="absolute top-[16%] left-[16%] w-8 h-8 bg-[#8b5cf6]/40 rounded-full blur-sm"
        animate={{ scale: [1, 2, 1], opacity: [0.4, 0.8, 0.4] }}
        transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
      />
      <motion.div
        className="absolute bottom-[16%] right-[16%] w-6 h-6 bg-[#06b6d4]/40 rounded-full blur-sm"
        animate={{ scale: [1, 1.8, 1], opacity: [0.4, 0.9, 0.4] }}
        transition={{ duration: 6, repeat: Infinity, delay: 2, ease: 'easeInOut' }}
      />
    </div>
  );
}

/**
 * Full-page fixed ambient neon background so the entire portfolio shares the
 * exact reference floating dot + soft glow atmosphere as you scroll.
 */
export function GlobalAmbientBackground() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden"
    >
      <div className="absolute inset-0 bg-[#0a0a0f]" />
      <div className="absolute inset-0 bg-gradient-to-br from-[#8b5cf6]/[0.05] via-transparent to-[#06b6d4]/[0.05]" />
      <SectionParticles count={26} />
    </div>
  );
}
