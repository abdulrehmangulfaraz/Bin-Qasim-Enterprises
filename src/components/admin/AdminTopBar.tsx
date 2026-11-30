import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight, LogOut } from 'lucide-react';
import BrandLogo from '../BrandLogo';
import ThemeToggle from '../ThemeToggle';

interface AdminTopBarProps {
  onLogout: () => void;
}

export const AdminTopBar: React.FC<AdminTopBarProps> = ({ onLogout }) => {
  return (
    <header className="sticky top-0 z-30 border-b border-[var(--border-subtle)] bg-canvas/90 backdrop-blur-md">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-3.5 sm:px-6 lg:px-8">
        <div className="flex items-center gap-4 min-w-0">
          <Link
            to="/"
            aria-label="Return to Bin Qasim Enterprises homepage"
            className="shrink-0 transition-opacity hover:opacity-80"
          >
            <BrandLogo compact />
          </Link>

          <div className="hidden h-7 w-px bg-[var(--border-subtle)] sm:block" />

          <div className="hidden flex-col sm:flex">
            <span className="font-mono text-[10px] uppercase tracking-[0.22em] text-accent">
              CMS // PORTFOLIO MANAGER
            </span>
            <span className="font-sans text-xs text-ink-secondary">
              Atomic GitHub Data Control
            </span>
          </div>
        </div>

        <div className="flex items-center gap-2 sm:gap-3">
          <ThemeToggle />

          <Link
            to="/"
            className="inline-flex items-center gap-1.5 rounded-full border border-[var(--border-subtle)] bg-tonal/60 px-3.5 py-2 font-mono text-[11px] uppercase tracking-[0.14em] text-ink-primary transition-colors hover:border-accent/50 hover:text-accent"
          >
            <span className="hidden sm:inline">View Live Site</span>
            <span className="sm:hidden">Site</span>
            <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={1.5} />
          </Link>

          <button
            type="button"
            onClick={onLogout}
            className="inline-flex items-center gap-1.5 rounded-full border border-[var(--border-subtle)] px-3.5 py-2 font-mono text-[11px] uppercase tracking-[0.14em] text-ink-secondary transition-colors hover:border-red-500/40 hover:text-red-600 dark:hover:text-red-400"
          >
            <LogOut className="h-3.5 w-3.5" strokeWidth={1.5} />
            <span className="hidden sm:inline">Logout</span>
          </button>
        </div>
      </div>
    </header>
  );
};
