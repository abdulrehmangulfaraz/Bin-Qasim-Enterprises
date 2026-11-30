import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/auth-context';
import {
  PROJECT_CATEGORIES,
  Project,
  ProjectCategory,
} from '../types/project';
import { AdminToastItem, SyncStatus } from '../types/admin';
import {
  OrderedImageItem,
  ProjectFormValues,
  commitProjectChanges,
  fetchProjectsFromRepo,
  isGitHubCmsConfigured,
  parseProjectsJson,
} from '../services/githubCms';
import { revokeProcessedImageUrl } from '../utils/imageProcessor';
import { AdminTopBar } from '../components/admin/AdminTopBar';
import { AdminKpiStrip } from '../components/admin/AdminKpiStrip';
import { AdminToolbar } from '../components/admin/AdminToolbar';
import { AdminProjectList } from '../components/admin/AdminProjectList';
import { AdminProjectFormModal } from '../components/admin/AdminProjectFormModal';
import { DeleteConfirmModal } from '../components/admin/DeleteConfirmModal';
import { AdminToast } from '../components/admin/AdminToast';

interface FormModalState {
  isOpen: boolean;
  mode: 'create' | 'edit';
  project: Project | null;
}

function formatCurrentTime(): string {
  return new Date().toLocaleTimeString([], {
    hour: '2-digit',
    minute: '2-digit',
  });
}

