import React from 'react';
import { motion } from 'framer-motion';
import { ArrowUp, Mail } from 'lucide-react';
import { GithubIcon, LinkedinIcon } from './SocialIcons';
import { PROFILE } from '../data/portfolio';

export default function Footer() {
  return (
    <footer className="relative border-t border-violet-500/20 bg-[#08080f] py-10 px-4 sm:px-6">
      <div className="mx-auto max-w-6xl flex flex-col sm:flex-row items-center justify-between gap-5">
        <div className="text-center sm:text-left">
          <p className="font-display text-lg font-extrabold">
            <span className="neon-text">{PROFILE.name}</span>
          </p>
          <p className="text-xs text-gray-400 mt-1">
            Built with React, Tailwind CSS &amp; Framer Motion · ©{' '}
            {new Date().getFullYear()} All rights reserved.
          </p>
        </div>

        <div className="flex items-center gap-2.5">
          <a
            href={PROFILE.github}
            target="_blank"
            rel="noreferrer"
            aria-label="GitHub"
            className="inline-flex h-9 w-9 items-center justify-center rounded-full glass-card text-gray-300 hover:text-cyan-300 hover:border-cyan-400/50 transition-colors"
          >
            <GithubIcon className="w-4 h-4" />
          </a>
          <a
            href={PROFILE.linkedin}
            target="_blank"
            rel="noreferrer"
            aria-label="LinkedIn"
            className="inline-flex h-9 w-9 items-center justify-center rounded-full glass-card text-gray-300 hover:text-cyan-300 hover:border-cyan-400/50 transition-colors"
          >
            <LinkedinIcon className="w-4 h-4" />
          </a>
          <a
            href={`mailto:${PROFILE.email}`}
            aria-label="Email"
            className="inline-flex h-9 w-9 items-center justify-center rounded-full glass-card text-gray-300 hover:text-cyan-300 hover:border-cyan-400/50 transition-colors"
          >
            <Mail className="w-4 h-4" />
          </a>
          <motion.a
            href="#home"
            aria-label="Back to top"
            whileHover={{ y: -3 }}
            whileTap={{ scale: 0.94 }}
            className="ml-2 inline-flex h-9 w-9 items-center justify-center rounded-full bg-gradient-to-r from-violet-600 to-cyan-500 text-white shadow-[0_0_18px_rgba(139,92,246,0.45)]"
          >
            <ArrowUp className="w-4 h-4" />
          </motion.a>
        </div>
      </div>
    </footer>
  );
}
