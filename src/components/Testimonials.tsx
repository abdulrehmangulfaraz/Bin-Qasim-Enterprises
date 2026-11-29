import { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import CurvedDivider from './CurvedDivider';
import { SectionTitle } from './EditorialMotion';

const TESTIMONIALS = [
  {
    id: 1,
    name: 'Shehzada Waseem',
    position: 'Property Developer',
    company: 'An-Naffy Enterprises',
    text: 'Bin Qasim Enterprises delivered our residential complex project with exceptional quality and professionalism. Their attention to detail and commitment to deadlines is remarkable.',
  },
  {
    id: 2,
    name: 'Khliq-o-Zaman',
    position: 'Business Owner',
    company: 'KKB Pvt Ltd',
    text: 'Working with Bin Qasim for our office building was a fantastic experience. They managed the entire project seamlessly and delivered beyond our expectations.',
  },
  {
    id: 3,
    name: 'Maqsood Ahmad',
    position: 'Property Developer',
    company: 'Tahir Builders',
    text: 'The industrial facility they built for us is outstanding. The quality of construction and their project management skills are top-notch. Highly recommended.',
  },
  {
    id: 4,
    name: 'Fatima Sheikh',
    position: 'Homeowner',
    company: 'Private Client',
    text: 'Our dream home became a reality thanks to their team. They were professional, responsive, and delivered exactly what we envisioned for our family.',
  },
];

const CYCLE_DURATION_MS = 6000;

const Testimonials = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [progress, setProgress] = useState(0);

  const elapsedRef = useRef(0);
  const lastTimeRef = useRef<number | null>(null);

  useEffect(() => {
    let rafId = 0;

    const tick = (timestamp: number) => {
      if (lastTimeRef.current === null) {
        lastTimeRef.current = timestamp;
      }

      const delta = timestamp - lastTimeRef.current;
      lastTimeRef.current = timestamp;

      if (!isPaused) {
        elapsedRef.current += delta;
        if (elapsedRef.current >= CYCLE_DURATION_MS) {
          elapsedRef.current = 0;
          setCurrentIndex((prev) => (prev + 1) % TESTIMONIALS.length);
          setProgress(0);
        } else {
          setProgress((elapsedRef.current / CYCLE_DURATION_MS) * 100);
        }
      }

      rafId = window.requestAnimationFrame(tick);
    };

    rafId = window.requestAnimationFrame(tick);
    return () => {
      window.cancelAnimationFrame(rafId);
      lastTimeRef.current = null;
    };
  }, [isPaused]);

  const handleSelect = (index: number) => {
    elapsedRef.current = 0;
    lastTimeRef.current = null;
    setProgress(0);
    setCurrentIndex(index);
  };

  const activeItem = TESTIMONIALS[currentIndex];

  return (
    <section id="testimonials" className="bg-canvas relative pt-10 lg:pt-16">
      {/* ================================================================
          MOBILE & TABLET TESTIMONIALS (< 1024px)
          ================================================================ */}
      <div className="lg:hidden py-10 px-5">
        <SectionTitle
          indexLabel="04 — Client Voices"
          title="Enduring"
          accentText="Relationships"
        />

        <div className="mt-7 rounded-2xl bg-tonal/70 border border-[var(--border-subtle)] overflow-hidden">
          <div className="h-[3px] w-full bg-[var(--border-subtle)]">
            <div
              className="h-full bg-accent transition-[width] duration-75 ease-linear"
              style={{ width: `${progress}%` }}
            />
          </div>

          <div className="p-6">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeItem.id}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.28 }}
              >
                <blockquote className="font-sans text-[1.05rem] leading-[1.6] font-normal text-ink-primary">
                  &ldquo;{activeItem.text}&rdquo;
                </blockquote>

                <div className="mt-5 pt-4 border-t border-[var(--border-subtle)]">
                  <div className="font-display text-[1.0625rem] font-semibold tracking-[-0.015em] text-ink-primary">
                    {activeItem.name}
                  </div>
                  <div className="font-mono text-[10px] uppercase tracking-[0.16em] text-accent mt-0.5">
                    {activeItem.position} · {activeItem.company}
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>

        <div
          role="tablist"
          aria-label="Select client testimonial"
          className="mt-4 flex gap-2 overflow-x-auto no-scrollbar pb-1"
        >
          {TESTIMONIALS.map((item, idx) => {
            const isSelected = idx === currentIndex;
            return (
              <button
                key={item.id}
                type="button"
                role="tab"
                aria-selected={isSelected}
                onClick={() => handleSelect(idx)}
                className={`shrink-0 min-h-[44px] px-4 py-2 rounded-full font-sans text-[13px] font-medium tracking-[0.01em] border transition-all duration-200 active:scale-[0.98] ${
                  isSelected
                    ? 'bg-accent border-accent text-[#F6F3EE]'
                    : 'bg-tonal/40 border-[var(--border-subtle)] text-ink-secondary'
                }`}
              >
                {item.name}
              </button>
            );
          })}
        </div>
      </div>

      {/* ================================================================
          DESKTOP TESTIMONIALS (>= 1024px)
          ================================================================ */}
      <div className="hidden lg:block container mx-auto px-8 pb-24">
        <SectionTitle
          indexLabel="04 — Client Voices"
          title="Enduring"
          accentText="Relationships"
          align="center"
        />

        <div
          className="mt-12 max-w-4xl mx-auto text-center"
          onMouseEnter={() => setIsPaused(true)}
          onMouseLeave={() => setIsPaused(false)}
          onFocusCapture={() => setIsPaused(true)}
          onBlurCapture={() => setIsPaused(false)}
        >
          <div className="flex justify-center mb-5" aria-hidden="true">
            <svg
              width="48"
              height="35"
              viewBox="0 0 52 38"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              className="text-accent/70"
            >
              <path
                d="M14.8 38C6.6 38 1 32.1 1 23.4C1 12.2 8.9 3.6 20.6 0L22.5 4.2C14.8 7.1 11.4 12.2 11.1 18.1C12.2 17.7 13.5 17.5 14.9 17.5C20.5 17.5 24.4 21.4 24.4 27.1C24.4 33.4 20.3 38 14.8 38ZM41.5 38C33.3 38 27.7 32.1 27.7 23.4C27.7 12.2 35.6 3.6 47.3 0L49.2 4.2C41.5 7.1 38.1 12.2 37.8 18.1C38.9 17.7 40.2 17.5 41.6 17.5C47.2 17.5 51.1 21.4 51.1 27.1C51.1 33.4 47 38 41.5 38Z"
                fill="currentColor"
              />
            </svg>
          </div>

          <div className="min-h-[180px] flex items-center justify-center">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeItem.id}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -12 }}
                transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
              >
                <blockquote className="font-display font-medium text-[1.65rem] xl:text-[1.85rem] leading-[1.45] tracking-[-0.015em] text-ink-primary max-w-[54ch] mx-auto">
                  &ldquo;{activeItem.text}&rdquo;
                </blockquote>

                <div className="mt-7">
                  <div className="font-display text-[1.2rem] font-semibold tracking-[-0.02em] text-ink-primary">
                    {activeItem.name}
                  </div>
                  <div className="font-mono text-[10px] uppercase tracking-[0.16em] text-accent mt-1">
                    {activeItem.position} · {activeItem.company}
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

          <div className="mt-8 max-w-md mx-auto h-px bg-[var(--border-subtle)] overflow-hidden">
            <div
              className="h-[2px] bg-accent transition-[width] duration-75 ease-linear"
              style={{ width: `${progress}%` }}
            />
          </div>

          <div
            role="tablist"
            aria-label="Select client testimonial"
            className="mt-7 flex flex-wrap items-center justify-center gap-10"
          >
            {TESTIMONIALS.map((item, idx) => {
              const isSelected = idx === currentIndex;
              return (
                <button
                  key={item.id}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => handleSelect(idx)}
                  className="relative pb-2 text-left transition-colors"
                >
                  <span
                    className={`font-display text-[15px] tracking-[-0.01em] transition-colors ${
                      isSelected
                        ? 'text-ink-primary font-semibold'
                        : 'text-ink-secondary font-medium hover:text-ink-primary'
                    }`}
                  >
                    {item.name}
                  </span>
                  {isSelected && (
                    <motion.span
                      layoutId="testimonialUnderline"
                      transition={{ type: 'spring', stiffness: 360, damping: 32 }}
                      className="absolute left-0 right-0 bottom-0 h-[2px] bg-accent"
                    />
                  )}
                </button>
              );
            })}
          </div>
        </div>
      </div>

      <CurvedDivider variant="arch" fillClassName="fill-tonal" />
    </section>
  );
};

export default Testimonials;
