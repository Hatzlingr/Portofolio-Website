'use client';

import React, { useEffect, useMemo, useRef, useState } from 'react';
import { usePathname, useRouter } from 'next/navigation';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import {
  ArrowRight,
  Compass,
  Copy,
  FolderGit2,
  Palette,
  Search,
  X,
} from 'lucide-react';
import { portfolioData } from '@/data/portfolio';
import { useTheme } from '@/context/ThemeContext';

interface CommandItem {
  id: string;
  group: 'Pages' | 'Projects' | 'Actions';
  label: string;
  hint: string;
  keywords: string;
  onSelect: () => void;
}

export function CommandPalette() {
  const router = useRouter();
  const pathname = usePathname();
  const { activeTheme, toggleTheme } = useTheme();
  const prefersReducedMotion = useReducedMotion();
  const isReduced = Boolean(prefersReducedMotion);

  const [isOpen, setIsOpen] = useState(false);
  const [query, setQuery] = useState('');
  const [selectedIndex, setSelectedIndex] = useState(0);
  const [copiedNotice, setCopiedNotice] = useState(false);

  const inputRef = useRef<HTMLInputElement>(null);

  const closePalette = () => {
    setIsOpen(false);
    setQuery('');
  };

  // Global keyboard shortcut (Ctrl+K / Cmd+K) and custom trigger event
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setQuery('');
        setSelectedIndex(0);
        setIsOpen((prev) => !prev);
      } else if (e.key === 'Escape') {
        setIsOpen(false);
      }
    };

    const handleCustomOpen = () => {
      setQuery('');
      setSelectedIndex(0);
      setIsOpen(true);
    };

    window.addEventListener('keydown', handleKeyDown);
    window.addEventListener('open-command-palette', handleCustomOpen);
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      window.removeEventListener('open-command-palette', handleCustomOpen);
    };
  }, []);

  useEffect(() => {
    if (!isOpen) return;
    const frame = requestAnimationFrame(() => inputRef.current?.focus());
    return () => cancelAnimationFrame(frame);
  }, [isOpen]);

  const items: CommandItem[] = useMemo(() => {
    const navItems: CommandItem[] = portfolioData.navigation.map((item) => ({
      id: `nav-${item.id}`,
      group: 'Pages',
      label: item.label,
      hint: pathname === item.href ? 'Current' : item.href,
      keywords: `${item.label} ${item.href} page section`,
      onSelect: () => {
        router.push(item.href);
        closePalette();
      },
    }));

    const projectItems: CommandItem[] = portfolioData.projects.map((project) => ({
      id: `project-${project.id}`,
      group: 'Projects',
      label: project.title,
      hint: project.category ?? 'Project',
      keywords: `${project.title} ${project.tags.join(' ')} ${project.description}`,
      onSelect: () => {
        router.push(`/projects/${project.id}`);
        closePalette();
      },
    }));

    const nextThemeLabel = activeTheme === 'emerald' ? 'Yellow' : 'Emerald';
    const actionItems: CommandItem[] = [
      {
        id: 'action-theme',
        group: 'Actions',
        label: `Switch theme to ${nextThemeLabel}`,
        hint: `Active: ${activeTheme === 'emerald' ? 'Emerald' : 'Yellow'}`,
        keywords: 'theme emerald yellow color swap toggle reactor',
        onSelect: () => {
          toggleTheme();
          closePalette();
        },
      },
      {
        id: 'action-copy-email',
        group: 'Actions',
        label: copiedNotice ? 'Email copied' : 'Copy direct email',
        hint: portfolioData.owner.email,
        keywords: `email copy mail contact ${portfolioData.owner.email}`,
        onSelect: () => {
          navigator.clipboard?.writeText(portfolioData.owner.email);
          setCopiedNotice(true);
          window.setTimeout(() => setCopiedNotice(false), 2000);
          closePalette();
        },
      },
    ];

    return [...navItems, ...projectItems, ...actionItems];
  }, [activeTheme, copiedNotice, pathname, router, toggleTheme]);

  const filteredItems = useMemo(() => {
    const normalized = query.trim().toLowerCase();
    if (!normalized) return items;
    return items.filter(
      (item) =>
        item.label.toLowerCase().includes(normalized) ||
        item.keywords.toLowerCase().includes(normalized) ||
        item.group.toLowerCase().includes(normalized),
    );
  }, [items, query]);

  const safeSelectedIndex =
    filteredItems.length === 0 ? 0 : Math.min(selectedIndex, filteredItems.length - 1);

  const handleInputKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (filteredItems.length === 0) return;

    if (e.key === 'ArrowDown') {
      e.preventDefault();
      setSelectedIndex((prev) => (prev + 1) % filteredItems.length);
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      setSelectedIndex((prev) => (prev - 1 + filteredItems.length) % filteredItems.length);
    } else if (e.key === 'Enter') {
      e.preventDefault();
      filteredItems[safeSelectedIndex]?.onSelect();
    }
  };

  const getGroupIcon = (group: CommandItem['group']) => {
    if (group === 'Projects') {
      return <FolderGit2 className="w-4 h-4 text-[var(--text-muted)] shrink-0" strokeWidth={1.5} aria-hidden="true" />;
    }
    if (group === 'Actions') {
      return <Palette className="w-4 h-4 text-[var(--text-muted)] shrink-0" strokeWidth={1.5} aria-hidden="true" />;
    }
    return <Compass className="w-4 h-4 text-[var(--text-muted)] shrink-0" strokeWidth={1.5} aria-hidden="true" />;
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div
          className="fixed inset-0 z-[70] flex items-start justify-center px-4 pt-20 sm:pt-28"
          role="dialog"
          aria-modal="true"
          aria-label="Command palette"
        >
          {/* Backdrop */}
          <motion.div
            initial={isReduced ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={isReduced ? undefined : { opacity: 0 }}
            transition={{ duration: isReduced ? 0 : 0.16 }}
            onClick={closePalette}
            className="fixed inset-0 bg-black/70 backdrop-blur-sm"
            aria-hidden="true"
          />

          {/* Panel */}
          <motion.div
            initial={isReduced ? false : { opacity: 0, y: -8, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={isReduced ? undefined : { opacity: 0, y: -6, scale: 0.98 }}
            transition={{
              duration: isReduced ? 0 : 0.2,
              ease: [0.16, 1, 0.3, 1] as const,
            }}
            className="relative z-10 w-full max-w-lg rounded-2xl border border-[var(--border)] bg-[var(--surface)]/95 backdrop-blur-md shadow-[0_24px_64px_rgba(0,0,0,0.65),inset_0_1px_0_0_rgba(255,255,255,0.06)] overflow-hidden"
          >
            {/* Search Input */}
            <div className="flex items-center gap-3 px-4 py-3 border-b border-[var(--border)]">
              <Search className="w-4 h-4 text-[var(--text-muted)] shrink-0" strokeWidth={1.5} aria-hidden="true" />
              <input
                ref={inputRef}
                type="text"
                value={query}
                onChange={(e) => {
                  setQuery(e.target.value);
                  setSelectedIndex(0);
                }}
                onKeyDown={handleInputKeyDown}
                placeholder="Jump to page, project, or action"
                aria-label="Search commands"
                className="flex-1 bg-transparent text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:outline-none"
              />
              <button
                type="button"
                onClick={closePalette}
                aria-label="Close command palette"
                className="w-8 h-8 inline-flex items-center justify-center rounded-lg text-[var(--text-muted)] hover:text-[var(--text-primary)] hover:bg-[var(--background)] transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus-ring"
              >
                <X className="w-4 h-4" strokeWidth={1.5} aria-hidden="true" />
              </button>
            </div>

            {/* Results List */}
            <div className="max-h-80 overflow-y-auto p-2">
              {filteredItems.length === 0 ? (
                <p className="px-4 py-8 text-center text-xs font-mono text-[var(--text-muted)]">
                  No matching route or command found.
                </p>
              ) : (
                <ul role="listbox" aria-label="Command options" className="flex flex-col gap-1">
                  {filteredItems.map((item, idx) => {
                    const isSelected = idx === safeSelectedIndex;
                    return (
                      <li key={item.id} role="option" aria-selected={isSelected}>
                        <button
                          type="button"
                          onMouseEnter={() => setSelectedIndex(idx)}
                          onClick={item.onSelect}
                          className={`w-full flex items-center justify-between gap-3 px-3 py-2.5 min-h-11 rounded-lg text-left transition-colors duration-150 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus-ring ${
                            isSelected
                              ? 'bg-[var(--surface-raised)] text-[var(--accent)] border border-[var(--border)]'
                              : 'text-[var(--text-primary)] border border-transparent hover:bg-[var(--surface-raised)]/60'
                          }`}
                        >
                          <span className="flex items-center gap-3 min-w-0">
                            {item.id === 'action-copy-email' ? (
                              <Copy className="w-4 h-4 text-[var(--text-muted)] shrink-0" strokeWidth={1.5} aria-hidden="true" />
                            ) : (
                              getGroupIcon(item.group)
                            )}
                            <span className="text-sm font-medium truncate">
                              {item.label}
                            </span>
                          </span>

                          <span className="flex items-center gap-2 shrink-0">
                            <span className="text-xs font-mono text-[var(--text-muted)]">
                              {item.hint}
                            </span>
                            {isSelected && (
                              <ArrowRight className="w-4 h-4 text-[var(--accent)]" strokeWidth={1.5} aria-hidden="true" />
                            )}
                          </span>
                        </button>
                      </li>
                    );
                  })}
                </ul>
              )}
            </div>

            {/* Footer Hints */}
            <div className="flex items-center justify-between px-4 py-2 border-t border-[var(--border-subtle)] bg-[var(--background)]/60 text-xs font-mono text-[var(--text-muted)]">
              <span>Navigate: ↑ ↓ · Enter</span>
              <span>Close: Esc</span>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}

export function triggerCommandPalette() {
  window.dispatchEvent(new Event('open-command-palette'));
}
