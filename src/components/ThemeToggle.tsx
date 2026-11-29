import { motion, AnimatePresence } from 'framer-motion';
import { Sun, Moon } from 'lucide-react';
import { useTheme } from '../context/theme-context';

interface ThemeToggleProps {
  className?: string;
}

const ThemeToggle = ({ className = '' }: ThemeToggleProps) => {
  const { theme, toggleTheme } = useTheme();
  const isDark = theme === 'dark';

  return (
    <button
      type="button"
      onClick={toggleTheme}
      aria-label={isDark ? 'Switch to Light Travertine theme' : 'Switch to Dark Basalt theme'}
      title={isDark ? 'Switch to Light Travertine' : 'Switch to Dark Basalt'}
      className={`relative inline-flex items-center justify-center gap-2 min-w-[44px] min-h-[44px] lg:min-w-0 lg:min-h-0 px-3 py-1.5 rounded-full border border-[var(--border-subtle)] bg-tonal/70 hover:border-accent/60 text-ink-primary transition-all duration-200 active:scale-[0.98] ${className}`}
    >
      <span className="relative w-4 h-4 flex items-center justify-center">
        <AnimatePresence mode="wait" initial={false}>
          {isDark ? (
            <motion.span
              key="moon"
              initial={{ rotate: -60, opacity: 0, scale: 0.7 }}
              animate={{ rotate: 0, opacity: 1, scale: 1 }}
              exit={{ rotate: 60, opacity: 0, scale: 0.7 }}
              transition={{ duration: 0.22 }}
              className="text-accent"
            >
              <Moon size={15} strokeWidth={1.5} />
            </motion.span>
          ) : (
            <motion.span
              key="sun"
              initial={{ rotate: 60, opacity: 0, scale: 0.7 }}
              animate={{ rotate: 0, opacity: 1, scale: 1 }}
              exit={{ rotate: -60, opacity: 0, scale: 0.7 }}
              transition={{ duration: 0.22 }}
              className="text-accent"
            >
              <Sun size={15} strokeWidth={1.5} />
            </motion.span>
          )}
        </AnimatePresence>
      </span>
      <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-ink-secondary hidden xl:inline">
        {isDark ? 'Basalt' : 'Travertine'}
      </span>
    </button>
  );
};

export default ThemeToggle;
