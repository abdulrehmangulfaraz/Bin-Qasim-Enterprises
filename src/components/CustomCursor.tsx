import { useEffect, useState } from 'react';
import { motion, useMotionValue, useSpring, AnimatePresence } from 'framer-motion';

const CustomCursor = () => {
  const [enabled, setEnabled] = useState(false);
  const [visible, setVisible] = useState(false);
  const [label, setLabel] = useState<string | null>(null);

  const rawX = useMotionValue(-100);
  const rawY = useMotionValue(-100);

  const springX = useSpring(rawX, { stiffness: 420, damping: 36, mass: 0.4 });
  const springY = useSpring(rawY, { stiffness: 420, damping: 36, mass: 0.4 });

  useEffect(() => {
    const desktopQuery = window.matchMedia('(min-width: 1024px)');
    const pointerFineQuery = window.matchMedia('(pointer: fine)');
    const pointerCoarseQuery = window.matchMedia('(pointer: coarse)');
    const motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');

    const evaluate = () => {
      setEnabled(
        desktopQuery.matches &&
          pointerFineQuery.matches &&
          !pointerCoarseQuery.matches &&
          !motionQuery.matches
      );
    };

    evaluate();
    desktopQuery.addEventListener('change', evaluate);
    pointerFineQuery.addEventListener('change', evaluate);
    pointerCoarseQuery.addEventListener('change', evaluate);
    motionQuery.addEventListener('change', evaluate);

    return () => {
      desktopQuery.removeEventListener('change', evaluate);
      pointerFineQuery.removeEventListener('change', evaluate);
      pointerCoarseQuery.removeEventListener('change', evaluate);
      motionQuery.removeEventListener('change', evaluate);
    };
  }, []);

  useEffect(() => {
    if (!enabled) return;

    const handleMove = (event: MouseEvent) => {
      rawX.set(event.clientX);
      rawY.set(event.clientY);
      setVisible(true);

      const target = event.target as HTMLElement | null;
      const cursorTarget = target?.closest<HTMLElement>('[data-cursor]');
      setLabel(cursorTarget?.dataset.cursor ?? null);
    };

    const handleLeave = () => {
      setVisible(false);
      setLabel(null);
    };

    window.addEventListener('mousemove', handleMove, { passive: true });
    document.addEventListener('mouseleave', handleLeave);

    return () => {
      window.removeEventListener('mousemove', handleMove);
      document.removeEventListener('mouseleave', handleLeave);
    };
  }, [enabled, rawX, rawY]);

  if (!enabled || !visible) {
    return null;
  }

  return (
    <motion.div
      aria-hidden="true"
      style={{
        x: springX,
        y: springY,
        translateX: '-50%',
        translateY: '-50%',
      }}
      className="fixed top-0 left-0 z-[100] pointer-events-none select-none hidden lg:block"
    >
      <AnimatePresence mode="wait">
        {label ? (
          <motion.div
            key={label}
            initial={{ scale: 0.65, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.65, opacity: 0 }}
            transition={{ duration: 0.18 }}
            className="px-4 py-1.5 rounded-full bg-accent text-[#F6F3EE] font-mono text-[10px] font-medium uppercase tracking-[0.16em] shadow-md"
          >
            {label}
          </motion.div>
        ) : (
          <motion.div
            key="ring"
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.8, opacity: 0 }}
            transition={{ duration: 0.15 }}
            className="w-5 h-5 rounded-full border border-accent/70 flex items-center justify-center"
          >
            <span className="w-1 h-1 rounded-full bg-accent" />
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
};

export default CustomCursor;
