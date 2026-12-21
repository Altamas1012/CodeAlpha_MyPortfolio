import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import {
  ArrowDown,
  Mail,
  MapPin,
  Phone,
  Send,
} from 'lucide-react';
import { FaLaptopCode, FaStar, FaRocket } from 'react-icons/fa6';
import { GithubIcon, LinkedinIcon } from './SocialIcons';
import { HeroAnimatedBackground } from './AnimatedBackground';
import { PROFILE } from '../data/portfolio';

function TypewriterRole({ roles }) {
  const [roleIdx, setRoleIdx] = useState(0);
  const [text, setText] = useState(roles[0]);
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const current = roles[roleIdx];
    let pauseTimer;
    const timeout = setTimeout(
      () => {
        if (!deleting) {
          if (text.length < current.length) {
            setText(current.slice(0, text.length + 1));
          } else {
            pauseTimer = setTimeout(() => setDeleting(true), 1200);
          }
        } else {
          if (text.length > 0) {
            setText(current.slice(0, text.length - 1));
          } else {
            setDeleting(false);
            setRoleIdx((i) => (i + 1) % roles.length);
          }
        }
      },
      deleting ? 42 : 76
    );

    return () => {
      clearTimeout(timeout);
      if (pauseTimer) clearTimeout(pauseTimer);
    };
  }, [text, deleting, roleIdx, roles]);

  return (
    <span className="inline-flex items-center font-semibold text-[#06b6d4]">
      {text}
      <span className="ml-1 inline-block h-[1.05em] w-[2.5px] bg-[#ec4899] animate-caret" />
    </span>
  );
}

/**
 * Exact reference profile modal animation:
 * - Entrance from right (x: 100 -> 0, duration 1s, delay 0.4s)
 * - Outer dashed purple ring rotating +360deg (20s linear infinite)
 * - Middle solid blue ring with glow-blue rotating -360deg (15s linear infinite)
 * - Inner glass-card circular photo with glow-purple & animate-pulse-glow, hover scale 1.05
 * - Gradient overlay from purple/20 -> transparent -> blue/20
 * - 3 floating glass emoji badges orbiting/bouncing on exact durations (4s, 3s, 5s)
 */
function ProfileModalFrame() {
  return (
    <motion.div
      initial={{ opacity: 0, x: 100 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 1, delay: 0.4 }}
      className="flex justify-center relative order-1 lg:order-2"
    >
      <div className="relative w-64 h-64 sm:w-80 sm:h-80 lg:w-96 lg:h-96">
        {/* Ring 1: Outer dashed purple ring spinning clockwise */}
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ duration: 20, repeat: Infinity, ease: 'linear' }}
          className="absolute inset-0 rounded-full border-2 border-dashed border-[#8b5cf6]/35"
        />

        {/* Ring 2: Middle blue glowing ring spinning counter-clockwise */}
        <motion.div
          animate={{ rotate: -360 }}
          transition={{ duration: 15, repeat: Infinity, ease: 'linear' }}
          className="absolute inset-3 sm:inset-4 rounded-full border border-[#3b82f6]/45 glow-blue"
        />

        {/* Inner circular profile photo with pulseGlow */}
        <motion.div
          whileHover={{ scale: 1.05 }}
          transition={{ type: 'spring', stiffness: 260, damping: 18 }}
          className="absolute inset-6 sm:inset-8 glass-card rounded-full overflow-hidden glow-purple animate-pulse-glow cursor-pointer"
        >
          <img
            src={PROFILE.photo}
            alt={`${PROFILE.name} - Web & Software Developer`}
            className="h-full w-full object-cover object-top rounded-full"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#8b5cf6]/20 via-transparent to-[#3b82f6]/20 rounded-full" />
        </motion.div>

        {/* Floating Badge 1: Top-Right (glow-cyan, y: [0, -20, 0], 4s) */}
        <motion.div
          animate={{ y: [0, -20, 0] }}
          transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
          className="absolute -top-2 -right-2 sm:-top-4 sm:-right-4 glass-card p-3 sm:p-4 rounded-xl sm:rounded-2xl glow-cyan select-none flex items-center justify-center"
        >
          <FaLaptopCode className="w-5 h-5 sm:w-7 sm:h-7 text-[#06b6d4]" aria-hidden="true" />
        </motion.div>

        {/* Floating Badge 2: Bottom-Left (glow-purple, y: [0, -15, 0], 3s, delay 1s) */}
        <motion.div
          animate={{ y: [0, -15, 0] }}
          transition={{ duration: 3, repeat: Infinity, delay: 1, ease: 'easeInOut' }}
          className="absolute -bottom-2 -left-2 sm:-bottom-4 sm:-left-4 glass-card p-3 sm:p-4 rounded-xl sm:rounded-2xl glow-purple select-none flex items-center justify-center"
        >
          <FaStar className="w-5 h-5 sm:w-7 sm:h-7 text-[#a78bfa]" aria-hidden="true" />
        </motion.div>

        {/* Floating Badge 3: Mid-Right (glow-blue, x: [0, 15, 0], y: [0, -10, 0], 5s, delay 2s) */}
        <motion.div
          animate={{ x: [0, 15, 0], y: [0, -10, 0] }}
          transition={{ duration: 5, repeat: Infinity, delay: 2, ease: 'easeInOut' }}
          className="absolute top-1/2 -right-4 sm:-right-6 glass-card p-2.5 sm:p-3.5 rounded-xl glow-blue select-none flex items-center justify-center"
        >
          <FaRocket className="w-4 h-4 sm:w-6 sm:h-6 text-[#60a5fa]" aria-hidden="true" />
        </motion.div>
      </div>
    </motion.div>
  );
}

