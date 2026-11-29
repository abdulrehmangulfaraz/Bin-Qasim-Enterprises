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
      className="relative min-h-screen flex flex-col justify-between bg-canvas bg-drafting-grid pt-28 sm:pt-32 overflow-hidden"
    >
      {/* Unboxed 3D Pavilion Filling the Right Hemisphere / Background */}
      <div className="lg:absolute lg:inset-y-0 lg:right-0 lg:w-[58%] w-full h-[320px] sm:h-[400px] lg:h-full order-2 lg:order-none pointer-events-none lg:pointer-events-auto">
        <ArchitecturalCanvas />
        {/* Soft gradient veil toward left edge on desktop for crisp editorial legibility */}
        <div
          aria-hidden="true"
          className="hidden lg:block pointer-events-none absolute inset-y-0 left-0 w-44 bg-gradient-to-r from-canvas via-canvas/75 to-transparent"
        />
      </div>

      {/* Main Monumental Copy Stage (animates immediately on mount) */}
      <div className="container mx-auto px-4 sm:px-8 relative z-10 flex-1 flex items-center py-6 sm:py-12">
        <div className="max-w-3xl">
          <MaskedReveal immediate>
            <p className="font-mono text-xs tracking-[0.14em] uppercase text-ink-secondary mb-6 flex items-center gap-3">
              <span className="inline-block w-8 h-px bg-accent" aria-hidden="true" />
              <span>Est. 2010 · Karachi, Pakistan</span>
            </p>
          </MaskedReveal>

          <MaskedReveal delay={0.08} immediate>
            <h1 className="font-serif text-5xl sm:text-7xl lg:text-[5.5rem] font-medium leading-[0.95] tracking-[-0.025em] text-ink-primary mb-7">
              Constructing{' '}
              <em className="italic font-normal text-accent block sm:inline">
                Timeless
              </em>{' '}
              Architecture
            </h1>
          </MaskedReveal>

          <MaskedReveal delay={0.16} immediate>
            <p className="text-base sm:text-lg text-ink-secondary max-w-xl leading-relaxed mb-9">
              Bin Qasim Enterprises crafts enduring residential estates, commercial towers,
              and industrial landmarks across Pakistan—uniting proportion, tested materials,
              and disciplined civil engineering.
            </p>
          </MaskedReveal>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.24, ease: [0.22, 1, 0.36, 1] }}
            className="flex flex-wrap items-center gap-6"
          >
            <button
              type="button"
              onClick={() => scrollToSection('contact')}
              className="group inline-flex items-center gap-2.5 bg-accent hover:bg-accent-hover text-[#F6F3EE] font-medium px-7 py-4 rounded-full transition-colors duration-200"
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

      {/* Unboxed Architectural Heritage Bar */}
      <div className="relative z-10 mt-6">
        <div className="container mx-auto px-4 sm:px-8">
          <div className="border-t border-[var(--border-subtle)] py-6 grid grid-cols-1 sm:grid-cols-3 gap-6">
            <div>
              <span className="block font-serif text-3xl sm:text-4xl font-medium text-ink-primary">
                {yearsOfCraft}+ Years
              </span>
              <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-ink-secondary">
                Years of Craft &amp; Delivery
              </span>
            </div>

            <div>
              <span className="block font-serif text-3xl sm:text-4xl font-medium text-ink-primary">
                150+ Landmarks
              </span>
              <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-ink-secondary">
                Residential, Commercial &amp; Industrial
              </span>
            </div>

            <div className="sm:text-right">
              <span className="block font-serif text-2xl sm:text-3xl font-medium text-ink-primary">
                Karachi, Pakistan
              </span>
              <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-accent">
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
