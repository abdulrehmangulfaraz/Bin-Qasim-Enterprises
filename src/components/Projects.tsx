import { useState, useEffect, useRef, useCallback } from 'react';
import { motion, useScroll, useTransform, useReducedMotion } from 'framer-motion';
import { ArrowLeft, ArrowRight, ArrowUpRight } from 'lucide-react';
import ProjectCard from './ProjectCard';
import ProjectModal from './ProjectModal';
import CurvedDivider from './CurvedDivider';
import { SectionTitle } from './EditorialMotion';
import { getLenis, scrollToSection } from '../lib/scroll';
import type { Project } from '../types/project';

const CATEGORIES = ['All', 'Residential', 'Commercial', 'Industrial', 'Renovation'] as const;

const FALLBACK_PROJECTS: Project[] = [
  {
    id: 1,
    title: 'Modern Residential Complex',
    category: 'Residential',
    location: 'DHA Phase 6, Karachi',
    value: '$2.5M',
    duration: '18 Months',
    images: [
      'https://images.pexels.com/photos/323780/pexels-photo-323780.jpeg?auto=compress&cs=tinysrgb&w=1000',
      'https://images.pexels.com/photos/1396122/pexels-photo-1396122.jpeg?auto=compress&cs=tinysrgb&w=1000',
    ],
    description:
      'A contemporary residential complex featuring modern amenities and sustainable structural design.',
  },
  {
    id: 2,
    title: 'Commercial Office Tower',
    category: 'Commercial',
    location: 'Clifton, Karachi',
    value: '$5.8M',
    duration: '24 Months',
    images: [
      'https://images.pexels.com/photos/443383/pexels-photo-443383.jpeg?auto=compress&cs=tinysrgb&w=1000',
    ],
    description:
      'A multi-story commercial tower engineered with modern corporate facilities and smart building systems.',
  },
];

interface DesktopHorizontalShowcaseProps {
  projects: Project[];
  onSelect: (project: Project) => void;
}