export default function Hero() {
  const socials = [
    { label: 'GitHub', href: PROFILE.github, icon: GithubIcon, external: true },
    { label: 'LinkedIn', href: PROFILE.linkedin, icon: LinkedinIcon, external: true },
    { label: 'Email', href: `mailto:${PROFILE.email}`, icon: Mail, external: false },
    { label: 'Phone', href: PROFILE.phoneHref, icon: Phone, external: false },
  ];

  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center pt-24 pb-16 px-4 sm:px-6 overflow-hidden"
    >
      {/* Exact reference animated background */}
      <HeroAnimatedBackground />

      <div className="relative z-10 mx-auto w-full max-w-6xl">
        <div className="grid lg:grid-cols-2 gap-10 lg:gap-12 items-center">
          {/* Left column entering from left (x: -100 -> 0) */}
          <motion.div
            initial={{ opacity: 0, x: -100 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 1, delay: 0.2 }}
            className="space-y-6 lg:space-y-7 text-center lg:text-left order-2 lg:order-1"
          >
            <div className="space-y-4">
              <motion.p
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 }}
                className="text-[#06b6d4] text-sm sm:text-base md:text-lg font-medium tracking-wider uppercase"
              >
                Hello, I&apos;m
              </motion.p>

              <motion.h1
                initial={{ opacity: 0, y: 30, scale: 0.9 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                transition={{ delay: 0.5, duration: 0.8 }}
                className="font-display text-5xl sm:text-6xl lg:text-7xl xl:text-8xl font-black leading-[0.95] text-glow"
              >
                <span className="block neon-text">{PROFILE.firstName}</span>
                <span className="block text-white mt-1">{PROFILE.lastName}</span>
              </motion.h1>
            </div>

            <motion.h2
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.65 }}
              className="text-xl sm:text-2xl lg:text-3xl font-medium min-h-[2.4rem]"
            >
              <TypewriterRole roles={PROFILE.headlineRoles} />
            </motion.h2>

            <motion.p
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.8 }}
              className="max-w-xl mx-auto lg:mx-0 text-sm sm:text-base lg:text-lg leading-relaxed text-gray-300"
            >
              {PROFILE.tagline}
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.95 }}
              className="flex items-center justify-center lg:justify-start gap-2 text-sm text-gray-400"
            >
              <MapPin className="w-4 h-4 text-[#ec4899]" />
              <span>{PROFILE.location}</span>
            </motion.div>

            {/* Exact reference buttons */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1.1 }}
              className="flex flex-col sm:flex-row gap-4 lg:gap-5 pt-2 justify-center lg:justify-start"
            >
              <motion.a
                href="#projects"
                whileHover={{ scale: 1.05, y: -2 }}
                whileTap={{ scale: 0.95 }}
                className="neon-button px-7 py-3.5 text-sm lg:text-base gap-2"
              >
                <span>View Projects</span>
                <ArrowDown className="w-4 h-4 -rotate-90" />
              </motion.a>
              <motion.a
                href="#contact"
                whileHover={{ scale: 1.05, y: -2 }}
                whileTap={{ scale: 0.95 }}
                className="glass-card px-7 py-3.5 rounded-full border border-[#06b6d4]/30 text-white font-semibold hover:bg-[#06b6d4]/10 hover:border-[#06b6d4]/60 transition-all duration-300 inline-flex items-center justify-center gap-2.5 group text-sm lg:text-base"
              >
                <span>Hire Me</span>
                <Send className="w-4 h-4 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
              </motion.a>
            </motion.div>

            {/* Social Icons */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1.25 }}
              className="flex items-center justify-center lg:justify-start gap-3 pt-1"
            >
              {socials.map(({ label, href, icon: Icon, external }) => (
                <motion.a
                  key={label}
                  href={href}
                  target={external ? '_blank' : undefined}
                  rel={external ? 'noreferrer' : undefined}
                  aria-label={label}
                  whileHover={{ y: -4, scale: 1.12 }}
                  whileTap={{ scale: 0.94 }}
                  className="inline-flex h-11 w-11 items-center justify-center rounded-full glass-card text-gray-200 hover:text-[#06b6d4] hover:border-[#06b6d4]/50 hover:shadow-[0_0_20px_rgba(6,182,212,0.35)] transition-all"
                >
                  <Icon className="w-4 h-4" />
                </motion.a>
              ))}
            </motion.div>
          </motion.div>

          {/* Right column: Exact reference animated profile modal */}
          <ProfileModalFrame />
        </div>
      </div>

      {/* Exact reference SCROLL indicator */}
      <motion.a
        href="#about"
        aria-label="Scroll down"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5 }}
        className="hidden sm:block absolute bottom-7 left-1/2 -translate-x-1/2 z-10"
      >
        <motion.div
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
          className="flex flex-col items-center gap-1.5 text-[#06b6d4]"
        >
          <span className="text-xs font-semibold tracking-[0.2em]">SCROLL</span>
          <ArrowDown className="w-5 h-5 animate-bounce" />
        </motion.div>
      </motion.a>
    </section>
  );
}
