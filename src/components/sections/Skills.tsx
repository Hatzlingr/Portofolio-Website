'use client';

import React, { useMemo, useState } from 'react';
import { LayoutGroup, motion, useReducedMotion } from 'motion/react';
import {
  Award,
  Cpu,
  ExternalLink,
  Gamepad2,
  Layers,
  ShieldCheck,
  Terminal,
} from 'lucide-react';
import { portfolioData } from '@/data/portfolio';
import { CipherText } from '@/components/CipherText';

const EASE = [0.16, 1, 0.3, 1] as const;

export function Skills() {
  const { skillGroups, certifications } = portfolioData;
  const prefersReducedMotion = useReducedMotion();
  const isReduced = Boolean(prefersReducedMotion);

  const [selectedCategory, setSelectedCategory] = useState<string>('All');

  const filterCategories = useMemo(
    () => ['All', ...skillGroups.map((group) => group.category)],
    [skillGroups],
  );

  const totalSkills = useMemo(
    () => skillGroups.reduce((sum, group) => sum + group.skills.length, 0),
    [skillGroups],
  );

  const activeSkills = useMemo(() => {
    if (selectedCategory === 'All') {
      return skillGroups.flatMap((group) => group.skills);
    }
    return (
      skillGroups.find((group) => group.category === selectedCategory)?.skills ??
      []
    );
  }, [selectedCategory, skillGroups]);

  const getCategoryIcon = (category: string) => {
    const iconProps = {
      className: 'w-4 h-4 text-[var(--text-muted)] shrink-0',
      strokeWidth: 1.5,
      'aria-hidden': true as const,
    };

    if (category === 'All') return <Layers {...iconProps} />;
    if (category.includes('Web')) return <Layers {...iconProps} />;
    if (category.includes('AI') || category.includes('Machine')) return <Cpu {...iconProps} />;
    if (category.includes('Game')) return <Gamepad2 {...iconProps} />;
    if (category.includes('Tools')) return <Terminal {...iconProps} />;
    return <ShieldCheck {...iconProps} />;
  };

  return (
    <section id="skills" aria-labelledby="skills-heading" className="pt-24 md:pt-16 pb-20">
      <div className="flex flex-col gap-12">
        <div className="flex flex-col gap-8">
          {/* Section Header */}
          <motion.div
            initial={isReduced ? false : { opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              duration: isReduced ? 0 : 0.45,
              ease: EASE,
            }}
            className="flex flex-col gap-2"
          >
            <span className="text-xs font-mono text-[var(--accent)]">
              <CipherText text="// 03 · Skills & Stack" />
            </span>
            <h1
              id="skills-heading"
              className="text-3xl sm:text-4xl font-semibold tracking-tight text-[var(--text-primary)] text-pretty"
            >
              Skills &amp; Technologies
            </h1>
            <p className="text-sm text-[var(--text-muted)] max-w-xl">
              Languages, frameworks, and tools I work with and keep learning.
            </p>
          </motion.div>

          {/* Data-Derived Skills Snapshot (Static Dual-Rhythm Anchor) */}
          <dl className="grid grid-cols-1 sm:grid-cols-3 gap-6 py-2">
            <div className="border-l border-[var(--border)] pl-4 flex flex-col gap-1">
              <dt className="text-xs font-mono text-[var(--text-muted)]">
                Domains
              </dt>
              <dd className="text-2xl font-medium text-[var(--text-primary)] tabular-nums">
                {skillGroups.length}
              </dd>
              <dd className="text-xs text-[var(--text-muted)]">
                Web, AI, Security, Game Dev &amp; Tools
              </dd>
            </div>

            <div className="border-l border-[var(--border)] pl-4 flex flex-col gap-1">
              <dt className="text-xs font-mono text-[var(--text-muted)]">
                Listed Technologies
              </dt>
              <dd className="text-2xl font-medium text-[var(--text-primary)] tabular-nums">
                {totalSkills}
              </dd>
              <dd className="text-xs text-[var(--text-muted)]">
                Languages, frameworks &amp; workflows
              </dd>
            </div>

            <div className="border-l border-[var(--accent)]/60 pl-4 flex flex-col gap-1">
              <dt className="text-xs font-mono text-[var(--accent)]">
                Core Environment
              </dt>
              <dd className="text-base font-medium text-[var(--text-primary)] pt-1">
                Next.js · TypeScript · Laravel
              </dd>
              <dd className="text-xs text-[var(--text-muted)]">
                Alongside Python, Godot &amp; Linux CLI
              </dd>
            </div>
          </dl>

          {/* Domain Filter Bar with Sliding layoutId Highlight */}
          <LayoutGroup id="skills-domain-filter">
            <div
              role="group"
              aria-label="Filter skills by domain"
              className="flex flex-wrap items-center gap-2"
            >
              {filterCategories.map((category) => {
                const isActive = selectedCategory === category;
                return (
                  <button
                    key={category}
                    type="button"
                    onClick={() => setSelectedCategory(category)}
                    aria-pressed={isActive}
                    className={`relative px-3 py-2 min-h-11 rounded-lg text-xs font-mono border border-[var(--border)] bg-[var(--surface)]/60 transition-colors duration-150 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus-ring ${isActive
                        ? 'text-[var(--accent)]'
                        : 'text-[var(--text-muted)] hover:text-[var(--text-primary)] hover:border-[var(--accent)]/50'
                      }`}
                  >
                    {isActive && (
                      <motion.span
                        layoutId="skills-active-tab"
                        transition={{
                          duration: isReduced ? 0 : 0.28,
                          ease: EASE,
                        }}
                        className="absolute inset-0 rounded-lg border border-[var(--accent)] bg-[var(--surface-raised)]"
                        aria-hidden="true"
                      />
                    )}
                    <span className="relative z-[1]">{category}</span>
                  </button>
                );
              })}
            </div>
          </LayoutGroup>

          {/* Unboxed Skill Flow with Staggered Wave */}
          <div className="flex flex-col gap-5">
            <motion.div
              key={`header-${selectedCategory}`}
              initial={isReduced ? false : { opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: isReduced ? 0 : 0.24, ease: EASE }}
              className="flex items-center justify-between gap-2 pb-3 border-b border-[var(--border-subtle)]"
            >
              <div className="flex items-center gap-2">
                {getCategoryIcon(selectedCategory)}
                <h2 className="text-sm font-medium text-[var(--text-primary)]">
                  {selectedCategory === 'All' ? 'All Domains' : selectedCategory}
                </h2>
              </div>
              <span className="text-xs font-mono text-[var(--text-muted)] tabular-nums">
                {activeSkills.length} skills
              </span>
            </motion.div>

            <div key={selectedCategory} className="flex flex-wrap gap-3">
              {activeSkills.map((skill, idx) => (
                <motion.span
                  key={`${selectedCategory}-${skill}`}
                  initial={isReduced ? false : { opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{
                    duration: isReduced ? 0 : 0.24,
                    delay: isReduced ? 0 : Math.min(idx * 0.018, 0.32),
                    ease: EASE,
                  }}
                  className="px-3 py-2 rounded-lg text-xs font-mono border border-[var(--border)] bg-[var(--surface)]/60 text-[var(--text-primary)] hover:border-[var(--accent)]/60 transition-colors duration-150"
                >
                  {skill}
                </motion.span>
              ))}
            </div>
          </div>
        </div>

        {/* Certifications Section (automatically shown once entries are added) */}
        {certifications.length > 0 && (
          <section
            id="certifications"
            aria-labelledby="certifications-heading"
            className="pt-10 border-t border-[var(--border)] flex flex-col gap-6 scroll-mt-16"
          >
            <div className="flex flex-col gap-2">
              <span className="text-xs font-mono text-[var(--accent)]">
                {"// Credentials & Coursework"}
              </span>
              <h2
                id="certifications-heading"
                className="text-2xl sm:text-3xl font-semibold tracking-tight text-[var(--text-primary)] text-pretty"
              >
                Certifications
              </h2>
              <p className="text-sm text-[var(--text-muted)] max-w-xl">
                Courses and certificates I&apos;ve completed.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {certifications.map((cert, idx) => (
                <motion.article
                  key={cert.id}
                  id={cert.id}
                  initial={isReduced ? false : { opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 'some' }}
                  transition={{
                    duration: isReduced ? 0 : 0.45,
                    delay: isReduced ? 0 : idx * 0.08,
                    ease: EASE,
                  }}
                  className="scroll-mt-20 flex flex-col justify-between gap-5 p-6 rounded-2xl border border-[var(--border)]/70 bg-[var(--surface)]/55 backdrop-blur-md shadow-[0_8px_24px_rgba(0,0,0,0.3),inset_0_1px_0_0_rgba(255,255,255,0.04)] hover:border-[var(--accent)]/40 transition-colors duration-200"
                >
                  <div className="flex flex-col gap-3">
                    <div className="flex items-center justify-between gap-3">
                      <span className="inline-flex items-center gap-2 text-xs font-mono text-[var(--accent)]">
                        <Award className="w-4 h-4 shrink-0" strokeWidth={1.5} aria-hidden="true" />
                        <span>Certification</span>
                      </span>
                      <span className="text-xs font-mono text-[var(--text-muted)]">
                        {cert.period}
                      </span>
                    </div>

                    <div>
                      <h3 className="text-base sm:text-lg font-medium text-[var(--text-primary)]">
                        {cert.title}
                      </h3>
                      <p className="text-xs font-mono text-[var(--text-muted)] mt-1">
                        {cert.issuer}
                      </p>
                    </div>

                    <p className="text-sm text-[var(--text-muted)] leading-relaxed">
                      {cert.description}
                    </p>
                  </div>

                  {(cert.skills?.length || cert.credentialUrl) && (
                    <div className="flex flex-col gap-3 pt-4 border-t border-[var(--border-subtle)]">
                      {cert.skills && cert.skills.length > 0 && (
                        <div className="flex flex-wrap gap-2" aria-label="Covered skills">
                          {cert.skills.map((skill) => (
                            <span
                              key={skill}
                              className="px-2 py-1 rounded-md text-xs font-mono border border-[var(--border)] bg-[var(--background)]/70 text-[var(--text-muted)]"
                            >
                              {skill}
                            </span>
                          ))}
                        </div>
                      )}

                      {cert.credentialUrl && (
                        <a
                          href={cert.credentialUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-2 self-start min-h-11 text-xs font-mono text-[var(--accent)] hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus-ring rounded-sm"
                        >
                          <span>Verify credential</span>
                          <ExternalLink className="w-4 h-4 shrink-0" strokeWidth={1.5} aria-hidden="true" />
                        </a>
                      )}
                    </div>
                  )}
                </motion.article>
              ))}
            </div>
          </section>
        )}
      </div>
    </section>
  );
}
