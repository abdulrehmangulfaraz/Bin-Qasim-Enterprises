import React, { useState } from 'react';
import {
  ArrowDown,
  ArrowUp,
  FolderOpen,
  Image as ImageIcon,
  ImageOff,
  Pencil,
  Plus,
  RotateCcw,
  Trash2,
} from 'lucide-react';
import { Project } from '../../types/project';

interface AdminProjectListProps {
  projects: Project[];
  totalProjectCount: number;
  localPreviewMap: Record<string, string>;
  isLoading: boolean;
  isSyncing: boolean;
  isConfigured: boolean;
  isFiltered: boolean;
  onMoveProject: (projectId: number, direction: 'up' | 'down') => void;
  onEditProject: (project: Project) => void;
  onDeleteProject: (project: Project) => void;
  onClearFilters: () => void;
  onCreateNew: () => void;
}

interface ThumbnailFrameProps {
  src?: string;
  alt: string;
}

const ThumbnailFrame: React.FC<ThumbnailFrameProps> = ({ src, alt }) => {
  const [failed, setFailed] = useState(false);

  if (!src || failed) {
    return (
      <div className="flex h-full w-full items-center justify-center bg-tonal text-ink-secondary/60">
        <ImageOff className="h-5 w-5" strokeWidth={1.5} />
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      loading="lazy"
      onError={() => setFailed(true)}
      className="h-full w-full object-cover"
    />
  );
};

export const AdminProjectList: React.FC<AdminProjectListProps> = ({
  projects,
  totalProjectCount,
  localPreviewMap,
  isLoading,
  isSyncing,
  isConfigured,
  isFiltered,
  onMoveProject,
  onEditProject,
  onDeleteProject,
  onClearFilters,
  onCreateNew,
}) => {
  const resolveCoverSrc = (project: Project): string | undefined => {
    const first = project.images[0];
    if (!first) return undefined;
    return localPreviewMap[first] ?? first;
  };

  if (isLoading && totalProjectCount === 0) {
    return (
      <div
        aria-label="Loading portfolio projects"
        className="space-y-3 border border-[var(--border-subtle)] bg-tonal/25 p-4 sm:p-6"
      >
        {[0, 1, 2, 3].map((row) => (
          <div
            key={row}
            className="flex animate-pulse items-center gap-4 border border-[var(--border-subtle)] bg-canvas/70 p-4"
          >
            <div className="h-14 w-20 shrink-0 bg-tonal" />
            <div className="flex-1 space-y-2">
              <div className="h-4 w-2/5 bg-tonal" />
              <div className="h-3 w-3/5 bg-tonal/70" />
            </div>
            <div className="hidden h-8 w-28 bg-tonal sm:block" />
          </div>
        ))}
      </div>
    );
  }

  if (totalProjectCount === 0) {
    return (
      <div className="border border-[var(--border-subtle)] bg-tonal/30 px-6 py-16 text-center">
        <FolderOpen
          className="mx-auto h-10 w-10 text-ink-secondary/60"
          strokeWidth={1.5}
        />
        <h2 className="mt-4 font-display text-xl font-semibold text-ink-primary">
          No portfolio projects published yet
        </h2>
        <p className="mx-auto mt-2 max-w-md font-sans text-sm text-ink-secondary">
          Add your first architectural commission with client-side optimized WebP imagery to populate the showcase.
        </p>
        <button
          type="button"
          onClick={onCreateNew}
          disabled={!isConfigured || isSyncing}
          className="mt-6 inline-flex items-center gap-2 bg-accent px-5 py-2.5 font-mono text-[11px] uppercase tracking-[0.16em] text-white transition-colors hover:bg-accent-hover disabled:cursor-not-allowed disabled:opacity-50"
        >
          <Plus className="h-4 w-4" strokeWidth={1.5} />
          <span>Create First Project</span>
        </button>
      </div>
    );
  }

  if (projects.length === 0) {
    return (
      <div className="border border-[var(--border-subtle)] bg-tonal/30 px-6 py-14 text-center">
        <h2 className="font-display text-lg font-semibold text-ink-primary">
          No matching portfolio entries
        </h2>
        <p className="mx-auto mt-1.5 max-w-md font-sans text-sm text-ink-secondary">
          No projects match your current search query or category selection.
        </p>
        <button
          type="button"
          onClick={onClearFilters}
          className="mt-5 inline-flex items-center gap-2 border border-[var(--border-subtle)] bg-canvas px-4 py-2 font-mono text-[11px] uppercase tracking-[0.16em] text-ink-primary transition-colors hover:border-accent/50 hover:text-accent"
        >
          <RotateCcw className="h-3.5 w-3.5" strokeWidth={1.5} />
          <span>Reset Filters</span>
        </button>
      </div>
    );
  }

  return (
    <section aria-label="Portfolio project inventory">
      {isFiltered && (
        <div className="mb-3 flex flex-wrap items-center justify-between gap-2 border border-[var(--border-subtle)] bg-tonal/45 px-4 py-2.5 text-xs">
          <span className="font-sans text-ink-secondary">
            Showing <strong className="font-semibold text-ink-primary">{projects.length}</strong> of{' '}
            {totalProjectCount} projects. Ordering controls are disabled while filters are active.
          </span>
          <button
            type="button"
            onClick={onClearFilters}
            className="font-mono text-[11px] uppercase tracking-[0.14em] text-accent hover:underline"
          >
            Clear Filters
          </button>
        </div>
      )}

      {/* Desktop Architectural Ledger Table */}
      <div className="hidden overflow-hidden border border-[var(--border-subtle)] bg-canvas lg:block">
        <table className="w-full border-collapse text-left">
          <thead>
            <tr className="border-b border-[var(--border-subtle)] bg-tonal/55 font-mono text-[10px] uppercase tracking-[0.2em] text-ink-secondary">
              <th className="w-24 px-4 py-3.5 font-medium">Order</th>
              <th className="px-4 py-3.5 font-medium">Project</th>
              <th className="w-36 px-4 py-3.5 font-medium">Sector</th>
              <th className="px-4 py-3.5 font-medium">Location &amp; Specs</th>
              <th className="w-28 px-4 py-3.5 font-medium">Media</th>
              <th className="w-40 px-4 py-3.5 text-right font-medium">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[var(--border-subtle)]">
            {projects.map((project, index) => {
              const coverSrc = resolveCoverSrc(project);
              const reorderDisabled = isFiltered || isSyncing || !isConfigured;

              return (
                <tr
                  key={project.id}
                  className="group transition-colors hover:bg-tonal/35"
                >
                  <td className="px-4 py-4 align-middle">
                    <div className="flex items-center gap-2">
                      <span className="w-6 font-mono text-xs text-ink-secondary">
                        {(index + 1).toString().padStart(2, '0')}
                      </span>
                      <div className="flex flex-col gap-1">
                        <button
                          type="button"
                          onClick={() => onMoveProject(project.id, 'up')}
                          disabled={reorderDisabled || index === 0}
                          title={
                            isFiltered
                              ? 'Clear filters to reorder projects'
                              : 'Move project up'
                          }
                          aria-label={`Move ${project.title} up`}
                          className="border border-[var(--border-subtle)] bg-canvas p-1 text-ink-secondary transition-colors hover:border-accent/50 hover:text-accent disabled:cursor-not-allowed disabled:opacity-35"
                        >
                          <ArrowUp className="h-3 w-3" strokeWidth={1.5} />
                        </button>
                        <button
                          type="button"
                          onClick={() => onMoveProject(project.id, 'down')}
                          disabled={reorderDisabled || index === projects.length - 1}
                          title={
                            isFiltered
                              ? 'Clear filters to reorder projects'
                              : 'Move project down'
                          }
                          aria-label={`Move ${project.title} down`}
                          className="border border-[var(--border-subtle)] bg-canvas p-1 text-ink-secondary transition-colors hover:border-accent/50 hover:text-accent disabled:cursor-not-allowed disabled:opacity-35"
                        >
                          <ArrowDown className="h-3 w-3" strokeWidth={1.5} />
                        </button>
                      </div>
                    </div>
                  </td>

                  <td className="px-4 py-4 align-middle">
                    <div className="flex items-center gap-4">
                      <div className="h-14 w-20 shrink-0 overflow-hidden border border-[var(--border-subtle)] bg-tonal">
                        <ThumbnailFrame
                          key={`${project.id}-${coverSrc ?? 'none'}`}
                          src={coverSrc}
                          alt={project.title}
                        />
                      </div>
                      <div className="min-w-0">
                        <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-ink-secondary">
                          ID #{project.id}
                        </span>
                        <h3 className="truncate font-display text-base font-semibold text-ink-primary">
                          {project.title}
                        </h3>
                        <p className="mt-0.5 line-clamp-1 font-sans text-xs text-ink-secondary">
                          {project.description}
                        </p>
                      </div>
                    </div>
                  </td>

                  <td className="px-4 py-4 align-middle">
                    <span className="inline-flex border border-[var(--border-subtle)] bg-tonal/65 px-2.5 py-1 font-mono text-[10px] uppercase tracking-[0.14em] text-ink-primary">
                      {project.category}
                    </span>
                  </td>

                  <td className="px-4 py-4 align-middle">
                    <div className="space-y-0.5">
                      <p className="font-sans text-sm font-medium text-ink-primary">
                        {project.location}
                      </p>
                      <p className="font-mono text-[11px] text-ink-secondary">
                        {project.value} • {project.duration}
                      </p>
                    </div>
                  </td>

                  <td className="px-4 py-4 align-middle">
                    <div className="inline-flex items-center gap-1.5 font-mono text-xs text-ink-secondary">
                      <ImageIcon className="h-3.5 w-3.5 text-accent" strokeWidth={1.5} />
                      <span>
                        {project.images.length}{' '}
                        {project.images.length === 1 ? 'photo' : 'photos'}
                      </span>
                    </div>
                  </td>

                  <td className="px-4 py-4 text-right align-middle">
                    <div className="inline-flex items-center justify-end gap-2">
                      <button
                        type="button"
                        onClick={() => onEditProject(project)}
                        disabled={isSyncing || !isConfigured}
                        aria-label={`Edit ${project.title}`}
                        className="inline-flex items-center gap-1.5 border border-[var(--border-subtle)] bg-canvas px-3 py-1.5 font-mono text-[10px] uppercase tracking-[0.14em] text-ink-primary transition-colors hover:border-accent/50 hover:text-accent disabled:cursor-not-allowed disabled:opacity-45"
                      >
                        <Pencil className="h-3.5 w-3.5" strokeWidth={1.5} />
                        <span>Edit</span>
                      </button>
                      <button
                        type="button"
                        onClick={() => onDeleteProject(project)}
                        disabled={isSyncing || !isConfigured}
                        aria-label={`Delete ${project.title}`}
                        className="inline-flex items-center gap-1.5 border border-[var(--border-subtle)] bg-canvas px-3 py-1.5 font-mono text-[10px] uppercase tracking-[0.14em] text-red-600 transition-colors hover:border-red-500/50 hover:bg-red-500/5 dark:text-red-400 disabled:cursor-not-allowed disabled:opacity-45"
                      >
                        <Trash2 className="h-3.5 w-3.5" strokeWidth={1.5} />
                        <span>Delete</span>
                      </button>
                    </div>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

      {/* Mobile & Tablet Card Stack */}
      <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:hidden">
        {projects.map((project, index) => {
          const coverSrc = resolveCoverSrc(project);
          const reorderDisabled = isFiltered || isSyncing || !isConfigured;

          return (
            <article
              key={project.id}
              className="flex flex-col border border-[var(--border-subtle)] bg-canvas"
            >
              <div className="flex gap-3.5 p-4">
                <div className="h-20 w-24 shrink-0 overflow-hidden border border-[var(--border-subtle)] bg-tonal">
                  <ThumbnailFrame
                    key={`${project.id}-${coverSrc ?? 'none'}`}
                    src={coverSrc}
                    alt={project.title}
                  />
                </div>
                <div className="min-w-0 flex-1">
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-accent">
                      #{(index + 1).toString().padStart(2, '0')} • {project.category}
                    </span>
                    <span className="font-mono text-[10px] text-ink-secondary">
                      ID {project.id}
                    </span>
                  </div>
                  <h3 className="mt-1 truncate font-display text-base font-semibold text-ink-primary">
                    {project.title}
                  </h3>
                  <p className="mt-0.5 truncate font-sans text-xs text-ink-secondary">
                    {project.location}
                  </p>
                  <p className="mt-1 font-mono text-[11px] text-ink-secondary">
                    {project.value} • {project.duration} • {project.images.length}{' '}
                    {project.images.length === 1 ? 'photo' : 'photos'}
                  </p>
                </div>
              </div>

              <div className="flex items-center justify-between border-t border-[var(--border-subtle)] bg-tonal/35 px-4 py-2.5">
                <div className="flex items-center gap-1.5">
                  <button
                    type="button"
                    onClick={() => onMoveProject(project.id, 'up')}
                    disabled={reorderDisabled || index === 0}
                    aria-label={`Move ${project.title} up`}
                    className="border border-[var(--border-subtle)] bg-canvas p-1.5 text-ink-secondary transition-colors hover:border-accent/50 hover:text-accent disabled:cursor-not-allowed disabled:opacity-35"
                  >
                    <ArrowUp className="h-3.5 w-3.5" strokeWidth={1.5} />
                  </button>
                  <button
                    type="button"
                    onClick={() => onMoveProject(project.id, 'down')}
                    disabled={reorderDisabled || index === projects.length - 1}
                    aria-label={`Move ${project.title} down`}
                    className="border border-[var(--border-subtle)] bg-canvas p-1.5 text-ink-secondary transition-colors hover:border-accent/50 hover:text-accent disabled:cursor-not-allowed disabled:opacity-35"
                  >
                    <ArrowDown className="h-3.5 w-3.5" strokeWidth={1.5} />
                  </button>
                </div>

                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => onEditProject(project)}
                    disabled={isSyncing || !isConfigured}
                    className="inline-flex items-center gap-1.5 border border-[var(--border-subtle)] bg-canvas px-3 py-1.5 font-mono text-[10px] uppercase tracking-[0.14em] text-ink-primary transition-colors hover:border-accent/50 hover:text-accent disabled:cursor-not-allowed disabled:opacity-45"
                  >
                    <Pencil className="h-3.5 w-3.5" strokeWidth={1.5} />
                    <span>Edit</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => onDeleteProject(project)}
                    disabled={isSyncing || !isConfigured}
                    className="inline-flex items-center gap-1.5 border border-[var(--border-subtle)] bg-canvas px-3 py-1.5 font-mono text-[10px] uppercase tracking-[0.14em] text-red-600 transition-colors hover:border-red-500/50 dark:text-red-400 disabled:cursor-not-allowed disabled:opacity-45"
                  >
                    <Trash2 className="h-3.5 w-3.5" strokeWidth={1.5} />
                    <span>Delete</span>
                  </button>
                </div>
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
};
