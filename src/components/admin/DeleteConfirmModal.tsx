import React, { useEffect } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { AlertTriangle, Loader2, Trash2, X } from 'lucide-react';
import { Project } from '../../types/project';

interface DeleteConfirmModalProps {
  project: Project | null;
  isDeleting: boolean;
  onCancel: () => void;
  onConfirm: () => Promise<void>;
}

export const DeleteConfirmModal: React.FC<DeleteConfirmModalProps> = ({
  project,
  isDeleting,
  onCancel,
  onConfirm,
}) => {
  useEffect(() => {
    if (!project) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape' && !isDeleting) {
        onCancel();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [project, isDeleting, onCancel]);

  const localAssetCount = project
    ? project.images.filter((img) => img.startsWith('/uploads/projects/')).length
    : 0;

  return (
    <AnimatePresence>
      {project && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.18 }}
          className="fixed inset-0 z-40 flex items-center justify-center bg-black/60 p-4 backdrop-blur-sm"
          onClick={() => {
            if (!isDeleting) onCancel();
          }}
        >
          <motion.div
            initial={{ opacity: 0, y: 14, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 8, scale: 0.98 }}
            transition={{ duration: 0.2 }}
            onClick={(event) => event.stopPropagation()}
            role="alertdialog"
            aria-modal="true"
            aria-labelledby="delete-project-title"
            className="w-full max-w-md border border-[var(--border-subtle)] bg-canvas shadow-2xl"
          >
            <div className="flex items-start justify-between gap-4 border-b border-[var(--border-subtle)] bg-tonal/45 px-6 py-4">
              <div className="flex items-center gap-3">
                <div className="flex h-9 w-9 shrink-0 items-center justify-center border border-red-500/30 bg-red-500/10 text-red-600 dark:text-red-400">
                  <AlertTriangle className="h-4 w-4" strokeWidth={1.5} />
                </div>
                <div>
                  <span className="block font-mono text-[10px] uppercase tracking-[0.2em] text-red-600 dark:text-red-400">
                    CONFIRM DELETION
                  </span>
                  <h2
                    id="delete-project-title"
                    className="font-display text-lg font-semibold text-ink-primary"
                  >
                    Remove Portfolio Entry?
                  </h2>
                </div>
              </div>

              <button
                type="button"
                onClick={onCancel}
                disabled={isDeleting}
                aria-label="Close confirmation dialog"
                className="p-1 text-ink-secondary hover:text-ink-primary disabled:opacity-45"
              >
                <X className="h-4 w-4" strokeWidth={1.5} />
              </button>
            </div>

            <div className="space-y-3 px-6 py-5">
              <p className="font-sans text-sm leading-relaxed text-ink-primary">
                You are about to remove{' '}
                <strong className="font-semibold">{project.title}</strong> (ID #{project.id},{' '}
                {project.category}) from <code className="font-mono text-xs">public/projects.json</code>.
              </p>

              {localAssetCount > 0 && (
                <p className="border border-[var(--border-subtle)] bg-tonal/45 px-3.5 py-2.5 font-sans text-xs leading-relaxed text-ink-secondary">
                  Up to {localAssetCount} uploaded asset
                  {localAssetCount === 1 ? '' : 's'} under{' '}
                  <code className="font-mono text-[11px]">/uploads/projects/</code> not
                  referenced by remaining projects will also be deleted from the repository in the same commit.
                </p>
              )}
            </div>

            <div className="flex items-center justify-end gap-3 border-t border-[var(--border-subtle)] bg-tonal/35 px-6 py-4">
              <button
                type="button"
                onClick={onCancel}
                disabled={isDeleting}
                className="border border-[var(--border-subtle)] bg-canvas px-4 py-2 font-mono text-[11px] uppercase tracking-[0.14em] text-ink-primary transition-colors hover:border-accent/40 disabled:cursor-not-allowed disabled:opacity-45"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={() => void onConfirm()}
                disabled={isDeleting}
                className="inline-flex items-center gap-2 bg-red-700 px-4 py-2 font-mono text-[11px] uppercase tracking-[0.14em] text-white transition-colors hover:bg-red-800 disabled:cursor-not-allowed disabled:opacity-55"
              >
                {isDeleting ? (
                  <Loader2 className="h-3.5 w-3.5 animate-spin" strokeWidth={1.5} />
                ) : (
                  <Trash2 className="h-3.5 w-3.5" strokeWidth={1.5} />
                )}
                <span>{isDeleting ? 'Deleting...' : 'Delete Project'}</span>
              </button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
