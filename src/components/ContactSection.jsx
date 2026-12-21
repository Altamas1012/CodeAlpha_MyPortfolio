import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  AlertCircle,
  Check,
  Copy,
  Loader2,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
  Send,
} from 'lucide-react';
import { GithubIcon, LinkedinIcon } from './SocialIcons';
import { SectionParticles } from './AnimatedBackground';
import { PROFILE } from '../data/portfolio';

const FORMSUBMIT_ENDPOINT = `https://formsubmit.co/ajax/${PROFILE.email}`;

export default function ContactSection() {
  const [copied, setCopied] = useState(false);
  const [form, setForm] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
    _honey: '',
  });
  const [status, setStatus] = useState('idle'); // idle | sending | success | error
  const [feedback, setFeedback] = useState('');

  const handleCopy = async (e) => {
    e.preventDefault();
    e.stopPropagation();
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      window.location.href = `mailto:${PROFILE.email}`;
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (status === 'sending') return;

    // Honeypot spam check
    if (form._honey) {
      setStatus('success');
      setFeedback('Message sent successfully!');
      return;
    }

    setStatus('sending');
    setFeedback('');

    try {
      const response = await fetch(FORMSUBMIT_ENDPOINT, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({
          name: form.name.trim(),
          email: form.email.trim(),
          subject: form.subject.trim() || `Portfolio Inquiry from ${form.name.trim()}`,
          message: form.message.trim(),
          _subject: `[Portfolio] ${form.subject.trim() || `New message from ${form.name.trim()}`}`,
          _replyto: form.email.trim(),
          _template: 'table',
          _captcha: 'false',
        }),
      });

      const data = await response.json().catch(() => ({}));

      if (response.ok && (data.success === 'true' || data.success === true || !data.error)) {
        setStatus('success');
        setFeedback(
          data.message && /activat/i.test(data.message)
            ? 'Almost ready! Please check your email inbox once to confirm FormSubmit activation, then all messages will arrive directly.'
            : `Message sent directly to ${PROFILE.email}! Thank you for reaching out.`
        );
        setForm({ name: '', email: '', subject: '', message: '', _honey: '' });
        setTimeout(() => {
          setStatus('idle');
          setFeedback('');
        }, 7000);
      } else {
        throw new Error(data.message || 'Unable to send message right now.');
      }
    } catch (err) {
      setStatus('error');
      setFeedback(
        err?.message && err.message !== 'Failed to fetch'
          ? err.message
          : `Could not send right now. Please try again or email ${PROFILE.email} directly.`
      );
    }
  };

  const contactItems = [
    {
      label: 'Email',
      value: PROFILE.email,
      href: `mailto:${PROFILE.email}`,
      icon: Mail,
      badgeClass: 'bg-cyan-500/20 border-cyan-400/35 text-cyan-300',
      copyable: true,
    },
    {
      label: 'Phone',
      value: PROFILE.phone,
      href: PROFILE.phoneHref,
      icon: Phone,
      badgeClass: 'bg-violet-500/20 border-violet-400/35 text-violet-300',
    },
    {
      label: 'Location',
      value: PROFILE.location,
      href: '#contact',
      icon: MapPin,
      badgeClass: 'bg-pink-500/20 border-pink-400/35 text-pink-300',
    },
    {
      label: 'LinkedIn',
      value: 'linkedin.com/in/altamasansari',
      href: PROFILE.linkedin,
      icon: LinkedinIcon,
      badgeClass: 'bg-blue-500/20 border-blue-400/35 text-blue-300',
      external: true,
    },
    {
      label: 'GitHub',
      value: 'github.com/Altamas1012',
      href: PROFILE.github,
      icon: GithubIcon,
      badgeClass: 'bg-purple-500/20 border-purple-400/35 text-purple-300',
      external: true,
    },
  ];

  return (
    <section
      id="contact"
      className="relative py-24 px-4 sm:px-6 scroll-mt-20 bg-gradient-to-b from-[#141427] to-[#0a0a0f] overflow-hidden"
    >
      {/* Exact reference floating particle overlay */}
      <SectionParticles count={18} />

      {/* Ambient background glow orbs */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-16 left-0 h-72 w-72 rounded-full bg-violet-600/20 blur-[120px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-10 right-0 h-72 w-72 rounded-full bg-cyan-500/18 blur-[120px]"
      />

      <div className="relative z-10 mx-auto max-w-6xl">
        {/* Centered Reference Heading */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.7 }}
          className="text-center mb-16"
        >
          <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl xl:text-6xl font-black neon-text mb-6">
            Get In Touch
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-pink-500 to-cyan-400 mx-auto rounded-full mb-6" />
          <p className="text-base sm:text-lg lg:text-xl text-gray-300 max-w-3xl mx-auto">
            Let&apos;s discuss your next project or collaboration opportunity
          </p>
        </motion.div>

        {/* Two-column layout matching reference #contact */}
        <div className="grid lg:grid-cols-2 gap-8 lg:gap-12 items-start">
          {/* Left: Contact Information Cards */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.7 }}
            className="space-y-5"
          >
            <div className="flex items-center gap-3 mb-6">
              <MessageCircle className="w-8 h-8 text-cyan-400" />
              <h3 className="font-display text-2xl font-bold text-white">
                Contact Information
              </h3>
            </div>

            {contactItems.map((item, idx) => {
              const Icon = item.icon;
              return (
                <motion.a
                  key={item.label}
                  href={item.href}
                  target={item.external ? '_blank' : undefined}
                  rel={item.external ? 'noreferrer' : undefined}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: idx * 0.08 }}
                  whileHover={{ scale: 1.02, x: 10 }}
                  className="flex items-center justify-between gap-4 p-5 rounded-2xl glass-card hover-glow-purple transition-all group"
                >
                  <div className="flex items-center gap-4 min-w-0">
                    <div
                      className={`p-3.5 rounded-full border ${item.badgeClass} group-hover:scale-110 transition-transform shrink-0`}
                    >
                      <Icon className="w-5 h-5" />
                    </div>
                    <div className="min-w-0">
                      <p className="text-xs font-mono uppercase tracking-wider text-gray-400">
                        {item.label}
                      </p>
                      <p className="text-sm sm:text-base font-semibold text-white group-hover:text-cyan-200 transition-colors truncate">
                        {item.value}
                      </p>
                    </div>
                  </div>

                  {item.copyable && (
                    <button
                      type="button"
                      onClick={handleCopy}
                      aria-label="Copy email address"
                      className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-white/15 bg-white/5 text-gray-200 hover:border-cyan-400/50 hover:text-cyan-300 transition-colors shrink-0"
                    >
                      {copied ? (
                        <Check className="w-4 h-4 text-cyan-300" />
                      ) : (
                        <Copy className="w-4 h-4" />
                      )}
                    </button>
                  )}
                </motion.a>
              );
            })}
          </motion.div>

          {/* Right: Send a Message Direct-to-Email Glass Form */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.7 }}
          >
            <div className="rounded-2xl glass-card-strong p-6 sm:p-8 shadow-[0_20px_60px_rgba(124,58,237,0.18)]">
              <div className="flex items-center gap-3 mb-6">
                <Send className="w-6 h-6 text-pink-400" />
                <h3 className="font-display text-2xl font-bold text-white">
                  Send a Message
                </h3>
              </div>

              <form onSubmit={handleSubmit} className="space-y-4">
                {/* Hidden spam honeypot */}
                <input
                  type="text"
                  name="_honey"
                  tabIndex={-1}
                  autoComplete="off"
                  value={form._honey}
                  onChange={(e) => setForm({ ...form, _honey: e.target.value })}
                  className="hidden"
                />

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-1.5">
                    <label
                      htmlFor="contact-name"
                      className="text-xs font-medium text-gray-300"
                    >
                      Your Name
                    </label>
                    <input
                      id="contact-name"
                      name="name"
                      type="text"
                      required
                      value={form.name}
                      onChange={(e) => setForm({ ...form, name: e.target.value })}
                      placeholder="John Doe"
                      className="w-full rounded-xl border border-violet-500/25 bg-[#0a0a14]/70 px-4 py-3 text-sm text-white placeholder:text-gray-500 focus:border-cyan-400 focus:outline-none transition-colors"
                    />
                  </div>
                  <div className="space-y-1.5">
                    <label
                      htmlFor="contact-email"
                      className="text-xs font-medium text-gray-300"
                    >
                      Your Email
                    </label>
                    <input
                      id="contact-email"
                      name="email"
                      type="email"
                      required
                      value={form.email}
                      onChange={(e) => setForm({ ...form, email: e.target.value })}
                      placeholder="you@example.com"
                      className="w-full rounded-xl border border-violet-500/25 bg-[#0a0a14]/70 px-4 py-3 text-sm text-white placeholder:text-gray-500 focus:border-cyan-400 focus:outline-none transition-colors"
                    />
                  </div>
                </div>

                <div className="space-y-1.5">
                  <label
                    htmlFor="contact-subject"
                    className="text-xs font-medium text-gray-300"
                  >
                    Subject
                  </label>
                  <input
                    id="contact-subject"
                    name="subject"
                    type="text"
                    required
                    value={form.subject}
                    onChange={(e) => setForm({ ...form, subject: e.target.value })}
                    placeholder="Project collaboration / Internship"
                    className="w-full rounded-xl border border-violet-500/25 bg-[#0a0a14]/70 px-4 py-3 text-sm text-white placeholder:text-gray-500 focus:border-cyan-400 focus:outline-none transition-colors"
                  />
                </div>

                <div className="space-y-1.5">
                  <label
                    htmlFor="contact-message"
                    className="text-xs font-medium text-gray-300"
                  >
                    Message
                  </label>
                  <textarea
                    id="contact-message"
                    name="message"
                    required
                    rows={5}
                    value={form.message}
                    onChange={(e) => setForm({ ...form, message: e.target.value })}
                    placeholder="Tell me about your project or idea..."
                    className="w-full rounded-xl border border-violet-500/25 bg-[#0a0a14]/70 px-4 py-3 text-sm text-white placeholder:text-gray-500 focus:border-cyan-400 focus:outline-none transition-colors resize-none"
                  />
                </div>

                <motion.button
                  type="submit"
                  disabled={status === 'sending'}
                  whileHover={status === 'sending' ? {} : { scale: 1.02 }}
                  whileTap={status === 'sending' ? {} : { scale: 0.98 }}
                  className="w-full inline-flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-violet-600 via-purple-600 to-cyan-500 px-6 py-3.5 text-sm font-bold text-white shadow-[0_0_24px_rgba(139,92,246,0.45)] hover:shadow-[0_0_34px_rgba(6,182,212,0.55)] disabled:opacity-70 disabled:cursor-not-allowed transition-all"
                >
                  {status === 'sending' ? (
                    <>
                      <Loader2 className="w-4 h-4 animate-spin" />
                      Sending Message...
                    </>
                  ) : status === 'success' ? (
                    <>
                      <Check className="w-4 h-4" />
                      Message Sent!
                    </>
                  ) : (
                    <>
                      <Send className="w-4 h-4" />
                      Send Message
                    </>
                  )}
                </motion.button>

                {/* Live status banner */}
                <AnimatePresence>
                  {feedback && (
                    <motion.div
                      initial={{ opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -6 }}
                      role="status"
                      className={`flex items-start gap-2.5 rounded-xl border px-4 py-3 text-xs leading-relaxed ${
                        status === 'error'
                          ? 'border-rose-400/35 bg-rose-500/15 text-rose-200'
                          : 'border-cyan-400/35 bg-cyan-500/15 text-cyan-200'
                      }`}
                    >
                      {status === 'error' ? (
                        <AlertCircle className="w-4 h-4 shrink-0 mt-0.5 text-rose-300" />
                      ) : (
                        <Check className="w-4 h-4 shrink-0 mt-0.5 text-cyan-300" />
                      )}
                      <span>{feedback}</span>
                    </motion.div>
                  )}
                </AnimatePresence>

                <p className="text-center text-xs text-gray-500 pt-1">
                  Messages are delivered directly to {PROFILE.email}.
                </p>
              </form>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Copy toast */}
      <AnimatePresence>
        {copied && (
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.95 }}
            className="fixed bottom-6 left-1/2 -translate-x-1/2 z-50 inline-flex items-center gap-2 rounded-full border border-cyan-400/40 bg-[#141427]/95 px-5 py-2.5 text-xs font-mono text-cyan-300 shadow-[0_0_30px_rgba(6,182,212,0.35)] backdrop-blur-xl"
          >
            <Check className="w-3.5 h-3.5" />
            Copied {PROFILE.email}
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
