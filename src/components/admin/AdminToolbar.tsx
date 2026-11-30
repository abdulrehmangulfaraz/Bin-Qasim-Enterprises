import React from 'react';
import { Plus, RefreshCw, Search, X } from 'lucide-react';
import { PROJECT_CATEGORIES, ProjectCategory } from '../../types/project';

interface AdminToolbarProps {
  searchQuery: string;
  onSearchChange: (value: string) => void;
  selectedCategory: ProjectCategory | 'All';
  onCategoryChange: (category: ProjectCategory | 'All') => void;
  categoryCounts: Record<ProjectCategory | 'All', number>;
  isLoading: boolean;
  isSyncing: boolean;
  isConfigured: boolean;
  onRefresh: () => void;
  onCreateNew: () => void;
}

export const AdminToolbar: React.FC<AdminToolbarProps> = ({
  searchQuery,
  onSearchChange,
  selectedCategory,
  onCategoryChange,
  categoryCounts,
  isLoading,
  isSyncing,
  isConfigured,
  onRefresh,
  onCreateNew,
}) => {
  const filterTabs: Array<ProjectCategory | 'All'> = ['All', ...PROJECT_CATEGORIES];

  return (
    <section aria-label="Portfolio controls" className="mb-6 space-y-4">
      <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
        <div className="relative flex-1 lg:max-w-md">
          <Search
            className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-ink-secondary"
            strokeWidth={1.5}
          />
          <input
            type="search"
            value={searchQuery}
            onChange={(e) => onSearchChange(e.target.value)}
            placeholder="Search by title, location, value, or scope..."
            aria-label="Search portfolio projects"
            className="w-full border border-[var(--border-subtle)] bg-tonal/40 py-2.5 pl-10 pr-9 font-sans text-sm text-ink-primary placeholder:text-ink-secondary/60 transition-colors focus:border-accent focus:bg-canvas focus:outline-none"
          />
          {searchQuery && (
            <button
              type="button"
              onClick={() => onSearchChange('')}
              aria-label="Clear search query"
              className="absolute right-2.5 top-1/2 -translate-y-1/2 rounded p-1 text-ink-secondary hover:text-ink-primary"
            >
              <X className="h-3.5 w-3.5" strokeWidth={1.5} />
            </button>
          )}
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          <button
            type="button"
            onClick={onRefresh}
            disabled={isLoading || isSyncing || !isConfigured}
            className="inline-flex items-center gap-2 border border-[var(--border-subtle)] bg-canvas px-4 py-2.5 font-mono text-[11px] uppercase tracking-[0.16em] text-ink-primary transition-colors hover:border-accent/50 hover:text-accent disabled:cursor-not-allowed disabled:opacity-50"
          >
            <RefreshCw
              className={`h-3.5 w-3.5 ${isLoading ? 'animate-spin text-accent' : ''}`}
              strokeWidth={1.5}
            />
            <span>{isLoading ? 'Refreshing' : 'Refresh Repo'}</span>
          </button>

          <button
            type="button"
            onClick={onCreateNew}
            disabled={isSyncing || !isConfigured}
            title={
              !isConfigured
                ? 'Configure GitHub environment variables to create projects'
                : 'Add a new project to the portfolio'
            }
            className="inline-flex items-center gap-2 bg-accent px-5 py-2.5 font-mono text-[11px] uppercase tracking-[0.16em] text-white transition-colors hover:bg-accent-hover disabled:cursor-not-allowed disabled:opacity-50"
          >
            <Plus className="h-4 w-4" strokeWidth={1.5} />
            <span>New Project</span>
          </button>
        </div>
      </div>

      <div className="flex items-center gap-2 overflow-x-auto pb-1 no-scrollbar">
        {filterTabs.map((category) => {
          const isActive = selectedCategory === category;
          return (
            <button
              key={category}
              type="button"
              onClick={() => onCategoryChange(category)}
              className={`inline-flex shrink-0 items-center gap-2 border px-3.5 py-1.5 font-mono text-[11px] uppercase tracking-[0.14em] transition-colors ${
                isActive
                  ? 'border-accent bg-accent text-white'
                  : 'border-[var(--border-subtle)] bg-tonal/35 text-ink-secondary hover:border-accent/40 hover:text-ink-primary'
              }`}
            >
              <span>{category}</span>
              <span
                className={`text-[10px] ${
                  isActive ? 'text-white/80' : 'text-ink-secondary/75'
                }`}
              >
                {categoryCounts[category]}
              </span>
            </button>
          );
        })}
      </div>
    </section>
  );
};
