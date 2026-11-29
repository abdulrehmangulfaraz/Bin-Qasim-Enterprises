import { useState, MouseEvent } from 'react';
import { motion, MotionValue, useMotionValue, useTransform } from 'framer-motion';
import { ChevronLeft, ChevronRight, ArrowUpRight } from 'lucide-react';
import type { Project } from '../types/project';

interface ProjectCardProps {
  project: Project;
  index: number;
  onSelect: (project: Project) => void;
  scrollProgress?: MotionValue<number>;
  className?: string;
}

const ProjectCard = ({
  project,
  index,
  onSelect,
  scrollProgress,
  className = '',
}: ProjectCardProps) => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const fallbackProgress = useMotionValue(0.5);
  const imgX = useTransform(scrollProgress ?? fallbackProgress, [0, 1], ['-6%', '6%']);

  const images =
    project.images.length > 0
      ? project.images
      : [
        'https://images.pexels.com/photos/323780/pexels-photo-323780.jpeg?auto=compress&cs=tinysrgb&w=1000',
      ];

  const prevSlide = (e: MouseEvent<HTMLButtonElement>) => {
    e.stopPropagation();
    setCurrentIndex((prev) => (prev === 0 ? images.length - 1 : prev - 1));
  };

  const nextSlide = (e: MouseEvent<HTMLButtonElement>) => {
    e.stopPropagation();
    setCurrentIndex((prev) => (prev === images.length - 1 ? 0 : prev + 1));
  };

  const goToSlide = (slideIndex: number, e: MouseEvent<HTMLButtonElement>) => {
    e.stopPropagation();
    setCurrentIndex(slideIndex);
  };

  return (
    <article
      data-cursor="VIEW"
      className={`group relative flex flex-col select-none ${className}`}
    >
      {/* Full-frame accessible trigger (sibling to z-20 carousel controls) */}
      <button
        type="button"
        onClick={() => onSelect(project)}
        aria-label={`Open case study for ${project.title}`}
        className="absolute inset-0 z-10 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-accent rounded-2xl"
      />

      {/* Wide Unboxed Architectural Image Frame */}
      <div className="relative aspect-[16/10] w-full overflow-hidden rounded-2xl bg-canvas">
        <motion.img
          style={scrollProgress ? { x: imgX, scale: 1.13 } : undefined}
          src={images[currentIndex]}
          alt={`${project.title} — ${project.category} architecture view ${currentIndex + 1}`}
          loading="lazy"
          className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
        />

        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent opacity-60 group-hover:opacity-80 transition-opacity duration-500"
        />

        {/* Subtle Category Tag */}
        <div className="pointer-events-none absolute top-4 left-4 z-10">
          <span className="inline-flex items-center px-3 py-1 rounded-full bg-canvas/90 backdrop-blur-sm font-mono text-[10px] uppercase tracking-[0.14em] text-ink-primary">
            {project.category}
          </span>
        </div>

        {/* Carousel Prev/Next Controls */}
        {images.length > 1 && (
          <>
            <button
              type="button"
              onClick={prevSlide}
              aria-label={`Previous image of ${project.title}`}
              className="absolute left-2.5 sm:left-3 top-1/2 -translate-y-1/2 z-20 w-8 h-8 sm:w-9 sm:h-9 rounded-full bg-canvas/85 backdrop-blur-sm text-ink-primary hover:bg-accent hover:text-[#F6F3EE] flex items-center justify-center opacity-100 lg:opacity-0 lg:group-hover:opacity-100 focus:opacity-100 transition-all duration-200"
            >
              <ChevronLeft size={16} />
            </button>
            <button
              type="button"
              onClick={nextSlide}
              aria-label={`Next image of ${project.title}`}
              className="absolute right-2.5 sm:right-3 top-1/2 -translate-y-1/2 z-20 w-8 h-8 sm:w-9 sm:h-9 rounded-full bg-canvas/85 backdrop-blur-sm text-ink-primary hover:bg-accent hover:text-[#F6F3EE] flex items-center justify-center opacity-100 lg:opacity-0 lg:group-hover:opacity-100 focus:opacity-100 transition-all duration-200"
            >
              <ChevronRight size={16} />
            </button>
          </>
        )}

        {/* Carousel Dots */}
        {images.length > 1 && (
          <div className="absolute bottom-3.5 left-1/2 -translate-x-1/2 z-20 flex items-center gap-1.5 px-2.5 py-1.5 rounded-full bg-black/45 backdrop-blur-sm">
            {images.map((_, slideIndex) => (
              <button
                key={slideIndex}
                type="button"
                onClick={(e) => goToSlide(slideIndex, e)}
                aria-label={`View image ${slideIndex + 1} of ${project.title}`}
                className={`h-1.5 rounded-full transition-all duration-300 ${slideIndex === currentIndex
                  ? 'w-5 bg-[#F6F3EE]'
                  : 'w-1.5 bg-[#F6F3EE]/50 hover:bg-[#F6F3EE]/85'
                  }`}
              />
            ))}
          </div>
        )}
      </div>

      {/* Unboxed Editorial Caption Underneath */}
      <div className="pointer-events-none pt-5">
        <div className="flex items-center justify-between gap-4 font-mono text-[11px] uppercase tracking-[0.14em] text-ink-secondary mb-2">
          <span>
            {String(index + 1).padStart(2, '0')} · {project.location}
          </span>
          <span className="text-accent shrink-0">{project.duration}</span>
        </div>

        <div className="flex items-baseline justify-between gap-4 border-b border-[var(--border-subtle)] pb-3">
          <h3 className="font-serif text-2xl sm:text-3xl font-medium text-ink-primary group-hover:text-accent transition-colors line-clamp-1">
            {project.title}
          </h3>
          <ArrowUpRight
            size={18}
            className="text-accent shrink-0 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
          />
        </div>

        <p className="text-sm text-ink-secondary leading-relaxed line-clamp-2 mt-3">
          {project.description}
        </p>
      </div>
    </article>
  );
};

export default ProjectCard;
