import React from 'react';
import { FaGithub, FaLinkedin } from 'react-icons/fa6';

export function GithubIcon({ className = 'w-4 h-4' }) {
  return <FaGithub className={className} aria-hidden="true" />;
}

export function LinkedinIcon({ className = 'w-4 h-4' }) {
  return <FaLinkedin className={className} aria-hidden="true" />;
}
