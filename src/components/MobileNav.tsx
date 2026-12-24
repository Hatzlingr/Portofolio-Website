"use client";

import React, { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X, ArrowUpRight, Search } from "lucide-react";
import { portfolioData } from "@/data/portfolio";
import { useTheme } from "@/context/ThemeContext";
import { triggerCommandPalette } from "@/components/CommandPalette";

export function MobileNav() {
  const [isOpen, setIsOpen] = useState(false);
  const pathname = usePathname();
  const { activeTheme, toggleTheme } = useTheme();

  const nextTheme = activeTheme === "emerald" ? "yellow" : "emerald";
  const themeLabel = activeTheme === "emerald" ? "Emerald" : "Yellow";
  const toggleMenu = () => setIsOpen((prev) => !prev);
  const closeMenu = () => setIsOpen(false);

  return (
    <header className="md:hidden fixed top-0 left-0 right-0 z-50 bg-[var(--background)]/90 backdrop-blur-md border-b border-[var(--border)] transition-colors duration-[var(--theme-transition-duration)]">
      <div className="flex items-center justify-between px-5 h-14">
        {/* Brand */}
        <Link
          href="/"
          onClick={closeMenu}
          className="flex items-center gap-2 rounded-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus-ring"
        >
          <span
            className="w-2 h-2 rounded-full"
            style={{ backgroundColor: "var(--accent)" }}
            aria-hidden="true"
          />
          <span className="font-semibold text-sm text-[var(--text-primary)]">
            {portfolioData.owner.brand}
          </span>
        </Link>

        {/* Right controls: Search, Theme Badge & Mobile Menu Button */}
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => {
              closeMenu();
              triggerCommandPalette();
            }}
            aria-label="Open command palette"
            className="p-2 min-h-11 min-w-11 inline-flex items-center justify-center rounded-lg border border-[var(--border)] bg-[var(--surface)] text-[var(--text-muted)] hover:border-[var(--accent)] hover:text-[var(--accent)] active:scale-[0.98] transition-[color,border-color,background-color,transform] duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus-ring cursor-pointer"
          >
            <Search className="w-4 h-4" strokeWidth={1.5} aria-hidden="true" />
          </button>

          <button
            type="button"
            onClick={toggleTheme}
            aria-label={`Current theme: ${activeTheme}. Tap to switch to ${nextTheme} theme.`}
            className="px-3 py-1 min-h-11 rounded-lg text-xs font-mono border border-[var(--border)] text-[var(--accent)] bg-[var(--surface)] hover:border-[var(--accent)] active:scale-[0.98] transition-[color,border-color,background-color,transform] duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus-ring cursor-pointer"
          >
            {themeLabel}
          </button>

          <button
            type="button"
            onClick={toggleMenu}
            aria-expanded={isOpen}
            aria-label={isOpen ? "Close navigation menu" : "Open navigation menu"}
            className="p-2 min-h-11 min-w-11 inline-flex items-center justify-center rounded-lg text-[var(--text-primary)] hover:bg-[var(--surface)] active:scale-[0.98] transition-[background-color,color,transform] duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-focus-ring cursor-pointer"
          >
            {isOpen ? (
              <X className="w-5 h-5 text-[var(--accent)]" strokeWidth={1.5} aria-hidden="true" />
            ) : (
              <Menu className="w-5 h-5" strokeWidth={1.5} aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {/* Collapsible Mobile Dropdown */}
      {isOpen && (
        <div className="border-t border-[var(--border)] bg-[var(--background)] px-6 py-5 flex flex-col gap-4">
          <nav aria-label="Mobile Navigation">
            <ul className="flex flex-col gap-1 text-sm font-medium">
              {portfolioData.navigation.map((item) => {
                const isActive =
                  item.href === "/"
                    ? pathname === "/"
                    : pathname === item.href ||
                      pathname.startsWith(`${item.href}/`);
                return (
                  <li key={item.id}>
                    <Link
                      href={item.href}
                      onClick={closeMenu}
                      aria-current={isActive ? "page" : undefined}
                      className={`flex items-center gap-2 min-h-11 py-1 rounded-sm transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus-ring ${
                        isActive
                          ? "text-[var(--accent)] font-medium"
                          : "text-[var(--text-primary)] hover:text-[var(--accent)]"
                      }`}
                    >
                      <span
                        className={`h-1.5 w-1.5 rounded-full transition-opacity duration-200 ${
                          isActive
                            ? "bg-[var(--accent)] opacity-100"
                            : "bg-transparent opacity-0"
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

          <div className="pt-2 border-t border-[var(--border)]">
            <Link
              href="/contact"
              onClick={closeMenu}
              className="flex items-center justify-between w-full min-h-11 py-2 text-xs font-mono text-[var(--accent)] hover:opacity-80 transition-opacity rounded-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus-ring"
            >
              <span>Let&apos;s Connect</span>
              <ArrowUpRight className="w-4 h-4 shrink-0" strokeWidth={1.5} aria-hidden="true" />
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
