import React from 'react';
import { MARQUEE_ROW_1, MARQUEE_ROW_2 } from '../data/portfolio';
import { SkillLogo } from './SkillLogos';

function MarqueeRow({ items, direction = 'left' }) {
  const repeated = [...items, ...items];
  return (
    <div className="relative overflow-hidden py-2">
      <div
        className={`flex w-max gap-3.5 ${
          direction === 'left' ? 'animate-marquee-left' : 'animate-marquee-right'
        }`}
      >
        {repeated.map((item, idx) => (
          <span
            key={`${item.label}-${idx}`}
            className="inline-flex items-center gap-2.5 rounded-full border border-violet-500/25 bg-[#141427]/85 px-4 py-2 text-xs sm:text-sm font-medium text-gray-200 whitespace-nowrap transition-all hover:border-cyan-400/50 hover:shadow-[0_0_16px_rgba(6,182,212,0.28)]"
          >
            <SkillLogo id={item.logo} className="w-5 h-5 shrink-0 rounded" />
            {item.label}
          </span>
        ))}
      </div>
    </div>
  );
}

export default function TechMarquee() {
  return (
    <section
      aria-label="Core technologies and interests"
      className="marquee-wrap relative py-8 border-y border-violet-500/15 bg-[#0c0c18]/80 overflow-hidden"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 left-0 w-20 sm:w-32 bg-gradient-to-r from-[#0a0a0f] to-transparent z-10"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 right-0 w-20 sm:w-32 bg-gradient-to-l from-[#0a0a0f] to-transparent z-10"
      />
      <div className="space-y-1">
        <MarqueeRow items={MARQUEE_ROW_1} direction="left" />
        <MarqueeRow items={MARQUEE_ROW_2} direction="right" />
      </div>
    </section>
  );
}
