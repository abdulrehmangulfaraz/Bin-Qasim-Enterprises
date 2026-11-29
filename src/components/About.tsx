import { useState, useRef } from 'react';
import { motion, AnimatePresence, useScroll, useTransform } from 'framer-motion';
import CurvedDivider from './CurvedDivider';
import { SectionTitle, MaskedReveal } from './EditorialMotion';

const PRINCIPLES = [
  {
    code: '01',
    title: 'Licensed Civil Contractors',
    detail: 'Registered engineering governance and full site safety compliance.',
  },
  {
    code: '02',
    title: 'Curated Structural Materials',
    detail: 'Laboratory-tested steel, concrete mix ratios, and lasting finishes.',
  },
  {
    code: '03',
    title: 'Predictable Milestone Schedules',
    detail: 'Transparent BOQ execution with strict phase-by-phase handovers.',
  },
  {
    code: '04',
    title: 'Dedicated Site Supervision',
    detail: 'Continuous client reporting from excavation through final commissioning.',
  },
];

const MARQUEE_ITEMS = [
  'PEC Certified',
  'ISO 9001',
  'Best Commercial Builder',
  'Safety Excellence',
  'Turnkey & Grey Structure',
  'Est. 2010 Karachi',
];

const About = () => {
  const [activeTab, setActiveTab] = useState<'mission' | 'vision'>('mission');
  const imageFrameRef = useRef<HTMLDivElement>(null);
  const yearsOfCraft = new Date().getFullYear() - 2010;

  const { scrollYProgress } = useScroll({
    target: imageFrameRef,
    offset: ['start end', 'end start'],
  });
  const imageY = useTransform(scrollYProgress, [0, 1], ['-8%', '8%']);

  return (
    <section id="about" className="bg-tonal relative pt-14 sm:pt-20">
      <div className="container mx-auto px-4 sm:px-8 pb-16 sm:pb-24">
        {/* Editorial Magazine Spread */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          {/* Left: Manifesto & Hairline Principles */}
          <div className="lg:col-span-6">
            <SectionTitle
              indexLabel="01 — Heritage & Philosophy"
              title="Shaping Space with"
              italicAccent="Quiet Permanence"
              description="Founded in 2010, Bin Qasim Enterprises approaches every build as a lasting civic artifact—balancing timeless architectural proportion with disciplined structural execution."
            />

            <div className="mt-10 border-t border-[var(--border-subtle)]">
              {PRINCIPLES.map((item, idx) => (
                <motion.div
                  key={item.code}
                  initial={{ opacity: 0, y: 14 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 'some' }}
                  transition={{ duration: 0.5, delay: 0.05 * idx }}
                  className="py-5 border-b border-[var(--border-subtle)] flex items-baseline gap-5"
                >
                  <span className="font-mono text-xs text-accent shrink-0">{item.code}</span>
                  <div>
                    <h3 className="font-serif text-2xl font-medium text-ink-primary">
                      {item.title}
                    </h3>
                    <p className="text-sm text-ink-secondary mt-1 leading-relaxed">
                      {item.detail}
                    </p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Right: Arched Architectural Structure Photography Frame */}
          <div className="lg:col-span-6 lg:pl-8">
            <div ref={imageFrameRef} className="relative max-w-xs sm:max-w-md lg:max-w-lg mx-auto">
              <div
                data-cursor="CRAFT"
                className="relative aspect-[4/5] w-full rounded-t-full overflow-hidden"
              >
                <motion.img
                  style={{ y: imageY, scale: 1.14 }}
                  src="https://images.pexels.com/photos/443383/pexels-photo-443383.jpeg?auto=compress&cs=tinysrgb&w=1000&h=1250&fit=crop"
                  alt="Monumental steel and glass architectural tower engineered by Bin Qasim Enterprises"
                  loading="lazy"
                  className="w-full h-full object-cover"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/35 via-transparent to-transparent"
                />
              </div>

              {/* Unboxed Typographic Signature */}
              <MaskedReveal delay={0.12} className="mt-6">
                <div className="flex items-baseline justify-between gap-4 border-b border-[var(--border-subtle)] pb-4">
                  <div>
                    <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-accent block">
                      EST. 2010 // KARACHI
                    </span>
                    <span className="font-serif text-2xl sm:text-4xl italic text-ink-primary">
                      {yearsOfCraft}+ Years of Craft
                    </span>
                  </div>
                  <span className="font-mono text-xs text-ink-secondary">
                    FIG. A1
                  </span>
                </div>
              </MaskedReveal>
            </div>
          </div>
        </div>

        {/* Open Two-Column Mission & Vision Tabs (Zero Boxes) */}
        <div className="mt-14 sm:mt-24 pt-10 sm:pt-12 border-t border-[var(--border-subtle)]">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
            <div className="lg:col-span-4 flex flex-row flex-wrap lg:flex-col gap-6 sm:gap-8">
              {(['mission', 'vision'] as const).map((tab) => {
                const isSelected = activeTab === tab;
                return (
                  <button
                    key={tab}
                    type="button"
                    onClick={() => setActiveTab(tab)}
                    className="relative text-left pb-3 group"
                  >
                    <span className="block font-mono text-[10px] sm:text-[11px] uppercase tracking-[0.14em] text-ink-secondary mb-1">
                      {tab === 'mission' ? 'Directive 01' : 'Directive 02'}
                    </span>
                    <span
                      className={`font-serif text-2xl sm:text-4xl whitespace-nowrap transition-colors duration-200 ${
                        isSelected
                          ? 'italic text-accent'
                          : 'text-ink-primary group-hover:text-accent'
                      }`}
                    >
                      {tab === 'mission' ? 'Our Mission' : 'Our Vision'}
                    </span>
                    {isSelected && (
                      <motion.span
                        layoutId="missionVisionRule"
                        transition={{ type: 'spring', stiffness: 320, damping: 30 }}
                        className="absolute left-0 right-0 bottom-0 h-[2px] bg-accent"
                      />
                    )}
                  </button>
                );
              })}
            </div>

            <div className="lg:col-span-8 min-h-[130px]">
              <AnimatePresence mode="wait">
                {activeTab === 'mission' ? (
                  <motion.div
                    key="mission"
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    transition={{ duration: 0.3 }}
                  >
                    <p className="font-serif text-2xl sm:text-3xl lg:text-4xl leading-[1.3] text-ink-primary">
                      To deliver enduring architectural and civil solutions that exceed client
                      expectations—anchored in structural safety, verified material integrity,
                      and disciplined schedule delivery.
                    </p>
                  </motion.div>
                ) : (
                  <motion.div
                    key="vision"
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    transition={{ duration: 0.3 }}
                  >
                    <p className="font-serif text-2xl sm:text-3xl lg:text-4xl leading-[1.3] text-ink-primary">
                      To stand as Pakistan&apos;s benchmark construction atelier—celebrated for
                      refined architectural craft, sustainable engineering, and spaces that elevate
                      everyday life across generations.
                    </p>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>
        </div>
      </div>

      {/* Continuous Slow-Scrolling Editorial Certifications Marquee */}
      <div className="group/marquee border-y border-[var(--border-subtle)] py-5 overflow-hidden bg-tonal">
        <div className="flex w-max animate-marquee">
          {[0, 1].map((dupIdx) => (
            <div key={dupIdx} className="flex items-center shrink-0">
              {MARQUEE_ITEMS.map((item) => (
                <div key={`${dupIdx}-${item}`} className="flex items-center">
                  <span className="font-serif italic text-xl sm:text-3xl text-ink-primary px-5 sm:px-10 whitespace-nowrap">
                    {item}
                  </span>
                  <span className="text-accent text-lg" aria-hidden="true">
                    •
                  </span>
                </div>
              ))}
            </div>
          ))}
        </div>
      </div>

      {/* Sweeping Arch Transition into Services (Canvas Primary) */}
      <CurvedDivider variant="arch" fillClassName="fill-canvas" className="mt-8 sm:mt-12" />
    </section>
  );
};

export default About;
