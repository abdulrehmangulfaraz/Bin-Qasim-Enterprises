import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { X, ChevronLeft, ChevronRight, ArrowRight } from 'lucide-react';
import type { Project } from '../types/project';
import { getLenis, scrollToSection } from '../lib/scroll';

interface ProjectModalProps {
  project: Project | null;
  onClose: () => void;
}

const ProjectModal = ({ project, onClose }: ProjectModalProps) => {
  const [imageIndex, setImageIndex] = useState(0);
  const imageCount = project ? Math.max(project.images.length, 1) : 1;

  useEffect(() => {
    setImageIndex(0);
  }, [project?.id]);

  useEffect(() => {
    const lenis = getLenis();
    if (!project) return;

    document.body.style.overflow = 'hidden';
    lenis?.stop();

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      } else if (event.key === 'ArrowLeft' && imageCount > 1) {
        setImageIndex((prev) => (prev === 0 ? imageCount - 1 : prev - 1));
      } else if (event.key === 'ArrowRight' && imageCount > 1) {
        setImageIndex((prev) => (prev === imageCount - 1 ? 0 : prev + 1));
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = '';
      lenis?.start();
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [project, imageCount, onClose]);

  const handleCommission = () => {
    onClose();
    window.setTimeout(() => {
      scrollToSection('contact');
    }, 220);
  };

  return (
    <AnimatePresence>
      {project && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.25 }}
          onClick={onClose}
          role="dialog"
          aria-modal="true"
          aria-labelledby="case-study-title"
          className="fixed inset-0 z-50 flex items-end md:items-center justify-center md:p-6 bg-black/60 backdrop-blur-md"
        >
          <motion.div
            initial={{ y: 60, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: 40, opacity: 0 }}
            transition={{ type: 'spring', stiffness: 300, damping: 32 }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-5xl max-h-[92dvh] md:max-h-[94vh] overflow-y-auto bg-canvas text-ink-secondary rounded-t-[2rem] md:rounded-3xl border border-[var(--border-subtle)] shadow-2xl flex flex-col"
          >
            {/* Mobile Drag Handle Pill */}
            <div className="md:hidden pt-3 pb-1 flex justify-center shrink-0" aria-hidden="true">
              <span className="w-10 h-1 rounded-full bg-ink-secondary/30" />
            </div>

            {/* Sticky Editorial Header */}
            <div className="sticky top-0 z-20 flex items-center justify-between gap-4 px-5 md:px-10 py-3.5 md:py-5 bg-canvas/95 backdrop-blur-md border-b border-[var(--border-subtle)]">
              <div className="flex items-center gap-3 font-mono text-[10px] uppercase tracking-[0.16em]">
                <span className="text-accent">
                  Case Study // {String(project.id).padStart(2, '0')}
                </span>
                <span className="text-ink-secondary hidden sm:inline">
                  — {project.category}
                </span>
              </div>

              <button
                type="button"
                onClick={onClose}
                aria-label="Close case study"
                className="min-w-[44px] min-h-[44px] md:w-10 md:h-10 rounded-full border border-[var(--border-subtle)] text-ink-primary hover:border-accent hover:text-accent flex items-center justify-center transition-all duration-200 active:scale-[0.98]"
              >
                <X size={17} strokeWidth={1.5} />
              </button>
            </div>

            <div className="px-5 md:px-10 py-5 md:py-10 flex-1">
              {(() => {
                const images =
                  project.images.length > 0
                    ? project.images
                    : [
                        'https://images.pexels.com/photos/323780/pexels-photo-323780.jpeg?auto=compress&cs=tinysrgb&w=1200',
                      ];
                const safeIndex = imageIndex % images.length;

                return (
                  <div>
                    <div className="relative aspect-[16/10] md:aspect-[16/9] w-full rounded-2xl overflow-hidden bg-tonal">
                      <img
                        src={images[safeIndex]}
                        alt={`${project.title} — gallery view ${safeIndex + 1}`}
                        className="w-full h-full object-cover"
                      />

                      {images.length > 1 && (
                        <>
                          <button
                            type="button"
                            onClick={() =>
                              setImageIndex((prev) =>
                                prev === 0 ? images.length - 1 : prev - 1
                              )
                            }
                            aria-label="Previous gallery image"
                            className="absolute left-2.5 md:left-4 top-1/2 -translate-y-1/2 min-w-[44px] min-h-[44px] md:w-10 md:h-10 rounded-full bg-canvas/85 backdrop-blur-sm text-ink-primary hover:bg-accent hover:text-[#F6F3EE] flex items-center justify-center transition-all duration-200 active:scale-[0.98]"
                          >
                            <ChevronLeft size={18} strokeWidth={1.5} />
                          </button>
                          <button
                            type="button"
                            onClick={() =>
                              setImageIndex((prev) =>
                                prev === images.length - 1 ? 0 : prev + 1
                              )
                            }
                            aria-label="Next gallery image"
                            className="absolute right-2.5 md:right-4 top-1/2 -translate-y-1/2 min-w-[44px] min-h-[44px] md:w-10 md:h-10 rounded-full bg-canvas/85 backdrop-blur-sm text-ink-primary hover:bg-accent hover:text-[#F6F3EE] flex items-center justify-center transition-all duration-200 active:scale-[0.98]"
                          >
                            <ChevronRight size={18} strokeWidth={1.5} />
                          </button>
                        </>
                      )}

                      <span className="absolute bottom-3 right-3 md:bottom-4 md:right-4 px-2.5 py-1 md:px-3 rounded-full bg-canvas/85 backdrop-blur-sm font-mono text-[10px] tracking-[0.16em] text-ink-primary">
                        {safeIndex + 1} / {images.length}
                      </span>
                    </div>

                    {images.length > 1 && (
                      <div className="mt-3 md:mt-4 flex gap-2.5 md:gap-3 overflow-x-auto no-scrollbar pb-1">
                        {images.map((imgUrl, idx) => (
                          <button
                            key={`${imgUrl}-${idx}`}
                            type="button"
                            onClick={() => setImageIndex(idx)}
                            aria-label={`Select thumbnail ${idx + 1}`}
                            className={`relative w-16 h-12 md:w-24 md:h-16 rounded-xl overflow-hidden shrink-0 transition-all ${
                              idx === safeIndex
                                ? 'ring-2 ring-accent opacity-100'
                                : 'opacity-55 hover:opacity-100'
                            }`}
                          >
                            <img
                              src={imgUrl}
                              alt={`${project.title} thumbnail ${idx + 1}`}
                              className="w-full h-full object-cover"
                            />
                          </button>
                        ))}
                      </div>
                    )}
                  </div>
                );
              })()}

              {/* Mobile Metadata Chips */}
              <div className="mt-6 grid grid-cols-3 gap-2 md:hidden">
                <div className="rounded-xl bg-tonal/70 border border-[var(--border-subtle)] p-3">
                  <span className="block font-mono text-[10px] uppercase tracking-[0.16em] text-ink-secondary">
                    Value
                  </span>
                  <span className="font-display text-[14px] font-bold text-accent">
                    {project.value}
                  </span>
                </div>
                <div className="rounded-xl bg-tonal/70 border border-[var(--border-subtle)] p-3">
                  <span className="block font-mono text-[10px] uppercase tracking-[0.16em] text-ink-secondary">
                    Duration
                  </span>
                  <span className="font-display text-[14px] font-bold text-ink-primary">
                    {project.duration}
                  </span>
                </div>
                <div className="rounded-xl bg-tonal/70 border border-[var(--border-subtle)] p-3">
                  <span className="block font-mono text-[10px] uppercase tracking-[0.16em] text-ink-secondary">
                    Location
                  </span>
                  <span className="font-display text-[12px] font-bold text-ink-primary line-clamp-1">
                    {project.location}
                  </span>
                </div>
              </div>

              {/* Editorial Narrative & Desktop Metadata */}
              <div className="mt-6 md:mt-10 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10">
                <div className="lg:col-span-7">
                  <h2
                    id="case-study-title"
                    className="font-display text-[1.45rem] lg:text-[2.25rem] leading-[1.18] lg:leading-[1.12] tracking-[-0.025em] lg:tracking-[-0.03em] font-semibold text-ink-primary mb-3 lg:mb-4"
                  >
                    {project.title}
                  </h2>
                  <p className="font-sans text-[14px] lg:text-[15px] xl:text-[16px] text-ink-secondary leading-[1.65] lg:leading-[1.7] max-w-[58ch]">
                    {project.description}
                  </p>
                </div>

                <div className="hidden md:block lg:col-span-5 border-t lg:border-t-0 lg:border-l border-[var(--border-subtle)] pt-6 lg:pt-0 lg:pl-8">
                  <div className="divide-y divide-[var(--border-subtle)]">
                    <div className="py-3 flex items-baseline justify-between gap-4">
                      <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-ink-secondary">
                        Discipline
                      </span>
                      <span className="font-display text-[1.0625rem] font-semibold tracking-[-0.015em] text-ink-primary">
                        {project.category}
                      </span>
                    </div>

                    <div className="py-3 flex items-baseline justify-between gap-4">
                      <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-ink-secondary">
                        Location
                      </span>
                      <span className="font-display text-[1.0625rem] font-semibold tracking-[-0.015em] text-ink-primary text-right">
                        {project.location}
                      </span>
                    </div>

                    <div className="py-3 flex items-baseline justify-between gap-4">
                      <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-ink-secondary">
                        Project Value
                      </span>
                      <span className="font-display text-[1.25rem] font-bold tracking-[-0.02em] text-accent">
                        {project.value}
                      </span>
                    </div>

                    <div className="py-3 flex items-baseline justify-between gap-4">
                      <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-ink-secondary">
                        Duration
                      </span>
                      <span className="font-display text-[1.0625rem] font-semibold tracking-[-0.015em] text-ink-primary">
                        {project.duration}
                      </span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Desktop Commission CTA */}
              <div className="hidden md:flex mt-10 pt-8 border-t border-[var(--border-subtle)] flex-row items-center justify-between gap-4">
                <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-ink-secondary">
                  Interested in a comparable scope?
                </span>
                <button
                  type="button"
                  onClick={handleCommission}
                  className="inline-flex items-center justify-center gap-2.5 bg-accent hover:bg-accent-hover text-[#F6F3EE] font-sans text-[13px] font-medium tracking-[0.01em] px-7 py-3.5 rounded-full transition-all duration-200 hover:-translate-y-0.5 active:scale-[0.98]"
                >
                  <span>Commission a Similar Project</span>
                  <ArrowRight size={15} strokeWidth={1.5} />
                </button>
              </div>
            </div>

            {/* Mobile Sticky Bottom CTA Bar */}
            <div className="md:hidden sticky bottom-0 z-20 bg-canvas/95 backdrop-blur-md border-t border-[var(--border-subtle)] px-5 py-3.5">
              <button
                type="button"
                onClick={handleCommission}
                className="w-full min-h-[48px] inline-flex items-center justify-center gap-2 bg-accent hover:bg-accent-hover text-[#F6F3EE] font-sans text-[13px] font-medium tracking-[0.01em] px-6 py-3.5 rounded-full transition-all duration-200 active:scale-[0.98]"
              >
                <span>Commission a Similar Project</span>
                <ArrowRight size={15} strokeWidth={1.5} />
              </button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default ProjectModal;
