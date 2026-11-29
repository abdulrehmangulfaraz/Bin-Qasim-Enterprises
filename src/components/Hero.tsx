import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import ArchitecturalCanvas from './ArchitecturalCanvas';
import CurvedDivider from './CurvedDivider';
import { MaskedReveal } from './EditorialMotion';
import { scrollToSection } from '../lib/scroll';
import { useMediaQuery } from '../lib/useMediaQuery';

const Hero = () => {
  const yearsOfCraft = new Date().getFullYear() - 2010;
  const isDesktop = useMediaQuery('(min-width: 1024px)');

  return (
    <section id="home" className="relative bg-canvas bg-drafting-grid overflow-hidden">
      {/* ================================================================
          MOBILE & TABLET HERO (< 1024px) — Calibrated Mobile Type Scale
          ================================================================ */}
      <div className="lg:hidden pt-20">
        <div className="px-5 pt-3 pb-6">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-tonal/80 border border-[var(--border-subtle)] mb-3">
            <span className="w-1.5 h-1.5 rounded-full bg-accent" aria-hidden="true" />
            <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-ink-secondary">
              EST. 2010 • KARACHI
            </span>
          </div>

          <div
            className="relative h-[200px] sm:h-[240px] w-full overflow-hidden my-1 pointer-events-none"
            style={{
              WebkitMaskImage:
                'radial-gradient(ellipse at center, black 55%, transparent 98%)',
              maskImage:
                'radial-gradient(ellipse at center, black 55%, transparent 98%)',
            }}
          >
            {!isDesktop && <ArchitecturalCanvas />}
          </div>

          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
          >
            <h1 className="font-display text-[1.85rem] sm:text-[2.15rem] leading-[1.12] tracking-[-0.03em] font-bold text-ink-primary mb-2.5">
              Constructing{' '}
              <span className="text-accent font-bold">Timeless</span>{' '}
              Architecture
            </h1>

            <p className="font-sans text-[14px] leading-[1.65] text-ink-secondary line-clamp-2 mb-5">
              Enduring residential, commercial, and industrial builds engineered across
              Pakistan since 2010.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 mb-6">
            <button
              type="button"
              onClick={() => scrollToSection('contact')}
              className="w-full min-h-[48px] inline-flex items-center justify-center gap-2 bg-accent hover:bg-accent-hover text-[#F6F3EE] font-sans text-[13px] font-medium tracking-[0.01em] py-3.5 px-6 rounded-full transition-all duration-200 active:scale-[0.98]"
            >
              <span>Commission a Project</span>
              <ArrowRight size={15} strokeWidth={1.5} />
            </button>

            <button
              type="button"
              onClick={() => scrollToSection('projects')}
              className="w-full min-h-[48px] inline-flex items-center justify-center gap-2 border border-[var(--border-subtle)] bg-tonal/40 hover:border-accent text-ink-primary font-sans text-[13px] font-medium tracking-[0.01em] py-3.5 px-6 rounded-full transition-all duration-200 active:scale-[0.98]"
            >
              <span>Explore Built Works</span>
              <ArrowRight size={15} strokeWidth={1.5} className="text-accent" />
            </button>
          </div>

          <div className="border-t border-[var(--border-subtle)] pt-4 grid grid-cols-3 divide-x divide-[var(--border-subtle)] text-center">
            <div className="px-1">
              <span className="block font-display text-[1.35rem] font-bold tracking-[-0.02em] text-ink-primary">
                {yearsOfCraft}+ Yrs
              </span>
              <span className="font-sans text-[11px] text-ink-secondary">
                Experience
              </span>
            </div>
            <div className="px-1">
              <span className="block font-display text-[1.35rem] font-bold tracking-[-0.02em] text-ink-primary">
                150+
              </span>
              <span className="font-sans text-[11px] text-ink-secondary">
                Projects
              </span>
            </div>
            <div className="px-1">
              <span className="block font-display text-[1.35rem] font-bold tracking-[-0.02em] text-accent">
                100%
              </span>
              <span className="font-sans text-[11px] text-ink-secondary">
                On-Time
              </span>
            </div>
          </div>
        </div>

        <CurvedDivider variant="parabolic" fillClassName="fill-tonal" />
      </div>

      {/* ================================================================
          DESKTOP HERO (>= 1024px) — Refined Manrope & DM Sans Scale
          ================================================================ */}
      <div className="hidden lg:flex lg:flex-col lg:justify-between min-h-screen pt-32 relative">
        <div className="lg:absolute lg:inset-y-0 lg:right-0 lg:w-[58%] h-full pointer-events-auto">
          {isDesktop && <ArchitecturalCanvas />}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-y-0 left-0 w-44 bg-gradient-to-r from-canvas via-canvas/75 to-transparent"
          />
        </div>

        <div className="container mx-auto px-8 relative z-10 flex-1 flex items-center py-12">
          <div className="max-w-3xl">
            <MaskedReveal immediate>
              <p className="font-mono text-[10px] tracking-[0.16em] uppercase text-ink-secondary mb-6 flex items-center gap-3">
                <span className="inline-block w-8 h-px bg-accent" aria-hidden="true" />
                <span>Est. 2010 · Karachi, Pakistan</span>
              </p>
            </MaskedReveal>

            <MaskedReveal delay={0.08} immediate>
              <h1 className="font-display text-[3.75rem] xl:text-[4.25rem] font-semibold leading-[1.05] tracking-[-0.035em] text-ink-primary mb-6">
                Constructing{' '}
                <span className="text-accent font-semibold">Timeless</span>{' '}
                Architecture
              </h1>
            </MaskedReveal>

            <MaskedReveal delay={0.16} immediate>
              <p className="font-sans text-[15px] xl:text-[16px] text-ink-secondary max-w-[58ch] leading-[1.7] mb-9">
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
                className="group inline-flex items-center gap-2.5 bg-accent hover:bg-accent-hover text-[#F6F3EE] font-sans text-[13px] font-medium tracking-[0.01em] px-7 py-3.5 rounded-full transition-all duration-200 hover:-translate-y-0.5 active:scale-[0.98]"
              >
                <span>Commission a Project</span>
                <ArrowRight
                  size={16}
                  strokeWidth={1.5}
                  className="transition-transform duration-300 group-hover:translate-x-1"
                />
              </button>

              <button
                type="button"
                onClick={() => scrollToSection('projects')}
                data-cursor="EXPLORE"
                className="group inline-flex items-center gap-2.5 py-2 text-ink-primary font-sans text-[13px] font-medium tracking-[0.01em] border-b border-[var(--border-subtle)] hover:border-accent transition-all duration-200 active:scale-[0.98]"
              >
                <span>Explore Built Works</span>
                <ArrowRight
                  size={15}
                  strokeWidth={1.5}
                  className="text-accent transition-transform duration-300 group-hover:translate-x-1"
                />
              </button>
            </motion.div>
          </div>
        </div>

        <div className="relative z-10 mt-6">
          <div className="container mx-auto px-8">
            <div className="border-t border-[var(--border-subtle)] py-6 grid grid-cols-3 gap-6">
              <div>
                <span className="block font-display text-[2rem] xl:text-[2.25rem] font-semibold tracking-[-0.03em] text-ink-primary">
                  {yearsOfCraft}+ Years
                </span>
                <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-ink-secondary">
                  Years of Craft &amp; Delivery
                </span>
              </div>

              <div>
                <span className="block font-display text-[2rem] xl:text-[2.25rem] font-semibold tracking-[-0.03em] text-ink-primary">
                  150+ Landmarks
                </span>
                <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-ink-secondary">
                  Residential, Commercial &amp; Industrial
                </span>
              </div>

              <div className="text-right">
                <span className="block font-display text-[1.75rem] xl:text-[2rem] font-semibold tracking-[-0.03em] text-ink-primary">
                  Karachi, Pakistan
                </span>
                <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-accent">
                  24.83° N, 67.15° E
                </span>
              </div>
            </div>
          </div>

          <CurvedDivider variant="parabolic" fillClassName="fill-tonal" />
        </div>
      </div>
    </section>
  );
};

export default Hero;
