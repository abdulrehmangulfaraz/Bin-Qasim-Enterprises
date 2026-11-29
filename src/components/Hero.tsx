import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import ArchitecturalCanvas from './ArchitecturalCanvas';
import CurvedDivider from './CurvedDivider';
import { MaskedReveal } from './EditorialMotion';
import { scrollToSection } from '../lib/scroll';

const Hero = () => {
  const yearsOfCraft = new Date().getFullYear() - 2010;

  return (
    <section
      id="home"
      className="relative min-h-screen flex flex-col justify-between bg-canvas bg-drafting-grid pt-24 sm:pt-32 overflow-hidden"
    >
      {/* Main Monumental Copy Stage (Order 1 on mobile, primary left layer on desktop) */}
      <div className="order-1 lg:order-none container mx-auto px-4 sm:px-8 relative z-10 flex-1 flex items-center pt-4 pb-4 sm:py-12">
        <div className="max-w-3xl w-full">
          <MaskedReveal immediate>
            <p className="font-mono text-[11px] sm:text-xs tracking-[0.14em] uppercase text-ink-secondary mb-5 flex items-center gap-3">
              <span className="inline-block w-6 sm:w-8 h-px bg-accent" aria-hidden="true" />
              <span>Est. 2010 · Karachi, Pakistan</span>
            </p>
          </MaskedReveal>

          <MaskedReveal delay={0.08} immediate>
            <h1 className="font-serif text-[2.85rem] sm:text-7xl lg:text-[5.5rem] font-medium leading-[0.96] tracking-[-0.025em] text-ink-primary mb-6 sm:mb-7">
              Constructing{' '}
              <em className="italic font-normal text-accent block sm:inline">
                Timeless
              </em>{' '}
              Architecture
            </h1>
          </MaskedReveal>

          <MaskedReveal delay={0.16} immediate>
            <p className="text-base sm:text-lg text-ink-secondary max-w-xl leading-relaxed mb-7 sm:mb-9">
              Bin Qasim Enterprises crafts enduring residential estates, commercial towers,
              and industrial landmarks across Pakistan—uniting proportion, tested materials,
              and disciplined civil engineering.
            </p>
          </MaskedReveal>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.24, ease: [0.22, 1, 0.36, 1] }}
            className="flex flex-col sm:flex-row sm:flex-wrap items-start sm:items-center gap-4 sm:gap-6"
          >
            <button
              type="button"
              onClick={() => scrollToSection('contact')}
              className="group w-full sm:w-auto inline-flex items-center justify-center gap-2.5 bg-accent hover:bg-accent-hover text-[#F6F3EE] font-medium px-7 py-4 rounded-full transition-colors duration-200"
            >
              <span>Commission a Project</span>
              <ArrowRight
                size={17}
                className="transition-transform duration-300 group-hover:translate-x-1"
              />
            </button>

            <button
              type="button"
              onClick={() => scrollToSection('projects')}
              data-cursor="EXPLORE"
              className="group inline-flex items-center gap-2.5 py-2 text-ink-primary font-medium border-b border-[var(--border-subtle)] hover:border-accent transition-colors"
            >
              <span>Explore Built Works</span>
              <ArrowRight
                size={16}
                className="text-accent transition-transform duration-300 group-hover:translate-x-1"
              />
            </button>
          </motion.div>
        </div>
      </div>

      {/* Unboxed 3D Pavilion (Order 2 on mobile above the Heritage Bar; full right hemisphere on desktop) */}
      <div className="order-2 lg:order-none lg:absolute lg:inset-y-0 lg:right-0 lg:w-[58%] w-full h-[240px] sm:h-[340px] lg:h-full pointer-events-none lg:pointer-events-auto">
        <ArchitecturalCanvas />
        <div
          aria-hidden="true"
          className="hidden lg:block pointer-events-none absolute inset-y-0 left-0 w-44 bg-gradient-to-r from-canvas via-canvas/75 to-transparent"
        />
      </div>

      {/* Unboxed Architectural Heritage Bar + Bottom Curved Transition (Order 3 on mobile) */}
      <div className="order-3 lg:order-none relative z-10 mt-2 sm:mt-6">
        <div className="container mx-auto px-4 sm:px-8">
          <div className="border-t border-[var(--border-subtle)] py-5 sm:py-6 grid grid-cols-2 sm:grid-cols-3 gap-x-4 gap-y-5">
            <div>
              <span className="block font-serif text-2xl sm:text-4xl font-medium text-ink-primary">
                {yearsOfCraft}+ Years
              </span>
              <span className="font-mono text-[10px] sm:text-[11px] uppercase tracking-[0.12em] sm:tracking-[0.14em] text-ink-secondary">
                Years of Craft
              </span>
            </div>

            <div>
              <span className="block font-serif text-2xl sm:text-4xl font-medium text-ink-primary">
                150+ Landmarks
              </span>
              <span className="font-mono text-[10px] sm:text-[11px] uppercase tracking-[0.12em] sm:tracking-[0.14em] text-ink-secondary">
                Delivered Works
              </span>
            </div>

            <div className="col-span-2 sm:col-span-1 sm:text-right pt-3 sm:pt-0 border-t sm:border-t-0 border-[var(--border-subtle)] flex sm:block items-baseline justify-between">
              <span className="block font-serif text-xl sm:text-3xl font-medium text-ink-primary">
                Karachi, Pakistan
              </span>
              <span className="font-mono text-[10px] sm:text-[11px] uppercase tracking-[0.14em] text-accent">
                24.83° N, 67.15° E
              </span>
            </div>
          </div>
        </div>

        {/* Sweeping Parabolic Transition into About (Sandstone Tonal) */}
        <CurvedDivider variant="parabolic" fillClassName="fill-tonal" />
      </div>
    </section>
  );
};

export default Hero;
