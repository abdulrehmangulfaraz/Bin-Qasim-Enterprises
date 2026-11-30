import React from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { AlertCircle, CheckCircle2, Info, X } from 'lucide-react';
import { AdminToastItem } from '../../types/admin';

interface AdminToastProps {
  toasts: AdminToastItem[];
  onDismiss: (id: string) => void;
}

export const AdminToast: React.FC<AdminToastProps> = ({ toasts, onDismiss }) => {
  const renderIcon = (tone: AdminToastItem['tone']) => {
    switch (tone) {
      case 'success':
        return (
          <CheckCircle2
            className="mt-0.5 h-4 w-4 shrink-0 text-heritage dark:text-emerald-400"
            strokeWidth={1.5}
          />
        );
      case 'error':
        return (
          <AlertCircle
            className="mt-0.5 h-4 w-4 shrink-0 text-red-600 dark:text-red-400"
            strokeWidth={1.5}
          />
        );
      default:
        return (
          <Info className="mt-0.5 h-4 w-4 shrink-0 text-accent" strokeWidth={1.5} />
        );
    }
  };

  return (
    <div
      aria-live="polite"
      className="pointer-events-none fixed bottom-5 right-5 z-50 flex w-[calc(100vw-2.5rem)] max-w-sm flex-col gap-2.5"
    >
      <AnimatePresence initial={false}>
        {toasts.map((toast) => (
          <motion.div
            key={toast.id}
            initial={{ opacity: 0, y: 16, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 8, scale: 0.98 }}
            transition={{ duration: 0.2 }}
            className="pointer-events-auto flex items-start gap-3 border border-[var(--border-subtle)] bg-canvas/95 p-4 shadow-xl backdrop-blur-md"
          >
            {renderIcon(toast.tone)}
            <div className="min-w-0 flex-1">
              <p className="font-display text-sm font-semibold text-ink-primary">
                {toast.title}
              </p>
              {toast.detail && (
                <p className="mt-1 break-words font-sans text-xs leading-relaxed text-ink-secondary">
                  {toast.detail}
                </p>
              )}
            </div>
            <button
              type="button"
              onClick={() => onDismiss(toast.id)}
              aria-label="Dismiss notification"
              className="rounded p-1 text-ink-secondary transition-colors hover:text-ink-primary"
            >
              <X className="h-3.5 w-3.5" strokeWidth={1.5} />
            </button>
          </motion.div>
        ))}
      </AnimatePresence>
    </div>
  );
};
