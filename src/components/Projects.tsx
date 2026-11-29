import { useState, useEffect, useRef, useCallback } from 'react';
import { motion, useScroll, useTransform, useReducedMotion } from 'framer-motion';
import { ArrowLeft, ArrowRight } from 'lucide-react';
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

/**
 * Isolated component for scroll-driven horizontal glide so trackContainerRef
 * is guaranteed to be mounted whenever Framer Motion's useScroll initializes.
 */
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

  // Compact vertical scroll runway tailored to project count (no empty void)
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
                <span className="font-mono text-xs text-accent">
                  {String(activeSlideIndex + 1).padStart(2, '0')} /{' '}
                  {String(projects.length).padStart(2, '0')}
                </span>
                <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-ink-secondary">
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
                  className="w-10 h-10 rounded-full border border-[var(--border-subtle)] text-ink-primary hover:border-accent hover:text-accent disabled:opacity-35 disabled:pointer-events-none flex items-center justify-center transition-colors"
                >
                  <ArrowLeft size={16} />
                </button>
                <button
                  type="button"
                  onClick={() => scrollToProjectStep(activeSlideIndex + 1)}
                  disabled={activeSlideIndex >= projects.length - 1}
                  aria-label="Next project in showcase"
                  className="w-10 h-10 rounded-full border border-[var(--border-subtle)] text-ink-primary hover:border-accent hover:text-accent disabled:opacity-35 disabled:pointer-events-none flex items-center justify-center transition-colors"
                >
                  <ArrowRight size={16} />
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

  const scrollMobileCarousel = (direction: -1 | 1) => {
    const el = mobileCarouselRef.current;
    if (!el) return;
    const step = el.clientWidth * 0.85;
    el.scrollBy({ left: direction * step, behavior: 'smooth' });
  };

  const useStickyHorizontal =
    !isLoading && filteredProjects.length > 1 && !shouldReduceMotion;

  return (
    <section
      id="projects"
      className="relative bg-tonal rounded-t-[2.5rem] sm:rounded-t-[3.5rem] md:rounded-t-[5rem] -mt-12 sm:-mt-20 pt-16 sm:pt-24"
    >
      {/* Header & Category Filter Strip */}
      <div className="container mx-auto px-4 sm:px-8 pb-8 sm:pb-10">
        <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-8">
          <SectionTitle
            indexLabel="03 — Selected Works"
            title="Portfolio of"
            italicAccent="Built Landmarks"
            description="Glide across our residential, commercial, industrial, and renovation commissions—select any frame to inspect its full dossier."
          />

          {/* Editorial Filter Pills */}
          <div className="flex flex-wrap gap-2 self-start lg:self-end">
            {CATEGORIES.map((category) => {
              const isSelected = activeCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  onClick={() => setActiveCategory(category)}
                  className={`relative px-3.5 py-1.5 sm:px-4 sm:py-2 rounded-full font-mono text-[10px] sm:text-[11px] uppercase tracking-[0.12em] transition-colors duration-200 border ${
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

      {/* Loading Skeleton */}
      {isLoading ? (
        <div className="container mx-auto px-4 sm:px-8 pb-20">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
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
        /* Empty Category State */
        <div className="container mx-auto px-4 sm:px-8 pb-20">
          <div className="py-14 border-y border-[var(--border-subtle)] text-center max-w-2xl mx-auto">
            <span className="font-mono text-xs uppercase tracking-[0.14em] text-accent block mb-3">
              Archive // {activeCategory}
            </span>
            <h3 className="font-serif text-3xl sm:text-4xl font-medium text-ink-primary mb-3">
              No Published {activeCategory} Dossiers Yet
            </h3>
            <p className="text-ink-secondary mb-7">
              Our civil engineering team executes bespoke {activeCategory.toLowerCase()} builds
              across Karachi and nationwide.
            </p>
            <button
              type="button"
              onClick={() => scrollToSection('contact')}
              className="inline-flex items-center gap-2 bg-accent hover:bg-accent-hover text-[#F6F3EE] font-medium px-7 py-3.5 rounded-full transition-colors"
            >
              <span>Discuss a {activeCategory} Project</span>
              <ArrowRight size={16} />
            </button>
          </div>
        </div>
      ) : (
        <>
          {/* Desktop Showcase */}
          {useStickyHorizontal ? (
            <DesktopHorizontalShowcase
              key={activeCategory}
              projects={filteredProjects}
              onSelect={setSelectedProject}
            />
          ) : (
            <div className="hidden lg:block container mx-auto px-8 pb-14">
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

          {/* Mobile & Tablet Horizontal Snap Carousel (< lg) */}
          <div className="lg:hidden pb-10">
            <div
              ref={mobileCarouselRef}
              className="flex gap-5 overflow-x-auto snap-x snap-mandatory px-4 sm:px-8 pb-4 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
            >
              {filteredProjects.map((project, index) => (
                <div
                  key={project.id}
                  className="snap-start shrink-0 w-[84vw] sm:w-[66vw]"
                >
                  <ProjectCard
                    project={project}
                    index={index}
                    onSelect={setSelectedProject}
                  />
                </div>
              ))}
            </div>

            {filteredProjects.length > 1 && (
              <div className="px-4 sm:px-8 flex items-center justify-between pt-2">
                <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-ink-secondary">
                  Swipe to explore ({filteredProjects.length})
                </span>
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => scrollMobileCarousel(-1)}
                    aria-label="Scroll projects left"
                    className="w-10 h-10 rounded-full border border-[var(--border-subtle)] text-ink-primary hover:border-accent hover:text-accent flex items-center justify-center transition-colors"
                  >
                    <ArrowLeft size={16} />
                  </button>
                  <button
                    type="button"
                    onClick={() => scrollMobileCarousel(1)}
                    aria-label="Scroll projects right"
                    className="w-10 h-10 rounded-full border border-[var(--border-subtle)] text-ink-primary hover:border-accent hover:text-accent flex items-center justify-center transition-colors"
                  >
                    <ArrowRight size={16} />
                  </button>
                </div>
              </div>
            )}
          </div>
        </>
      )}

      {/* Sweeping Parabolic Transition into Testimonials (Canvas Primary) */}
      <CurvedDivider variant="parabolic" fillClassName="fill-canvas" className="mt-2 sm:mt-4" />

      <ProjectModal project={selectedProject} onClose={() => setSelectedProject(null)} />
    </section>
  );
};

export default Projects;
