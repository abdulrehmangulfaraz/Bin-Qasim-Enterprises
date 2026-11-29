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
          MOBILE & TABLET HERO (< 1024px) — Compact Above-the-Fold App Layout
          ================================================================ */}
      <div className="lg:hidden pt-20">
        <div className="px-5 pt-3 pb-6">
          {/* Top Monospace Pill Badge */}
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-tonal/80 border border-[var(--border-subtle)] mb-3">
            <span className="w-1.5 h-1.5 rounded-full bg-accent" aria-hidden="true" />
            <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-ink-secondary">
              EST. 2010 • KARACHI
            </span>
          </div>

          {/* Framed 3D Stage with Seamless Radial Edge Fade */}
          <div
            className="relative h-[200px] sm:h-[250px] w-full overflow-hidden my-1 pointer-events-none"
            style={{
              WebkitMaskImage:
                'radial-gradient(ellipse at center, black 55%, transparent 98%)',
              maskImage:
                'radial-gradient(ellipse at center, black 55%, transparent 98%)',
            }}
          >
            {!isDesktop && <ArchitecturalCanvas />}
          </div>

          {/* Punchy Sans-Serif Mobile Headline */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
          >
            <h1 className="font-sans text-[2.25rem] sm:text-5xl font-bold leading-[1.06] tracking-[-0.03em] text-ink-primary mb-3">
              Constructing{' '}
              <span className="text-accent">Timeless</span>{' '}
              Architecture
            </h1>

            <p className="font-sans text-[15px] leading-[1.6] text-ink-secondary line-clamp-2 mb-5">
              Enduring residential, commercial, and industrial builds engineered across
              Pakistan since 2010.
            </p>
          </motion.div>

          {/* Thumb-Friendly CTA Stack */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 mb-6">
            <button
              type="button"
              onClick={() => scrollToSection('contact')}
              className="w-full min-h-[48px] inline-flex items-center justify-center gap-2 bg-accent hover:bg-accent-hover text-[#F6F3EE] font-sans text-sm font-semibold py-3.5 px-6 rounded-full transition-colors"
            >
              <span>Commission a Project</span>
              <ArrowRight size={16} />
            </button>

            <button
              type="button"
              onClick={() => scrollToSection('projects')}
              className="w-full min-h-[48px] inline-flex items-center justify-center gap-2 border border-[var(--border-subtle)] bg-tonal/40 hover:border-accent text-ink-primary font-sans text-sm font-semibold py-3.5 px-6 rounded-full transition-colors"
            >
              <span>Explore Built Works</span>
              <ArrowRight size={15} className="text-accent" />
            </button>
          </div>

          {/* Compact 3-Column KPI Strip */}
          <div className="border-t border-[var(--border-subtle)] pt-4 grid grid-cols-3 divide-x divide-[var(--border-subtle)] text-center">
            <div className="px-1">
              <span className="block font-sans text-lg font-bold text-ink-primary">
                {yearsOfCraft}+ Yrs
              </span>
              <span className="font-mono text-[10px] uppercase tracking-[0.1em] text-ink-secondary">
                Craft
              </span>
            </div>
            <div className="px-1">
              <span className="block font-sans text-lg font-bold text-ink-primary">
                150+
              </span>
              <span className="font-mono text-[10px] uppercase tracking-[0.1em] text-ink-secondary">
                Projects
              </span>
            </div>
            <div className="px-1">
              <span className="block font-sans text-lg font-bold text-accent">
                100%
              </span>
              <span className="font-mono text-[10px] uppercase tracking-[0.1em] text-ink-secondary">
                On-Time
              </span>
            </div>
          </div>
        </div>

        <CurvedDivider variant="parabolic" fillClassName="fill-tonal" />
      </div>

      {/* ================================================================
          DESKTOP HERO (>= 1024px) — Strictly Preserved Original Design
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
              <p className="font-mono text-xs tracking-[0.14em] uppercase text-ink-secondary mb-6 flex items-center gap-3">
                <span className="inline-block w-8 h-px bg-accent" aria-hidden="true" />
                <span>Est. 2010 · Karachi, Pakistan</span>
              </p>
            </MaskedReveal>

            <MaskedReveal delay={0.08} immediate>
              <h1 className="font-serif text-[5.5rem] font-medium leading-[0.95] tracking-[-0.025em] text-ink-primary mb-7">
                Constructing{' '}
                <em className="italic font-normal text-accent inline">
                  Timeless
                </em>{' '}
                Architecture
              </h1>
            </MaskedReveal>

            <MaskedReveal delay={0.16} immediate>
              <p className="text-lg text-ink-secondary max-w-xl leading-relaxed mb-9">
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

        <div className="relative z-10 mt-6">
          <div className="container mx-auto px-8">
            <div className="border-t border-[var(--border-subtle)] py-6 grid grid-cols-3 gap-6">
              <div>
                <span className="block font-serif text-4xl font-medium text-ink-primary">
                  {yearsOfCraft}+ Years
                </span>
                <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-ink-secondary">
                  Years of Craft &amp; Delivery
                </span>
              </div>

              <div>
                <span className="block font-serif text-4xl font-medium text-ink-primary">
                  150+ Landmarks
                </span>
                <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-ink-secondary">
                  Residential, Commercial &amp; Industrial
                </span>
              </div>

              <div className="text-right">
                <span className="block font-serif text-3xl font-medium text-ink-primary">
                  Karachi, Pakistan
                </span>
                <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-accent">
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
