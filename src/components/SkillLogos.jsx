import React from 'react';
import {
  SiJavascript,
  SiReact,
  SiHtml5,
  SiCss,
  SiTailwindcss,
  SiGooglecloud,
  SiTensorflow,
} from 'react-icons/si';
import {
  FaDatabase,
  FaSitemap,
  FaGlobe,
  FaNetworkWired,
  FaMicrochip,
  FaLaptopCode,
  FaMobileScreen,
} from 'react-icons/fa6';

/**
 * Real official brand & tech vector icons from react-icons (Simple Icons + Font Awesome 6),
 * styled with each technology's authentic brand color. Zero cartoon SVGs or emojis.
 */
export const SKILL_ICON_META = {
  javascript: { Icon: SiJavascript, color: '#F7DF1E', glow: 'rgba(247, 223, 30, 0.35)' },
  react: { Icon: SiReact, color: '#61DAFB', glow: 'rgba(97, 218, 251, 0.38)' },
  html5: { Icon: SiHtml5, color: '#E34F26', glow: 'rgba(227, 79, 38, 0.38)' },
  css3: { Icon: SiCss, color: '#2965F1', glow: 'rgba(41, 101, 241, 0.38)' },
  tailwind: { Icon: SiTailwindcss, color: '#06B6D4', glow: 'rgba(6, 182, 212, 0.4)' },
  dbms: { Icon: FaDatabase, color: '#A78BFA', glow: 'rgba(167, 139, 250, 0.38)' },
  'system-design': { Icon: FaSitemap, color: '#8B5CF6', glow: 'rgba(139, 92, 246, 0.4)' },
  'web-apps': { Icon: FaGlobe, color: '#38BDF8', glow: 'rgba(56, 189, 248, 0.4)' },
  dsa: { Icon: FaNetworkWired, color: '#22D3EE', glow: 'rgba(34, 211, 238, 0.4)' },
  os: { Icon: FaMicrochip, color: '#C084FC', glow: 'rgba(192, 132, 252, 0.4)' },
  'web-dev': { Icon: FaLaptopCode, color: '#60A5FA', glow: 'rgba(96, 165, 250, 0.4)' },
  'app-dev': { Icon: FaMobileScreen, color: '#EC4899', glow: 'rgba(236, 72, 153, 0.4)' },
  cloud: { Icon: SiGooglecloud, color: '#4285F4', glow: 'rgba(66, 133, 244, 0.4)' },
  cnn: { Icon: SiTensorflow, color: '#FF6F00', glow: 'rgba(255, 111, 0, 0.4)' },
};

export function SkillLogo({ id, className = 'w-7 h-7' }) {
  const entry = SKILL_ICON_META[id] || SKILL_ICON_META['web-dev'];
  const { Icon, color } = entry;
  return (
    <Icon
      className={className}
      style={{ color }}
      aria-hidden="true"
    />
  );
}
