'use client';

import React, { useState, useSyncExternalStore } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { Mail, Copy, Check, Send, Clock, MapPin } from 'lucide-react';
import { GithubIcon, LinkedinIcon } from '@/components/Icons';
import { portfolioData } from '@/data/portfolio';
import { CipherText } from '@/components/CipherText';

let cachedTimeLabel = '';

const PALEMBANG_TIME_FORMATTER = new Intl.DateTimeFormat('en-GB', {
  timeZone: 'Asia/Jakarta',
  hour: '2-digit',
  minute: '2-digit',
  hour12: false,
});

function formatPalembangTime(): string {
  try {
    return PALEMBANG_TIME_FORMATTER.format(new Date());
  } catch {
    return '--:--';
  }
}

function subscribeToMinuteClock(callback: () => void) {
  cachedTimeLabel = formatPalembangTime();
  const id = window.setInterval(() => {
    const next = formatPalembangTime();
    if (next !== cachedTimeLabel) {
      cachedTimeLabel = next;
      callback();
    }
  }, 15_000);
  return () => {
    window.clearInterval(id);
    cachedTimeLabel = '';
  };
}

function getClientTimeSnapshot(): string {
  if (!cachedTimeLabel) {
    cachedTimeLabel = formatPalembangTime();
  }
  return cachedTimeLabel;
}

function getServerTimeSnapshot(): string {
  return '--:--';
}

