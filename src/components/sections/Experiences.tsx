'use client';

import React, { useState } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import {
  Briefcase,
  Calendar,
  GraduationCap,
  Trophy,
} from 'lucide-react';
import { portfolioData } from '@/data/portfolio';
import { CipherText } from '@/components/CipherText';

const EASE = [0.16, 1, 0.3, 1] as const;

export function Experiences() {
  const { experiences, education, achievements } = portfolioData;
  const prefersReducedMotion = useReducedMotion();
  const isReduced = Boolean(prefersReducedMotion);

  const [activeSide, setActiveSide] = useState<'experiences' | 'education'>(
    'experiences',
  );

  const isEducation = activeSide === 'education';

  const renderExperiencesTimeline = () => (
    <div className="relative pl-6 sm:pl-8 border-l border-[var(--border)] flex flex-col gap-6">
      {experiences.map((exp) => (
        <div key={`${exp.organization}-${exp.role}`} className="relative group">
          {/* Timeline Indicator Dot */}
          <div
            className="absolute -left-[31px] sm:-left-[39px] top-6 w-3 h-3 rounded-full border-2 border-[var(--accent)] bg-[var(--background)] group-hover:bg-[var(--accent)] transition-colors duration-200"
            aria-hidden="true"
          />

          <div className="flex flex-col gap-2 p-6 rounded-2xl border border-[var(--border)] bg-[var(--surface)] transition-colors duration-200 group-hover:border-[var(--accent)]/50">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h2 className="text-base sm:text-lg font-medium text-[var(--text-primary)]">
                {exp.role}
              </h2>
              <div className="inline-flex items-center gap-2 text-xs font-mono text-[var(--accent)]">
                <Calendar
                  className="w-4 h-4 text-[var(--text-muted)] shrink-0"
                  strokeWidth={1.5}
                  aria-hidden="true"
                />
                <span>{exp.period}</span>
              </div>
            </div>

            <div className="inline-flex items-center gap-2 text-xs font-mono text-[var(--text-muted)]">
              <Briefcase className="w-4 h-4 shrink-0" strokeWidth={1.5} aria-hidden="true" />
              <span>{exp.organization}</span>
            </div>

            <p className="text-sm text-[var(--text-muted)] leading-relaxed mt-2">
              {exp.description}
            </p>

            {exp.technologies && exp.technologies.length > 0 && (
              <div
                className="flex flex-wrap gap-2 pt-4 mt-2 border-t border-[var(--border-subtle)]"
                aria-label="Technologies used"
              >
                {exp.technologies.map((tech) => (
                  <span
                    key={tech}
                    className="px-2 py-1 rounded-md text-xs font-mono border border-[var(--border)] bg-[var(--background)]/70 text-[var(--text-muted)]"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            )}
          </div>
        </div>
      ))}
    </div>
  );

  const renderEducationTimeline = () => (
    <div className="relative pl-6 sm:pl-8 border-l border-[var(--border)] flex flex-col gap-6">
      {education.map((edu) => (
        <div key={edu.id} className="relative group">
          {/* Timeline Indicator Dot */}
          <div
            className="absolute -left-[31px] sm:-left-[39px] top-6 w-3 h-3 rounded-full border-2 border-[var(--accent)] bg-[var(--background)] group-hover:bg-[var(--accent)] transition-colors duration-200"
            aria-hidden="true"
          />

          <div className="flex flex-col gap-2 p-6 rounded-2xl border border-[var(--border)] bg-[var(--surface)] transition-colors duration-200 group-hover:border-[var(--accent)]/50">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h2 className="text-base sm:text-lg font-medium text-[var(--text-primary)]">
                {edu.institution}
              </h2>
              <div className="inline-flex items-center gap-2 text-xs font-mono text-[var(--accent)]">
                <Calendar
                  className="w-4 h-4 text-[var(--text-muted)] shrink-0"
                  strokeWidth={1.5}
                  aria-hidden="true"
                />
                <span>{edu.period}</span>
              </div>
            </div>

            <div className="inline-flex items-center gap-2 text-xs font-mono text-[var(--text-muted)]">
              <GraduationCap
                className="w-4 h-4 shrink-0"
                strokeWidth={1.5}
                aria-hidden="true"
              />
              <span>{edu.program}</span>
            </div>

            {edu.description && (
              <p className="text-sm text-[var(--text-muted)] leading-relaxed mt-2">
                {edu.description}
              </p>
            )}
          </div>
        </div>
      ))}
    </div>
  );

  return (
    <section
      id="experiences"
      aria-labelledby="experiences-heading"
      className="pt-24 md:pt-16 pb-20"
    >
      <div className="flex flex-col gap-12">
        {/* Section Header & Flip Switch */}
        <div className="flex flex-col gap-6">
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
              <CipherText text="// 04 · Timeline & Background" />
            </span>
            <h1
              id="experiences-heading"
              className="text-3xl sm:text-4xl font-semibold tracking-tight text-[var(--text-primary)] text-pretty"
            >
              Experiences &amp; Education
            </h1>
            <p className="text-sm text-[var(--text-muted)] max-w-xl">
              Experience, education, and achievements along the way.
            </p>
          </motion.div>

          {/* Flip Card Mode Toggle */}
          <div
            role="group"
            aria-label="Switch timeline view"
            className="inline-flex self-start items-center gap-1 p-1 rounded-lg border border-[var(--border)] bg-[var(--surface)]/70"
          >
            <button
              type="button"
              onClick={() => setActiveSide('experiences')}
              aria-pressed={!isEducation}
              className={`inline-flex items-center gap-2 px-3 py-2 min-h-10 rounded-md text-xs font-mono transition-colors duration-150 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus-ring ${
                !isEducation
                  ? 'bg-[var(--surface-raised)] text-[var(--accent)] border border-[var(--border)]'
                  : 'text-[var(--text-muted)] hover:text-[var(--text-primary)] border border-transparent'
              }`}
            >
              <Briefcase className="w-4 h-4 shrink-0" strokeWidth={1.5} aria-hidden="true" />
              <span>Experiences</span>
            </button>

            <button
              type="button"
              onClick={() => setActiveSide('education')}
              aria-pressed={isEducation}
              className={`inline-flex items-center gap-2 px-3 py-2 min-h-10 rounded-md text-xs font-mono transition-colors duration-150 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus-ring ${
                isEducation
                  ? 'bg-[var(--surface-raised)] text-[var(--accent)] border border-[var(--border)]'
                  : 'text-[var(--text-muted)] hover:text-[var(--text-primary)] border border-transparent'
              }`}
            >
              <GraduationCap className="w-4 h-4 shrink-0" strokeWidth={1.5} aria-hidden="true" />
              <span>Education</span>
            </button>
          </div>
        </div>

        {/* 3D Flip Container: Experiences <-> Education */}
        {isReduced ? (
          <div>
            {isEducation ? renderEducationTimeline() : renderExperiencesTimeline()}
          </div>
        ) : (
          <div style={{ perspective: 1200 }}>
            <motion.div
              animate={{ rotateY: isEducation ? 180 : 0 }}
              transition={{ duration: 0.6, ease: EASE }}
              style={{ transformStyle: 'preserve-3d' }}
              className="grid grid-cols-1 grid-rows-1"
            >
              {/* Front Face: Experiences */}
              <div
                aria-hidden={isEducation}
                className={`col-start-1 row-start-1 [backface-visibility:hidden] ${
                  isEducation ? 'pointer-events-none' : ''
                }`}
              >
                {renderExperiencesTimeline()}
              </div>

              {/* Back Face: Education */}
              <div
                aria-hidden={!isEducation}
                style={{ transform: 'rotateY(180deg)' }}
                className={`col-start-1 row-start-1 [backface-visibility:hidden] ${
                  !isEducation ? 'pointer-events-none' : ''
                }`}
              >
                {renderEducationTimeline()}
              </div>
            </motion.div>
          </div>
        )}

        {/* Achievements Section */}
        <section
          id="achievements"
          aria-labelledby="achievements-heading"
          className="pt-10 border-t border-[var(--border)] flex flex-col gap-6 scroll-mt-16"
        >
          <div className="flex flex-col gap-2">
            <span className="text-xs font-mono text-[var(--accent)]">
              {"// Awards & Results"}
            </span>
            <h2
              id="achievements-heading"
              className="text-2xl sm:text-3xl font-semibold tracking-tight text-[var(--text-primary)] text-pretty"
            >
              Achievements
            </h2>
            <p className="text-sm text-[var(--text-muted)] max-w-xl">
              Awards, competitions, and other highlights.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {achievements.map((item, idx) => (
              <motion.article
                key={item.id}
                id={item.id}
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
                      <Trophy className="w-4 h-4 shrink-0" strokeWidth={1.5} aria-hidden="true" />
                      <span>Achievement</span>
                    </span>
                    <span className="text-xs font-mono text-[var(--text-muted)]">
                      {item.period}
                    </span>
                  </div>

                  <div>
                    <h3 className="text-base sm:text-lg font-medium text-[var(--text-primary)]">
                      {item.title}
                    </h3>
                    <p className="text-xs font-mono text-[var(--text-muted)] mt-1">
                      {item.issuer}
                    </p>
                  </div>

                  <p className="text-sm text-[var(--text-muted)] leading-relaxed">
                    {item.description}
                  </p>
                </div>

                {item.technologies && item.technologies.length > 0 && (
                  <div className="flex flex-wrap gap-2 pt-4 border-t border-[var(--border-subtle)]" aria-label="Related skills">
                    {item.technologies.map((tech) => (
                      <span
                        key={tech}
                        className="px-2 py-1 rounded-md text-xs font-mono border border-[var(--border)] bg-[var(--background)]/70 text-[var(--text-muted)]"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                )}
              </motion.article>
            ))}
          </div>
        </section>
      </div>
    </section>
  );
}
