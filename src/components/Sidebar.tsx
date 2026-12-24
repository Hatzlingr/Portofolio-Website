'use client';

import React from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { motion, useReducedMotion } from 'motion/react';
import { ArrowUpRight, Search } from 'lucide-react';
import { portfolioData } from '@/data/portfolio';
import { triggerCommandPalette } from '@/components/CommandPalette';

export function Sidebar() {
  const pathname = usePathname();
  const prefersReducedMotion = useReducedMotion();
  const isReduced = Boolean(prefersReducedMotion);

  return (
    <motion.aside
      initial={isReduced ? false : { opacity: 0, x: -8 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{
        duration: isReduced ? 0 : 0.45,
        ease: [0.16, 1, 0.3, 1] as const,
      }}
      aria-label="Sidebar Navigation"
      className="hidden md:flex flex-col justify-between fixed top-0 left-0 bottom-0 z-40 w-[var(--sidebar-width)] h-screen bg-[var(--background)] border-r border-[var(--border)] px-6 py-8 select-none transition-colors duration-[var(--theme-transition-duration)]"
    >
      {/* Brand Header */}
      <Link
        href="/"
        className="group inline-flex items-center gap-2 self-start rounded-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus-ring"
      >
        <span
          className="w-2 h-2 rounded-full transition-[transform] duration-200 group-hover:scale-110"
          style={{ backgroundColor: 'var(--accent)' }}
          aria-hidden="true"
        />
        <span className="font-semibold text-sm text-[var(--text-primary)] group-hover:text-[var(--accent)] transition-colors duration-200">
          {portfolioData.owner.brand}
        </span>
      </Link>

      {/* Navigation Links */}
      <nav aria-label="Main Navigation" className="my-auto py-6">
        <ul className="flex flex-col gap-2 text-sm font-medium">
          {portfolioData.navigation.map((item) => {
            const isActive =
              item.href === '/'
                ? pathname === '/'
                : pathname === item.href || pathname.startsWith(`${item.href}/`);
            return (
              <li key={item.id}>
                <Link
                  href={item.href}
                  aria-current={isActive ? 'page' : undefined}
                  className={`group flex items-center gap-2 min-h-9 py-1 transition-[color,transform] duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus-ring rounded-sm ${isActive
                    ? 'text-[var(--accent)] font-medium'
                    : 'text-[var(--text-muted)] hover:text-[var(--accent)] hover:translate-x-1'
                    }`}
                >
                  <span
                    className={`h-1.5 w-1.5 rounded-full transition-[opacity,transform] duration-200 ${isActive ? 'bg-[var(--accent)] opacity-100 scale-100' : 'bg-transparent opacity-0 scale-75'
                      }`}
                    aria-hidden="true"
                  />
                  <span>{item.label}</span>
                </Link>
              </li>
            );
          })}
        </ul>
      </nav>

      {/* Bottom Controls: Command Palette & Let's Connect CTA */}
      <div className="flex flex-col gap-3">
        <button
          type="button"
          onClick={triggerCommandPalette}
          aria-label="Open command palette (Ctrl+K)"
          className="inline-flex flex-col items-start gap-1 w-full min-h-10 px-3 py-2 rounded-lg border border-[var(--border)] bg-[var(--background)]/60 text-xs font-mono text-[var(--text-muted)] hover:border-[var(--accent)] hover:text-[var(--text-primary)] active:scale-[0.98] transition-[border-color,background-color,color,transform] duration-200 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus-ring"
        >
          <span className="inline-flex items-center gap-2">
            <Search className="w-4 h-4 shrink-0" strokeWidth={1.5} aria-hidden="true" />
            <span>Search</span>

          </span>
          <kbd className="text-xs font-mono text-[var(--text-muted)]">Ctrl K</kbd>
        </button>

        <Link
          href="/contact"
          className="inline-flex items-center justify-between w-full min-h-10 px-3 py-2 rounded-lg border border-[var(--border)] text-xs font-mono text-[var(--accent)] hover:border-[var(--accent)] hover:bg-[var(--surface)] active:scale-[0.98] transition-[border-color,background-color,color,transform] duration-200 group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus-ring"
        >
          <span>Let&apos;s Connect</span>
          <ArrowUpRight className="w-4 h-4 shrink-0 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" strokeWidth={1.5} aria-hidden="true" />
        </Link>
      </div>
    </motion.aside>
  );
}