export const Admin: React.FC = () => {
  const { logout } = useAuth();
  const navigate = useNavigate();

  const isConfigured = isGitHubCmsConfigured();

  const [projects, setProjects] = useState<Project[]>([]);
  const [syncStatus, setSyncStatus] = useState<SyncStatus>(
    isConfigured ? 'loading' : 'unconfigured'
  );
  const [branch, setBranch] = useState<string | null>(null);
  const [lastSyncedAt, setLastSyncedAt] = useState<string | null>(null);
  const [syncError, setSyncError] = useState<string | null>(null);

  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<ProjectCategory | 'All'>('All');

  const [formModal, setFormModal] = useState<FormModalState>({
    isOpen: false,
    mode: 'create',
    project: null,
  });
  const [deleteTarget, setDeleteTarget] = useState<Project | null>(null);
  const [toasts, setToasts] = useState<AdminToastItem[]>([]);
  const [localPreviewMap, setLocalPreviewMap] = useState<Record<string, string>>({});

  const localPreviewMapRef = useRef<Record<string, string>>({});
  const toastTimersRef = useRef<Set<number>>(new Set());
  const hasShownUnconfiguredNoticeRef = useRef(false);

  useEffect(() => {
    localPreviewMapRef.current = localPreviewMap;
  }, [localPreviewMap]);

  useEffect(() => {
    const timers = toastTimersRef.current;
    return () => {
      for (const timerId of timers) {
        window.clearTimeout(timerId);
      }
      timers.clear();

      for (const previewUrl of Object.values(localPreviewMapRef.current)) {
        revokeProcessedImageUrl(previewUrl);
      }
    };
  }, []);

  const dismissToast = useCallback((id: string) => {
    setToasts((prev) => prev.filter((item) => item.id !== id));
  }, []);

  const pushToast = useCallback(
    (toast: Omit<AdminToastItem, 'id'>) => {
      const id = `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`;
      setToasts((prev) => [...prev.slice(-3), { ...toast, id }]);

      const timerId = window.setTimeout(() => {
        setToasts((prev) => prev.filter((item) => item.id !== id));
        toastTimersRef.current.delete(timerId);
      }, 5500);

      toastTimersRef.current.add(timerId);
    },
    []
  );

  const cleanupDeletedPreviewUrls = useCallback((deletedRepoPaths: string[]) => {
    if (deletedRepoPaths.length === 0) return;

    setLocalPreviewMap((prev) => {
      let changed = false;
      const next = { ...prev };

      for (const repoPath of deletedRepoPaths) {
        const publicPath = repoPath.startsWith('public/')
          ? repoPath.slice('public'.length)
          : repoPath;

        if (next[publicPath]) {
          revokeProcessedImageUrl(next[publicPath]);
          delete next[publicPath];
          changed = true;
        }
      }

      return changed ? next : prev;
    });
  }, []);

  const loadProjects = useCallback(
    async (options?: { notifyOnSuccess?: boolean }) => {
      if (!isConfigured) {
        setSyncStatus('unconfigured');
        try {
          const response = await fetch('/projects.json', { cache: 'no-store' });
          if (response.ok) {
            const rawText = await response.text();
            setProjects(parseProjectsJson(rawText));
          }
        } catch {
          // Non-fatal fallback
        }

        if (!hasShownUnconfiguredNoticeRef.current) {
          hasShownUnconfiguredNoticeRef.current = true;
          pushToast({
            tone: 'info',
            title: 'GitHub Write Credentials Missing',
            detail:
              'Showing read-only local data. Configure VITE_GITHUB_TOKEN, VITE_GITHUB_OWNER, and VITE_GITHUB_REPO to publish.',
          });
        }
        return;
      }

      setSyncStatus('loading');
      setSyncError(null);

      try {
        const result = await fetchProjectsFromRepo();
        setProjects(result.projects);
        setBranch(result.branch);
        setLastSyncedAt(formatCurrentTime());
        setSyncStatus('synced');

        if (options?.notifyOnSuccess) {
          pushToast({
            tone: 'success',
            title: 'Repository Refreshed',
            detail: `Loaded ${result.projects.length} projects from ${result.owner}/${result.repo} (${result.branch}).`,
          });
        }
      } catch (error) {
        const message =
          error instanceof Error ? error.message : 'Unable to fetch projects from GitHub.';
        setSyncStatus('error');
        setSyncError(message);
        pushToast({
          tone: 'error',
          title: 'Repository Sync Failed',
          detail: message,
        });
      }
    },
    [isConfigured, pushToast]
  );

  useEffect(() => {
    void loadProjects();
  }, [loadProjects]);

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  const categoryCounts = useMemo<Record<ProjectCategory | 'All', number>>(() => {
    const counts: Record<ProjectCategory | 'All', number> = {
      All: projects.length,
      Residential: 0,
      Commercial: 0,
      Industrial: 0,
      Renovation: 0,
    };

    for (const project of projects) {
      if (PROJECT_CATEGORIES.includes(project.category)) {
        counts[project.category] += 1;
      }
    }

    return counts;
  }, [projects]);

  const filteredProjects = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();

    return projects.filter((project) => {
      if (selectedCategory !== 'All' && project.category !== selectedCategory) {
        return false;
      }
      if (!query) return true;

      return (
        project.title.toLowerCase().includes(query) ||
        project.location.toLowerCase().includes(query) ||
        project.value.toLowerCase().includes(query) ||
        project.duration.toLowerCase().includes(query) ||
        project.category.toLowerCase().includes(query) ||
        project.description.toLowerCase().includes(query) ||
        `#${project.id}`.includes(query)
      );
    });
  }, [projects, selectedCategory, searchQuery]);

  const isFiltered = selectedCategory !== 'All' || searchQuery.trim().length > 0;
  const isSyncing = syncStatus === 'syncing';
  const isLoading = syncStatus === 'loading';

  const suggestedProjectId = useMemo(() => {
    if (projects.length === 0) return 1;
    return Math.max(...projects.map((p) => p.id)) + 1;
  }, [projects]);

  const handleOpenCreateModal = () => {
    setFormModal({
      isOpen: true,
      mode: 'create',
      project: null,
    });
  };

  const handleOpenEditModal = (project: Project) => {
    setFormModal({
      isOpen: true,
      mode: 'edit',
      project,
    });
  };

  const handleCloseFormModal = () => {
    if (isSyncing) return;
    setFormModal((prev) => ({ ...prev, isOpen: false }));
  };

  const handleFormSubmit = async (
    values: ProjectFormValues,
    images: OrderedImageItem[]
  ) => {
    setSyncStatus('syncing');
    setSyncError(null);

    try {
      const result =
        formModal.mode === 'edit' && formModal.project
          ? await commitProjectChanges({
              type: 'update',
              projectId: formModal.project.id,
              form: values,
              images,
            })
          : await commitProjectChanges({
              type: 'create',
              form: values,
              images,
            });

      setProjects(result.projects);
      setBranch(result.branch);
      setLastSyncedAt(formatCurrentTime());
      setSyncStatus('synced');

      if (Object.keys(result.createdImagePaths).length > 0) {
        setLocalPreviewMap((prev) => ({
          ...prev,
          ...result.createdImagePaths,
        }));
      }
      cleanupDeletedPreviewUrls(result.deletedFiles);

      setFormModal((prev) => ({ ...prev, isOpen: false }));

      const shortSha = result.commitSha.slice(0, 7);
      const cleanupDetail =
        result.deletedFiles.length > 0
          ? ` Cleaned ${result.deletedFiles.length} unused asset(s).`
          : '';

      pushToast({
        tone: 'success',
        title:
          formModal.mode === 'edit' ? 'Project Updated' : 'Project Published',
        detail: `Commit ${shortSha} on ${result.branch}.${cleanupDetail}`,
      });
    } catch (error) {
      const message =
        error instanceof Error ? error.message : 'Failed to commit project changes.';
      setSyncStatus('error');
      setSyncError(message);
      pushToast({
        tone: 'error',
        title: 'Commit Failed',
        detail: message,
      });
      throw error;
    }
  };

  const handleConfirmDelete = async () => {
    if (!deleteTarget) return;

    const target = deleteTarget;
    setSyncStatus('syncing');
    setSyncError(null);

    try {
      const result = await commitProjectChanges({
        type: 'delete',
        projectId: target.id,
      });

      setProjects(result.projects);
      setBranch(result.branch);
      setLastSyncedAt(formatCurrentTime());
      setSyncStatus('synced');
      cleanupDeletedPreviewUrls(result.deletedFiles);
      setDeleteTarget(null);

      const shortSha = result.commitSha.slice(0, 7);
      const cleanupDetail =
        result.deletedFiles.length > 0
          ? ` Removed ${result.deletedFiles.length} orphaned image(s).`
          : '';

      pushToast({
        tone: 'success',
        title: `Deleted "${target.title}"`,
        detail: `Commit ${shortSha} on ${result.branch}.${cleanupDetail}`,
      });
    } catch (error) {
      const message =
        error instanceof Error ? error.message : 'Failed to delete project.';
      setSyncStatus('error');
      setSyncError(message);
      pushToast({
        tone: 'error',
        title: 'Delete Failed',
        detail: message,
      });
    }
  };

  const handleMoveProject = async (projectId: number, direction: 'up' | 'down') => {
    if (isFiltered || isSyncing || !isConfigured) return;

    const currentIndex = projects.findIndex((p) => p.id === projectId);
    if (currentIndex === -1) return;

    const targetIndex = direction === 'up' ? currentIndex - 1 : currentIndex + 1;
    if (targetIndex < 0 || targetIndex >= projects.length) return;

    const reordered = [...projects];
    const moved = reordered[currentIndex];
    reordered[currentIndex] = reordered[targetIndex];
    reordered[targetIndex] = moved;

    setSyncStatus('syncing');
    setSyncError(null);

    try {
      const result = await commitProjectChanges({
        type: 'reorder',
        orderedIds: reordered.map((p) => p.id),
      });

      setProjects(result.projects);
      setBranch(result.branch);
      setLastSyncedAt(formatCurrentTime());
      setSyncStatus('synced');

      pushToast({
        tone: 'success',
        title: 'Portfolio Order Updated',
        detail: `Commit ${result.commitSha.slice(0, 7)} synced to ${result.branch}.`,
      });
    } catch (error) {
      const message =
        error instanceof Error ? error.message : 'Failed to update portfolio order.';
      setSyncStatus('error');
      setSyncError(message);
      pushToast({
        tone: 'error',
        title: 'Reorder Failed',
        detail: message,
      });
    }
  };

  return (
    <div className="min-h-screen bg-canvas bg-drafting-grid text-ink-primary transition-colors duration-300">
      <AdminTopBar onLogout={handleLogout} />

      <main className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8 lg:py-10">
        <div className="mb-8 flex flex-col gap-2 border-b border-[var(--border-subtle)] pb-6 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <span className="block font-mono text-[10px] uppercase tracking-[0.26em] text-accent">
              ADMINISTRATION // BIN QASIM ENTERPRISES
            </span>
            <h1 className="mt-2 font-display text-3xl font-semibold tracking-tight text-ink-primary sm:text-4xl">
              Portfolio &amp; Asset Ledger
            </h1>
          </div>

          <p className="max-w-md font-sans text-xs leading-relaxed text-ink-secondary sm:text-right sm:text-sm">
            Create, edit, reorder, or remove showcase projects. Images are compressed in-browser and committed atomically to GitHub.
          </p>
        </div>

        <AdminKpiStrip
          projects={projects}
          syncStatus={syncStatus}
          branch={branch}
          lastSyncedAt={lastSyncedAt}
          syncError={syncError}
        />

        <AdminToolbar
          searchQuery={searchQuery}
          onSearchChange={setSearchQuery}
          selectedCategory={selectedCategory}
          onCategoryChange={setSelectedCategory}
          categoryCounts={categoryCounts}
          isLoading={isLoading}
          isSyncing={isSyncing}
          isConfigured={isConfigured}
          onRefresh={() => void loadProjects({ notifyOnSuccess: true })}
          onCreateNew={handleOpenCreateModal}
        />

        <AdminProjectList
          projects={filteredProjects}
          totalProjectCount={projects.length}
          localPreviewMap={localPreviewMap}
          isLoading={isLoading}
          isSyncing={isSyncing}
          isConfigured={isConfigured}
          isFiltered={isFiltered}
          onMoveProject={(id, dir) => void handleMoveProject(id, dir)}
          onEditProject={handleOpenEditModal}
          onDeleteProject={(project) => setDeleteTarget(project)}
          onClearFilters={() => {
            setSearchQuery('');
            setSelectedCategory('All');
          }}
          onCreateNew={handleOpenCreateModal}
        />
      </main>

      <AdminProjectFormModal
        isOpen={formModal.isOpen}
        mode={formModal.mode}
        initialProject={formModal.project}
        suggestedProjectId={suggestedProjectId}
        localPreviewMap={localPreviewMap}
        isSubmitting={isSyncing}
        onClose={handleCloseFormModal}
        onSubmit={handleFormSubmit}
      />

      <DeleteConfirmModal
        project={deleteTarget}
        isDeleting={isSyncing}
        onCancel={() => {
          if (!isSyncing) setDeleteTarget(null);
        }}
        onConfirm={handleConfirmDelete}
      />

      <AdminToast toasts={toasts} onDismiss={dismissToast} />
    </div>
  );
};

export default Admin;
