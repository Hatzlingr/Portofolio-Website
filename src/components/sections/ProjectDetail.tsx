'use client';

import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { motion, useReducedMotion } from 'motion/react';
import {
  ArrowLeft,
  CheckCircle2,
  Cpu,
  ExternalLink,
  Layers,
  Wrench,
} from 'lucide-react';
import { GithubIcon } from '@/components/Icons';
import { CipherText } from '@/components/CipherText';
import { ProjectExplodedStack } from '@/components/sections/ProjectExplodedStack';
import { ProjectVisualBanner } from '@/components/sections/ProjectVisualBanner';
import type { ProjectItem } from '@/data/portfolio';

const EASE = [0.16, 1, 0.3, 1] as const;

interface ProjectDetailProps {
  project: ProjectItem;
}

export function ProjectDetail({ project }: ProjectDetailProps) {
  const prefersReducedMotion = useReducedMotion();
  const isReduced = Boolean(prefersReducedMotion);

  const hasLiveDemo = Boolean(project.demoUrl && project.demoUrl !== '#');
  const metadataRows = [
    project.category ? { label: 'Category', value: project.category } : null,
    project.role ? { label: 'Role', value: project.role } : null,
    project.year ? { label: 'Year', value: project.year } : null,
    project.status ? { label: 'Status', value: project.status } : null,
  ].filter((row): row is { label: string; value: string } => row !== null);

  return (
    <article
      aria-labelledby="project-detail-heading"
      className="pt-24 md:pt-16 pb-20 flex flex-col gap-12"
    >
      {/* Back Navigation */}
      <motion.div
        initial={isReduced ? false : { opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: isReduced ? 0 : 0.35, ease: EASE }}
      >
        <Link
          href="/projects"
          className="inline-flex items-center gap-2 min-h-11 px-1 -ml-1 rounded-lg text-xs font-mono text-[var(--text-muted)] hover:text-[var(--accent)] transition-colors duration-200 group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus-ring"
        >
          <ArrowLeft
            className="w-4 h-4 shrink-0 transition-transform duration-200 group-hover:-translate-x-1"
            strokeWidth={1.5}
            aria-hidden="true"
          />
          <span>Back to Projects</span>
        </Link>
      </motion.div>

      {/* Header */}
      <motion.header
        initial={isReduced ? false : { opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: isReduced ? 0 : 0.45, delay: isReduced ? 0 : 0.05, ease: EASE }}
        className="flex flex-col gap-4 pb-10 border-b border-[var(--border)]"
      >
        <span className="text-xs font-mono text-[var(--accent)]">
          <CipherText text={`// Project · ${project.category ?? 'Selected Work'}`} />
        </span>

        <h1
          id="project-detail-heading"
          className="text-3xl sm:text-5xl font-semibold tracking-tight text-[var(--text-primary)] leading-[1.1] text-pretty"
        >
          {project.title}
        </h1>

        <p className="text-base sm:text-lg text-[var(--text-muted)] leading-relaxed max-w-2xl">
          {project.description}
        </p>

        {/* Primary External Actions */}
        {(project.githubUrl || hasLiveDemo) && (
          <div className="flex flex-wrap items-center gap-3 pt-2">
            {project.githubUrl && (
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-3 min-h-11 rounded-lg text-sm font-mono font-medium bg-[var(--accent)] text-[var(--background)] hover:bg-[var(--accent-bright)] active:scale-[0.98] transition-[background-color,transform] duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus-ring"
              >
                <GithubIcon className="w-4 h-4 shrink-0" />
                <span>View Repository</span>
              </a>
            )}
            {hasLiveDemo && project.demoUrl && (
              <a
                href={project.demoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-3 min-h-11 rounded-lg text-sm font-mono font-medium border border-[var(--border)] text-[var(--text-primary)] hover:border-[var(--accent)] hover:text-[var(--accent)] hover:bg-[var(--surface)] active:scale-[0.98] transition-[color,border-color,background-color,transform] duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus-ring"
              >
                <ExternalLink className="w-4 h-4 shrink-0" strokeWidth={1.5} aria-hidden="true" />
                <span>Live Demo</span>
              </a>
            )}
          </div>
        )}
      </motion.header>

      {/* Optional Hero Cover Image (only rendered when a real coverImage is provided) */}
      {project.coverImage && (
        <ProjectVisualBanner project={project} variant="hero" />
      )}

      {/* Main Detail Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
        {/* Left Column: Overview & Key Highlights */}
        <div className="lg:col-span-8 flex flex-col gap-10">
          {/* Overview */}
          <motion.section
            aria-labelledby="overview-heading"
            initial={isReduced ? false : { opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: isReduced ? 0 : 0.45, delay: isReduced ? 0 : 0.12, ease: EASE }}
            className="flex flex-col gap-3"
          >
            <h2
              id="overview-heading"
              className="text-xs font-mono text-[var(--accent)]"
            >
              Overview
            </h2>
            <p className="text-base text-[var(--text-muted)] leading-relaxed max-w-2xl">
              {project.overview ?? project.description}
            </p>
          </motion.section>

          {/* Key Highlights */}
          {project.highlights && project.highlights.length > 0 && (
            <motion.section
              aria-labelledby="highlights-heading"
              initial={isReduced ? false : { opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: isReduced ? 0 : 0.45, delay: isReduced ? 0 : 0.18, ease: EASE }}
              className="flex flex-col gap-4"
            >
              <h2
                id="highlights-heading"
                className="text-xs font-mono text-[var(--accent)]"
              >
                Key Highlights
              </h2>
              <ul className="flex flex-col gap-3">
                {project.highlights.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-3 p-4 rounded-xl border border-[var(--border)] bg-[var(--surface)]/60"
                  >
                    <CheckCircle2
                      className="w-4 h-4 text-[var(--accent)] shrink-0 mt-0.5"
                      strokeWidth={1.5}
                      aria-hidden="true"
                    />
                    <span className="text-sm text-[var(--text-primary)] leading-relaxed">
                      {item}
                    </span>
                  </li>
                ))}
              </ul>
            </motion.section>
          )}
        </div>

        {/* Right Column: Specifications & Stack Panel */}
        <motion.aside
          aria-label="Project Specifications"
          initial={isReduced ? false : { opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: isReduced ? 0 : 0.48, delay: isReduced ? 0 : 0.16, ease: EASE }}
          className="lg:col-span-4 flex flex-col gap-6 p-6 rounded-2xl border border-[var(--border)]/60 bg-[var(--surface)]/55 backdrop-blur-md shadow-[0_8px_32px_rgba(0,0,0,0.36),inset_0_1px_0_0_rgba(255,255,255,0.06)]"
        >
          {/* Metadata Rows */}
          {metadataRows.length > 0 && (
            <dl className="flex flex-col gap-3 pb-5 border-b border-[var(--border-subtle)]">
              {metadataRows.map((row) => (
                <div key={row.label} className="flex flex-col gap-1">
                  <dt className="text-xs font-mono text-[var(--text-muted)]">
                    {row.label}
                  </dt>
                  <dd className="text-sm font-medium text-[var(--text-primary)]">
                    {row.value}
                  </dd>
                </div>
              ))}
            </dl>
          )}

          {/* Tech Stack */}
          <div className="flex flex-col gap-3">
            <div className="inline-flex items-center gap-2 text-xs font-mono text-[var(--text-muted)]">
              <Layers className="w-4 h-4 text-[var(--text-muted)] shrink-0" strokeWidth={1.5} aria-hidden="true" />
              <span>Tech Stack</span>
            </div>
            <div className="flex flex-wrap gap-2" aria-label="Technologies used">
              {project.tags.map((tag) => (
                <span
                  key={tag}
                  className="px-2 py-1 rounded-md text-xs font-mono border border-[var(--border)] bg-[var(--background)]/75 text-[var(--text-primary)]"
                >
                  {tag}
                </span>
              ))}
            </div>
          </div>
        </motion.aside>
      </div>

      {/* Full-Width Interactive Exploded System Layers */}
      {project.layers && project.layers.length > 0 && (
        <div className="pt-8 border-t border-[var(--border)]">
          <ProjectExplodedStack layers={project.layers} />
        </div>
      )}

      {/* Optional Technical Notes & Gallery */}
      {(project.architecture || project.challenges || (project.gallery && project.gallery.length > 0)) && (
        <div className="flex flex-col gap-10 pt-8 border-t border-[var(--border)]">
          {project.architecture && (
            <motion.section
              aria-labelledby="architecture-heading"
              initial={isReduced ? false : { opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 'some' }}
              transition={{ duration: isReduced ? 0 : 0.45, ease: EASE }}
              className="flex flex-col gap-3"
            >
              <div className="inline-flex items-center gap-2 text-xs font-mono text-[var(--accent)]">
                <Cpu className="w-4 h-4 text-[var(--text-muted)] shrink-0" strokeWidth={1.5} aria-hidden="true" />
                <h2 id="architecture-heading">Architecture</h2>
              </div>
              <p className="text-sm sm:text-base text-[var(--text-muted)] leading-relaxed max-w-2xl">
                {project.architecture}
              </p>
            </motion.section>
          )}

          {project.challenges && (
            <motion.section
              aria-labelledby="challenges-heading"
              initial={isReduced ? false : { opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 'some' }}
              transition={{ duration: isReduced ? 0 : 0.45, ease: EASE }}
              className="flex flex-col gap-3"
            >
              <div className="inline-flex items-center gap-2 text-xs font-mono text-[var(--accent)]">
                <Wrench className="w-4 h-4 text-[var(--text-muted)] shrink-0" strokeWidth={1.5} aria-hidden="true" />
                <h2 id="challenges-heading">Challenges &amp; Solutions</h2>
              </div>
              <p className="text-sm sm:text-base text-[var(--text-muted)] leading-relaxed max-w-2xl">
                {project.challenges}
              </p>
            </motion.section>
          )}

          {project.gallery && project.gallery.length > 0 && (
            <motion.section
              aria-labelledby="gallery-heading"
              initial={isReduced ? false : { opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 'some' }}
              transition={{ duration: isReduced ? 0 : 0.45, ease: EASE }}
              className="flex flex-col gap-4"
            >
              <h2
                id="gallery-heading"
                className="text-xs font-mono text-[var(--accent)]"
              >
                Preview Gallery
              </h2>
              <div className="grid grid-cols-1 gap-6">
                {project.gallery.map((media) => (
                  <figure
                    key={media.src}
                    className="overflow-hidden rounded-2xl border border-[var(--border)] bg-[var(--surface)]"
                  >
                    <div className="relative aspect-video w-full">
                      <Image
                        src={media.src}
                        alt={media.alt}
                        fill
                        sizes="(max-width: 1024px) 100vw, 80vw"
                        className="object-cover"
                      />
                    </div>
                    {media.caption && (
                      <figcaption className="px-4 py-3 text-xs font-mono text-[var(--text-muted)] border-t border-[var(--border-subtle)]">
                        {media.caption}
                      </figcaption>
                    )}
                  </figure>
                ))}
              </div>
            </motion.section>
          )}
        </div>
      )}
    </article>
  );
}
