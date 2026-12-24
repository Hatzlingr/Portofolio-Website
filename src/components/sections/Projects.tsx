'use client';

import React from 'react';
import Link from 'next/link';
import { motion, useReducedMotion } from 'motion/react';
import { ExternalLink, FolderGit2 } from 'lucide-react';
import { GithubIcon } from '@/components/Icons';
import { CipherText } from '@/components/CipherText';
import { ProjectVisualBanner } from '@/components/sections/ProjectVisualBanner';
import { portfolioData } from '@/data/portfolio';

export function Projects() {
  const { projects } = portfolioData;
  const prefersReducedMotion = useReducedMotion();
  const isReduced = Boolean(prefersReducedMotion);

  const handleCardPointerMove = (e: React.PointerEvent<HTMLElement>) => {
    if (isReduced || e.pointerType === 'touch') return;
    const rect = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty('--spot-x', `${e.clientX - rect.left}px`);
    e.currentTarget.style.setProperty('--spot-y', `${e.clientY - rect.top}px`);
  };

  return (
    <section id="projects" aria-labelledby="projects-heading" className="pt-24 md:pt-16 pb-20">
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
            <CipherText text="// 02 · Selected Works" />
          </span>
          <h1 id="projects-heading" className="text-3xl sm:text-4xl font-semibold tracking-tight text-[var(--text-primary)] text-pretty">
            Featured Projects
          </h1>
          <p className="text-sm text-[var(--text-muted)] max-w-xl">
            Software, tools, and experiments I&apos;ve built. Click any card for details.
          </p>
        </motion.div>

        {/* Space Glassmorphism Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
          {projects.map((project, index) => (
            <motion.article
              key={project.id}
              onPointerMove={handleCardPointerMove}
              initial={isReduced ? false : { opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{
                duration: isReduced ? 0 : 0.48,
                delay: isReduced ? 0 : index * 0.1,
                ease: [0.16, 1, 0.3, 1] as const,
              }}
              whileHover={isReduced ? {} : { y: -4 }}
              className="group relative flex flex-col justify-between rounded-2xl border border-[var(--border)]/60 bg-[var(--surface)]/55 backdrop-blur-md shadow-[0_8px_32px_rgba(0,0,0,0.36),inset_0_1px_0_0_rgba(255,255,255,0.06)] hover:border-[var(--accent)]/40 hover:bg-[var(--surface-raised)]/60 hover:shadow-[0_16px_40px_rgba(0,0,0,0.5),0_0_20px_rgb(var(--accent-rgb)_/_0.12)] transition-[background-color,border-color,box-shadow] duration-300 overflow-hidden"
            >
              {/* Subtle Cursor Spotlight (z-0) */}
              {!isReduced && (
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 z-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                  style={{
                    background:
                      'radial-gradient(280px circle at var(--spot-x, 50%) var(--spot-y, 50%), rgb(var(--accent-rgb) / 0.08), transparent 72%)',
                  }}
                />
              )}

              {/* Primary Full-Card Link covering Banner, Title, Body & Tags (z-[2]) */}
              <Link
                href={`/projects/${project.id}`}
                aria-label={`View details for ${project.title}`}
                className="absolute inset-0 z-[2] rounded-2xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-focus-ring"
              />

              {/* External Action Links sitting above the card link (z-[3]) */}
              {(project.githubUrl || (project.demoUrl && project.demoUrl !== '#')) && (
                <div className="absolute top-3 right-3 z-[3] flex items-center gap-1 rounded-lg border border-[var(--border)]/80 bg-[var(--background)]/80 backdrop-blur-sm">
                  {project.githubUrl && (
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`View ${project.title} source code on GitHub`}
                      className="inline-flex items-center justify-center min-h-11 min-w-11 rounded-lg text-[var(--text-muted)] hover:text-[var(--accent)] hover:bg-[var(--surface)] transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus-ring"
                    >
                      <GithubIcon className="w-4 h-4 transition-transform duration-150 hover:scale-110" />
                    </a>
                  )}
                  {project.demoUrl && project.demoUrl !== '#' && (
                    <a
                      href={project.demoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`Visit live demonstration of ${project.title}`}
                      className="inline-flex items-center justify-center min-h-11 min-w-11 rounded-lg text-[var(--text-muted)] hover:text-[var(--accent)] hover:bg-[var(--surface)] transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus-ring"
                    >
                      <ExternalLink className="w-4 h-4 transition-transform duration-150 hover:-translate-y-0.5 hover:translate-x-0.5" strokeWidth={1.5} />
                    </a>
                  )}
                </div>
              )}

              {/* Visual Cover Banner (Bespoke schematic or coverImage) */}
              <div className="relative z-[1] pointer-events-none">
                <ProjectVisualBanner project={project} variant="card" />
              </div>

              {/* Card Body (z-[1], passes clicks cleanly to z-[2] Link) */}
              <div className="relative z-[1] flex-1 flex flex-col justify-between p-6 sm:p-8 pointer-events-none">
                <div className="flex flex-col gap-3">
                  <div className="inline-flex items-center gap-2 text-xs font-mono text-[var(--text-muted)]">
                    <FolderGit2 className="w-4 h-4 text-[var(--accent)] shrink-0" strokeWidth={1.5} aria-hidden="true" />
                    <span>{project.category ?? 'Project'}</span>
                  </div>

                  <div>
                    <h2 className="text-xl font-semibold tracking-tight text-[var(--text-primary)] group-hover:text-[var(--accent)] transition-colors duration-200">
                      {project.title}
                    </h2>
                    <p className="text-sm text-[var(--text-muted)] leading-relaxed mt-2">
                      {project.description}
                    </p>
                  </div>
                </div>

                {/* Technology Tags */}
                <div
                  className="flex flex-wrap gap-2 pt-6 mt-6 border-t border-[var(--border-subtle)]"
                  aria-label="Technologies used"
                >
                  {project.tags.map((tag) => (
                    <span
                      key={tag}
                      className="px-2 py-1 rounded-md text-xs font-mono border border-[var(--border)] bg-[var(--background)]/70 text-[var(--text-muted)] transition-colors duration-150"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
