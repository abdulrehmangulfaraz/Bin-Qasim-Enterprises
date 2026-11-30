import React from 'react';
import { AlertTriangle, CheckCircle2, GitBranch, Loader2, ShieldAlert } from 'lucide-react';
import { PROJECT_CATEGORIES, Project, ProjectCategory } from '../../types/project';
import { SyncStatus } from '../../types/admin';

interface AdminKpiStripProps {
  projects: Project[];
  syncStatus: SyncStatus;
  branch?: string | null;
  lastSyncedAt?: string | null;
  syncError?: string | null;
}

export const AdminKpiStrip: React.FC<AdminKpiStripProps> = ({
  projects,
  syncStatus,
  branch,
  lastSyncedAt,
  syncError,
}) => {
  const categoryCount = (category: ProjectCategory): number =>
    projects.filter((project) => project.category === category).length;

  const renderSyncIndicator = () => {
    switch (syncStatus) {
      case 'loading':
        return {
          icon: <Loader2 className="h-4 w-4 animate-spin text-accent" strokeWidth={1.5} />,
          label: 'Fetching Repository',
          detail: 'Reading Git Tree (no-store)',
          toneClass: 'text-accent',
        };
      case 'syncing':
        return {
          icon: <Loader2 className="h-4 w-4 animate-spin text-accent" strokeWidth={1.5} />,
          label: 'Committing Changes',
          detail: 'Writing blobs & Git commit',
          toneClass: 'text-accent',
        };
      case 'synced':
        return {
          icon: <CheckCircle2 className="h-4 w-4 text-heritage dark:text-emerald-400" strokeWidth={1.5} />,
          label: `Synced (${branch || 'main'})`,
          detail: lastSyncedAt ? `Updated ${lastSyncedAt}` : 'Live GitHub tree verified',
          toneClass: 'text-heritage dark:text-emerald-400',
        };
      case 'unconfigured':
        return {
          icon: <ShieldAlert className="h-4 w-4 text-amber-600 dark:text-amber-400" strokeWidth={1.5} />,
          label: 'Read-Only Preview',
          detail: 'Set VITE_GITHUB_* env vars to publish',
          toneClass: 'text-amber-700 dark:text-amber-400',
        };
      case 'error':
        return {
          icon: <AlertTriangle className="h-4 w-4 text-red-600 dark:text-red-400" strokeWidth={1.5} />,
          label: 'Sync Attention Needed',
          detail: syncError || 'Failed to sync with GitHub',
          toneClass: 'text-red-600 dark:text-red-400',
        };
      default:
        return {
          icon: <GitBranch className="h-4 w-4 text-ink-secondary" strokeWidth={1.5} />,
          label: 'Standing By',
          detail: 'Ready to connect',
          toneClass: 'text-ink-secondary',
        };
    }
  };

  const syncInfo = renderSyncIndicator();

  return (
    <section aria-label="Portfolio overview metrics" className="mb-8">
      <div className="grid grid-cols-2 border border-[var(--border-subtle)] bg-tonal/45 sm:grid-cols-3 lg:grid-cols-6">
        <div className="border-b border-r border-[var(--border-subtle)] p-4 sm:p-5 lg:border-b-0">
          <span className="block font-mono text-[10px] uppercase tracking-[0.2em] text-ink-secondary">
            Total Works
          </span>
          <span className="mt-2 block font-display text-2xl font-bold tracking-tight text-ink-primary sm:text-3xl">
            {projects.length.toString().padStart(2, '0')}
          </span>
        </div>

        {PROJECT_CATEGORIES.map((category) => (
          <div
            key={category}
            className="border-b border-r border-[var(--border-subtle)] p-4 sm:p-5 lg:border-b-0"
          >
            <span className="block font-mono text-[10px] uppercase tracking-[0.2em] text-ink-secondary">
              {category}
            </span>
            <span className="mt-2 block font-display text-2xl font-semibold tracking-tight text-ink-primary sm:text-3xl">
              {categoryCount(category).toString().padStart(2, '0')}
            </span>
          </div>
        ))}

        <div className="col-span-2 flex flex-col justify-between p-4 sm:col-span-1 sm:p-5">
          <div className="flex items-center justify-between gap-2">
            <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-ink-secondary">
              Repo Sync
            </span>
            {syncInfo.icon}
          </div>
          <div className="mt-2 min-w-0">
            <span className={`block truncate font-display text-sm font-semibold ${syncInfo.toneClass}`}>
              {syncInfo.label}
            </span>
            <span
              title={syncInfo.detail}
              className="mt-0.5 block truncate font-sans text-xs text-ink-secondary"
            >
              {syncInfo.detail}
            </span>
          </div>
        </div>
      </div>
    </section>
  );
};