const DesktopHorizontalShowcase = ({
  projects,
  onSelect,
}: DesktopHorizontalShowcaseProps) => {
  const [maxTranslateX, setMaxTranslateX] = useState(0);
  const [activeSlideIndex, setActiveSlideIndex] = useState(0);

  const trackContainerRef = useRef<HTMLDivElement>(null);
  const viewportRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);

  const measureTrack = useCallback(() => {
    const viewportEl = viewportRef.current;
    const trackEl = trackRef.current;
    if (!viewportEl || !trackEl) {
      setMaxTranslateX(0);
      return;
    }
    const distance = Math.max(trackEl.scrollWidth - viewportEl.clientWidth, 0);
    setMaxTranslateX(distance);
  }, []);

  useEffect(() => {
    measureTrack();
    const viewportEl = viewportRef.current;
    const trackEl = trackRef.current;
    if (!viewportEl || !trackEl) return;

    const resizeObserver = new ResizeObserver(measureTrack);
    resizeObserver.observe(viewportEl);
    resizeObserver.observe(trackEl);

    return () => {
      resizeObserver.disconnect();
    };
  }, [projects.length, measureTrack]);

  const { scrollYProgress } = useScroll({
    target: trackContainerRef,
    offset: ['start start', 'end end'],
  });

  const horizontalX = useTransform(scrollYProgress, [0, 1], [0, -maxTranslateX]);

  useEffect(() => {
    const count = projects.length;
    if (count <= 1) {
      setActiveSlideIndex(0);
      return;
    }

    const unsubscribe = scrollYProgress.on('change', (latest) => {
      const idx = Math.min(
        count - 1,
        Math.max(0, Math.round(latest * (count - 1)))
      );
      setActiveSlideIndex(idx);
    });

    return () => unsubscribe();
  }, [projects.length, scrollYProgress]);

  const scrollToProjectStep = (targetIdx: number) => {
    const clampedIdx = Math.max(0, Math.min(projects.length - 1, targetIdx));
    const container = trackContainerRef.current;
    if (!container || projects.length <= 1) return;

    const rect = container.getBoundingClientRect();
    const containerTop = rect.top + window.scrollY;
    const scrollableDistance = Math.max(container.offsetHeight - window.innerHeight, 1);
    const ratio = clampedIdx / (projects.length - 1);
    const destinationY = containerTop + ratio * scrollableDistance;

    const lenis = getLenis();
    if (lenis) {
      lenis.scrollTo(destinationY, { duration: 0.9 });
    } else {
      window.scrollTo({ top: destinationY, behavior: 'smooth' });
    }
  };

  const desktopTrackHeightVh =
    projects.length <= 3
      ? projects.length === 2
        ? 145
        : 160
      : Math.min(220, 120 + projects.length * 16);

  return (
    <div
      ref={trackContainerRef}
      className="hidden lg:block relative"
      style={{ height: maxTranslateX > 0 ? `${desktopTrackHeightVh}vh` : 'auto' }}
    >
      <div
        className={
          maxTranslateX > 0
            ? 'sticky top-0 h-screen flex flex-col justify-center overflow-hidden pt-16 pb-4'
            : 'py-6 pb-10 overflow-hidden'
        }
      >
        <div ref={viewportRef} className="w-full overflow-hidden">
          <motion.div
            ref={trackRef}
            style={maxTranslateX > 0 ? { x: horizontalX } : undefined}
            className="flex items-start gap-8 xl:gap-10 px-8 xl:px-16 w-max"
          >
            {projects.map((project, index) => (
              <ProjectCard
                key={project.id}
                project={project}
                index={index}
                onSelect={onSelect}
                scrollProgress={maxTranslateX > 0 ? scrollYProgress : undefined}
                className="w-[460px] xl:w-[520px] shrink-0"
              />
            ))}
          </motion.div>
        </div>

        {maxTranslateX > 0 && (
          <div className="container mx-auto px-8 mt-6">
            <div className="flex items-center justify-between gap-6 pt-4 border-t border-[var(--border-subtle)]">
              <div className="flex items-center gap-4">
                <span className="font-mono text-[10px] tracking-[0.16em] text-accent">
                  {String(activeSlideIndex + 1).padStart(2, '0')} /{' '}
                  {String(projects.length).padStart(2, '0')}
                </span>
                <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-ink-secondary">
                  Scroll to glide gallery
                </span>
              </div>

              <div className="flex-1 max-w-md h-px bg-[var(--border-subtle)] relative overflow-hidden">
                <motion.div
                  style={{ scaleX: scrollYProgress }}
                  className="absolute inset-0 bg-accent origin-left h-[2px]"
                />
              </div>

              <div className="flex items-center gap-2.5">
                <button
                  type="button"
                  onClick={() => scrollToProjectStep(activeSlideIndex - 1)}
                  disabled={activeSlideIndex === 0}
                  aria-label="Previous project in showcase"
                  className="w-10 h-10 rounded-full border border-[var(--border-subtle)] text-ink-primary hover:border-accent hover:text-accent disabled:opacity-35 disabled:pointer-events-none flex items-center justify-center transition-all duration-200 active:scale-[0.98]"
                >
                  <ArrowLeft size={16} strokeWidth={1.5} />
                </button>
                <button
                  type="button"
                  onClick={() => scrollToProjectStep(activeSlideIndex + 1)}
                  disabled={activeSlideIndex >= projects.length - 1}
                  aria-label="Next project in showcase"
                  className="w-10 h-10 rounded-full border border-[var(--border-subtle)] text-ink-primary hover:border-accent hover:text-accent disabled:opacity-35 disabled:pointer-events-none flex items-center justify-center transition-all duration-200 active:scale-[0.98]"
                >
                  <ArrowRight size={16} strokeWidth={1.5} />
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

const Projects = () => {
  const [activeCategory, setActiveCategory] = useState<string>('All');
  const [projects, setProjects] = useState<Project[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [mobileActiveDot, setMobileActiveDot] = useState(0);

  const shouldReduceMotion = useReducedMotion();
  const mobileCarouselRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let isMounted = true;
    setIsLoading(true);

    fetch('/projects.json')
      .then((response) => {
        if (!response.ok) {
          throw new Error('Failed to load project catalog');
        }
        return response.json() as Promise<Project[]>;
      })
      .then((data) => {
        if (!isMounted) return;
        setProjects(Array.isArray(data) ? data : FALLBACK_PROJECTS);
        setIsLoading(false);
      })
      .catch(() => {
        if (!isMounted) return;
        setProjects(FALLBACK_PROJECTS);
        setIsLoading(false);
      });

    return () => {
      isMounted = false;
    };
  }, []);

  const filteredProjects =
    activeCategory === 'All'
      ? projects
      : projects.filter(
        (project) => project.category.toLowerCase() === activeCategory.toLowerCase()
      );

  const handleCategorySelect = (category: string) => {
    setActiveCategory(category);
    setMobileActiveDot(0);
    if (mobileCarouselRef.current) {
      mobileCarouselRef.current.scrollTo({ left: 0, behavior: 'smooth' });
    }
  };

  const handleMobileScroll = () => {
    const container = mobileCarouselRef.current;
    if (!container || filteredProjects.length <= 1) return;
    const maxScroll = container.scrollWidth - container.clientWidth;
    if (maxScroll <= 0) {
      setMobileActiveDot(0);
      return;
    }
    const ratio = container.scrollLeft / maxScroll;
    const idx = Math.min(
      filteredProjects.length - 1,
      Math.max(0, Math.round(ratio * (filteredProjects.length - 1)))
    );
    setMobileActiveDot(idx);
  };

  const scrollMobileToDot = (idx: number) => {
    const container = mobileCarouselRef.current;
    if (!container || filteredProjects.length <= 1) return;
    const maxScroll = Math.max(container.scrollWidth - container.clientWidth, 0);
    const targetLeft = (idx / (filteredProjects.length - 1)) * maxScroll;
    container.scrollTo({ left: targetLeft, behavior: 'smooth' });
    setMobileActiveDot(idx);
  };

  const useStickyHorizontal =
    !isLoading && filteredProjects.length > 1 && !shouldReduceMotion;

  return (
    <section
      id="projects"
      className="relative bg-tonal rounded-t-[2rem] lg:rounded-t-[5rem] -mt-8 lg:-mt-20 pt-12 lg:pt-24"
    >
      {/* ================================================================
          MOBILE & TABLET PROJECTS (< 1024px) — Peek Snap Carousel
          ================================================================ */}
      <div className="lg:hidden pb-10">
        <div className="px-5 pb-5">
          <SectionTitle
            indexLabel="03 — Selected Works"
            title="Portfolio of"
            accentText="Built Landmarks"
            description="Swipe through completed projects and tap any card to open its dossier."
          />
        </div>

        {/* Single-Row Horizontally Scrollable Filter Chips */}
        <div className="overflow-x-auto no-scrollbar flex gap-2 px-5 pb-5">
          {CATEGORIES.map((category) => {
            const isSelected = activeCategory === category;
            return (
              <button
                key={category}
                type="button"
                onClick={() => handleCategorySelect(category)}
                className={`relative shrink-0 min-h-[44px] px-4 py-2 rounded-full font-sans text-[13px] font-medium tracking-[0.01em] border transition-all duration-200 active:scale-[0.98] ${
                  isSelected
                    ? 'bg-accent border-accent text-[#F6F3EE]'
                    : 'bg-canvas/55 border-[var(--border-subtle)] text-ink-secondary'
                }`}
              >
                {category}
              </button>
            );
          })}
        </div>

        {isLoading ? (
          <div className="flex gap-4 overflow-hidden px-5 pb-4">
            {[0, 1].map((idx) => (
              <div key={idx} className="w-[84vw] max-w-[340px] shrink-0 animate-pulse">
                <div className="aspect-[4/3] rounded-2xl bg-canvas/70" />
                <div className="pt-4 space-y-2.5">
                  <div className="h-3 w-1/2 bg-canvas/70 rounded" />
                  <div className="h-6 w-3/4 bg-canvas/70 rounded" />
                  <div className="h-4 w-full bg-canvas/70 rounded" />
                </div>
              </div>
            ))}
          </div>
        ) : filteredProjects.length === 0 ? (
          <div className="px-5 pb-6">
            <div className="py-10 px-5 rounded-2xl bg-canvas/60 border border-[var(--border-subtle)] text-center">
              <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-accent block mb-2">
                Archive // {activeCategory}
              </span>
              <h3 className="font-display text-[1.0625rem] leading-[1.3] tracking-[-0.015em] font-semibold text-ink-primary mb-2">
                No {activeCategory} Dossiers Yet
              </h3>
              <p className="font-sans text-[14px] leading-[1.65] text-ink-secondary mb-5">
                Our civil team accepts bespoke {activeCategory.toLowerCase()} builds nationwide.
              </p>
              <button
                type="button"
                onClick={() => scrollToSection('contact')}
                className="inline-flex items-center justify-center gap-2 min-h-[44px] bg-accent text-[#F6F3EE] font-sans text-[13px] font-medium tracking-[0.01em] px-6 py-3 rounded-full transition-all duration-200 active:scale-[0.98]"
              >
                <span>Discuss a Project</span>
                <ArrowRight size={15} strokeWidth={1.5} />
              </button>
            </div>
          </div>
        ) : (
          <>
            <div
              ref={mobileCarouselRef}
              onScroll={handleMobileScroll}
              className="flex gap-4 overflow-x-auto snap-x snap-mandatory px-5 pb-4 no-scrollbar"
            >
              {filteredProjects.map((project, index) => {
                const coverImg =
                  project.images[0] ??
                  'https://images.pexels.com/photos/323780/pexels-photo-323780.jpeg?auto=compress&cs=tinysrgb&w=800';
                return (
                  <article
                    key={project.id}
                    className="w-[84vw] max-w-[340px] shrink-0 snap-center"
                  >
                    <button
                      type="button"
                      onClick={() => setSelectedProject(project)}
                      className="w-full text-left rounded-2xl bg-canvas/75 border border-[var(--border-subtle)] overflow-hidden transition-all duration-200 active:scale-[0.98]"
                    >
                      <div className="relative aspect-[4/3] w-full overflow-hidden bg-canvas">
                        <img
                          src={coverImg}
                          alt={`${project.title} — ${project.category}`}
                          loading="lazy"
                          className="w-full h-full object-cover"
                        />
                        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/45 via-transparent to-transparent" />
                        <span className="absolute top-3 left-3 px-3 py-1 rounded-full bg-canvas/90 backdrop-blur-sm font-mono text-[10px] uppercase tracking-[0.16em] text-ink-primary">
                          {project.category}
                        </span>
                        <span className="absolute bottom-3 right-3 px-2.5 py-1 rounded-full bg-canvas/90 backdrop-blur-sm font-mono text-[10px] tracking-[0.16em] text-accent">
                          {String(index + 1).padStart(2, '0')}
                        </span>
                      </div>

                      <div className="p-4">
                        <h3 className="font-display text-[1.0625rem] leading-[1.3] tracking-[-0.015em] font-semibold text-ink-primary line-clamp-1">
                          {project.title}
                        </h3>
                        <div className="mt-1.5 flex items-center justify-between gap-2 font-mono text-[10px] uppercase tracking-[0.16em] text-ink-secondary">
                          <span className="truncate">{project.location}</span>
                          <span className="text-accent shrink-0">{project.duration}</span>
                        </div>
                        <div className="mt-3 pt-3 border-t border-[var(--border-subtle)] flex items-center justify-between font-sans text-[13px] font-medium tracking-[0.01em] text-accent">
                          <span>View Case Study</span>
                          <ArrowUpRight size={15} strokeWidth={1.5} />
                        </div>
                      </div>
                    </button>
                  </article>
                );
              })}
            </div>

            {filteredProjects.length > 1 && (
              <div className="flex items-center justify-center gap-2 pt-2 px-5">
                {filteredProjects.map((project, idx) => {
                  const isActive = idx === mobileActiveDot;
                  return (
                    <button
                      key={project.id}
                      type="button"
                      onClick={() => scrollMobileToDot(idx)}
                      aria-label={`Jump to project ${idx + 1}: ${project.title}`}
                      className="min-w-[28px] min-h-[36px] flex items-center justify-center"
                    >
                      <span
                        className={`block h-1.5 rounded-full transition-all duration-300 ${isActive ? 'w-6 bg-accent' : 'w-1.5 bg-ink-secondary/35'
                          }`}
                      />
                    </button>
                  );
                })}
              </div>
            )}
          </>
        )}
      </div>

      {/* ================================================================
          DESKTOP PROJECTS (>= 1024px)
          ================================================================ */}
      <div className="hidden lg:block">
        <div className="container mx-auto px-8 pb-10">
          <div className="flex flex-row items-end justify-between gap-8">
            <SectionTitle
              indexLabel="03 — Selected Works"
              title="Portfolio of"
              accentText="Built Landmarks"
              description="Glide across our residential, commercial, industrial, and renovation commissions—select any frame to inspect its full dossier."
            />

            <div className="flex flex-wrap gap-2 self-end">
              {CATEGORIES.map((category) => {
                const isSelected = activeCategory === category;
                return (
                  <button
                    key={category}
                    type="button"
                    onClick={() => handleCategorySelect(category)}
                    className={`relative px-4 py-2 rounded-full font-sans text-[13px] font-medium tracking-[0.01em] transition-all duration-200 active:scale-[0.98] border ${
                      isSelected
                        ? 'text-[#F6F3EE] border-accent'
                        : 'text-ink-secondary border-[var(--border-subtle)] hover:text-ink-primary hover:border-accent/50'
                    }`}
                  >
                    {isSelected && (
                      <motion.span
                        layoutId="portfolioFilterPill"
                        transition={{ type: 'spring', stiffness: 360, damping: 30 }}
                        className="absolute inset-0 rounded-full bg-accent"
                      />
                    )}
                    <span className="relative z-10">{category}</span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {isLoading ? (
          <div className="container mx-auto px-8 pb-20">
            <div className="grid grid-cols-3 gap-8">
              {Array.from({ length: 3 }).map((_, idx) => (
                <div key={idx} className="animate-pulse">
                  <div className="aspect-[16/10] rounded-2xl bg-canvas/70" />
                  <div className="pt-5 space-y-3">
                    <div className="h-3 w-1/2 bg-canvas/70 rounded" />
                    <div className="h-7 w-3/4 bg-canvas/70 rounded" />
                    <div className="h-4 w-full bg-canvas/70 rounded" />
                  </div>
                </div>
              ))}
            </div>
          </div>
        ) : filteredProjects.length === 0 ? (
          <div className="container mx-auto px-8 pb-20">
            <div className="py-14 border-y border-[var(--border-subtle)] text-center max-w-2xl mx-auto">
              <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-accent block mb-3">
                Archive // {activeCategory}
              </span>
              <h3 className="font-display text-[1.35rem] tracking-[-0.02em] font-semibold text-ink-primary mb-3">
                No Published {activeCategory} Dossiers Yet
              </h3>
              <p className="font-sans text-[15px] xl:text-[16px] leading-[1.7] text-ink-secondary mb-7 max-w-[58ch] mx-auto">
                Our civil engineering team executes bespoke {activeCategory.toLowerCase()} builds
                across Karachi and nationwide.
              </p>
              <button
                type="button"
                onClick={() => scrollToSection('contact')}
                className="inline-flex items-center gap-2 bg-accent hover:bg-accent-hover text-[#F6F3EE] font-sans text-[13px] font-medium tracking-[0.01em] px-7 py-3.5 rounded-full transition-all duration-200 hover:-translate-y-0.5 active:scale-[0.98]"
              >
                <span>Discuss a {activeCategory} Project</span>
                <ArrowRight size={15} strokeWidth={1.5} />
              </button>
            </div>
          </div>
        ) : useStickyHorizontal ? (
          <DesktopHorizontalShowcase
            key={activeCategory}
            projects={filteredProjects}
            onSelect={setSelectedProject}
          />
        ) : (
          <div className="container mx-auto px-8 pb-14">
            <div className="flex gap-8 xl:gap-10 overflow-x-auto pb-4">
              {filteredProjects.map((project, index) => (
                <ProjectCard
                  key={project.id}
                  project={project}
                  index={index}
                  onSelect={setSelectedProject}
                  className="w-[460px] xl:w-[520px] shrink-0"
                />
              ))}
            </div>
          </div>
        )}
      </div>

      <CurvedDivider variant="parabolic" fillClassName="fill-canvas" className="mt-2 lg:mt-4" />

      <ProjectModal project={selectedProject} onClose={() => setSelectedProject(null)} />
    </section>
  );
};

export default Projects;