export function Contact() {
  const { owner } = portfolioData;
  const [copied, setCopied] = useState(false);
  const prefersReducedMotion = useReducedMotion();
  const isReduced = Boolean(prefersReducedMotion);

  const localTime = useSyncExternalStore(
    subscribeToMinuteClock,
    getClientTimeSnapshot,
    getServerTimeSnapshot,
  );

  const copyEmail = () => {
    navigator.clipboard.writeText(owner.email);
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  return (
    <section id="contact" aria-labelledby="contact-heading" className="pt-24 md:pt-16 pb-20">
      <div className="flex flex-col gap-10">
        {/* Section Header */}
        <motion.div
          initial={isReduced ? false : { opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{
            duration: isReduced ? 0 : 0.45,
            ease: [0.16, 1, 0.3, 1] as const,
          }}
          className="flex flex-col gap-2"
        >
          <span className="text-xs font-mono text-[var(--accent)]">
            <CipherText text="// 05 · Contact" />
          </span>
          <h1 id="contact-heading" className="text-3xl sm:text-4xl font-semibold tracking-tight text-[var(--text-primary)] text-pretty">
            Let&apos;s Connect
          </h1>
          <p className="text-sm text-[var(--text-muted)] max-w-xl">
            Open to collaborations, projects, and new opportunities.
          </p>
        </motion.div>

        {/* Live Local Time & Availability Bar */}
        <motion.div
          initial={isReduced ? false : { opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{
            duration: isReduced ? 0 : 0.45,
            delay: isReduced ? 0 : 0.05,
            ease: [0.16, 1, 0.3, 1] as const,
          }}
          className="grid grid-cols-1 sm:grid-cols-3 gap-4 p-5 rounded-2xl border border-[var(--border)]/70 bg-[var(--surface)]/55 backdrop-blur-md"
        >
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-lg border border-[var(--border)] bg-[var(--background)]/80 inline-flex items-center justify-center text-[var(--accent)] shrink-0">
              <Clock className="w-4 h-4" strokeWidth={1.5} aria-hidden="true" />
            </div>
            <div className="flex flex-col">
              <span className="text-xs font-mono text-[var(--text-muted)]">Local Time (WIB)</span>
              <span className="text-base font-mono font-medium text-[var(--text-primary)] tabular-nums">
                {localTime} UTC+7
              </span>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-lg border border-[var(--border)] bg-[var(--background)]/80 inline-flex items-center justify-center text-[var(--text-muted)] shrink-0">
              <MapPin className="w-4 h-4" strokeWidth={1.5} aria-hidden="true" />
            </div>
            <div className="flex flex-col min-w-0">
              <span className="text-xs font-mono text-[var(--text-muted)]">Base</span>
              <span className="text-sm font-medium text-[var(--text-primary)] truncate">
                Palembang, Indonesia
              </span>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-lg border border-[var(--border)] bg-[var(--background)]/80 inline-flex items-center justify-center shrink-0">
              <span
                className="w-2 h-2 rounded-full"
                style={{ backgroundColor: 'var(--accent)' }}
                aria-hidden="true"
              />
            </div>
            <div className="flex flex-col min-w-0">
              <span className="text-xs font-mono text-[var(--text-muted)]">Availability</span>
              <span className="text-sm font-medium text-[var(--accent)] truncate">
                Open for collaboration
              </span>
            </div>
          </div>
        </motion.div>

        {/* Contact Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Main Inquiry Card */}
          <motion.div
            initial={isReduced ? false : { opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              duration: isReduced ? 0 : 0.48,
              delay: isReduced ? 0 : 0.1,
              ease: [0.16, 1, 0.3, 1] as const,
            }}
            className="lg:col-span-7 flex flex-col gap-6 p-6 sm:p-8 rounded-2xl border border-[var(--border)] bg-[var(--surface)]"
          >
            <div>
              <h2 className="text-lg font-medium text-[var(--text-primary)]">
                Start a Conversation
              </h2>
              <p className="text-sm text-[var(--text-muted)] mt-2 leading-relaxed">
                Reach out by email or on GitHub and LinkedIn. I usually reply within 24 hours.
              </p>
            </div>

            {/* Direct Email Action Box */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 p-4 rounded-xl border border-[var(--border)] bg-[var(--background)]">
              <div className="flex items-center gap-3 min-w-0">
                <div className="w-10 h-10 rounded-lg border border-[var(--border)] bg-[var(--surface)] inline-flex items-center justify-center text-[var(--text-muted)] shrink-0">
                  <Mail className="w-4 h-4" strokeWidth={1.5} aria-hidden="true" />
                </div>
                <div className="flex flex-col min-w-0">
                  <span className="text-xs font-mono text-[var(--text-muted)]">
                    Direct Email
                  </span>
                  <span className="text-xs sm:text-sm font-mono text-[var(--text-primary)] select-all truncate font-medium">
                    {owner.email}
                  </span>
                </div>
              </div>

              <div className="flex items-center gap-2 shrink-0 pt-3 sm:pt-0 border-t sm:border-t-0 border-[var(--border)]/40 w-full sm:w-auto">
                <button
                  type="button"
                  onClick={copyEmail}
                  className="flex-1 sm:flex-none h-11 inline-flex items-center justify-center gap-2 px-3 rounded-lg text-xs font-mono border border-[var(--border)] bg-[var(--surface)] text-[var(--text-muted)] hover:text-[var(--text-primary)] hover:border-[var(--accent)] active:scale-[0.98] transition-[color,border-color,background-color,transform] duration-150 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus-ring"
                >
                  {copied ? (
                    <>
                      <Check className="w-4 h-4 text-[var(--accent)] shrink-0" strokeWidth={1.5} aria-hidden="true" />
                      <span className="text-[var(--accent)] font-medium">Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-4 h-4 shrink-0" strokeWidth={1.5} aria-hidden="true" />
                      <span>Copy</span>
                    </>
                  )}
                </button>

                <a
                  href={`mailto:${owner.email}`}
                  className="flex-1 sm:flex-none h-11 inline-flex items-center justify-center gap-2 px-4 rounded-lg text-xs font-mono font-medium border border-transparent bg-[var(--accent)] text-[var(--background)] hover:bg-[var(--accent-bright)] active:scale-[0.98] transition-[background-color,transform] duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus-ring"
                >
                  <Send className="w-4 h-4 shrink-0" strokeWidth={1.5} aria-hidden="true" />
                  <span>Send</span>
                </a>
              </div>
            </div>
          </motion.div>

          {/* Social Profiles Directory */}
          <motion.div
            initial={isReduced ? false : { opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              duration: isReduced ? 0 : 0.48,
              delay: isReduced ? 0 : 0.16,
              ease: [0.16, 1, 0.3, 1] as const,
            }}
            className="lg:col-span-5 flex flex-col gap-3"
          >
            <span className="text-xs font-mono text-[var(--text-muted)]">
              Social Profiles &amp; Repositories
            </span>

            <a
              href={owner.github}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub Profile (opens in new tab)"
              className="flex items-center justify-between p-4 rounded-xl border border-[var(--border)] bg-[var(--surface)] hover:border-[var(--accent)] transition-colors duration-150 group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus-ring"
            >
              <div className="flex items-center gap-3">
                <GithubIcon className="w-4 h-4 text-[var(--text-muted)] group-hover:text-[var(--accent)] transition-colors" />
                <span className="text-sm font-medium text-[var(--text-primary)]">GitHub</span>
              </div>
              <span className="text-xs font-mono text-[var(--text-muted)] group-hover:text-[var(--accent)] transition-colors">
                github.com/Hatzlingr
              </span>
            </a>

            {owner.linkedin && (
              <a
                href={owner.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn Profile (opens in new tab)"
                className="flex items-center justify-between p-4 rounded-xl border border-[var(--border)] bg-[var(--surface)] hover:border-[var(--accent)] transition-colors duration-150 group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus-ring"
              >
                <div className="flex items-center gap-3">
                  <LinkedinIcon className="w-4 h-4 text-[var(--text-muted)] group-hover:text-[var(--accent)] transition-colors" />
                  <span className="text-sm font-medium text-[var(--text-primary)]">LinkedIn</span>
                </div>
                <span className="text-xs font-mono text-[var(--text-muted)] group-hover:text-[var(--accent)] transition-colors">
                  LinkedIn Profile
                </span>
              </a>
            )}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
