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
    <section id="about" className="bg-tonal relative pt-10 lg:pt-20">
      {/* ================================================================
          MOBILE & TABLET ABOUT (< 1024px)
          ================================================================ */}
      <div className="lg:hidden px-5 py-12 pt-4">
        <SectionTitle
          indexLabel="01 — Heritage & Philosophy"
          title="Shaping Space with"
          accentText="Quiet Permanence"
        />

        <div className="relative mt-6 aspect-[16/10] w-full rounded-2xl overflow-hidden bg-canvas">
          <img
            src="https://images.pexels.com/photos/443383/pexels-photo-443383.jpeg?auto=compress&cs=tinysrgb&w=1000&h=625&fit=crop"
            alt="Monumental steel and glass architectural tower engineered by Bin Qasim Enterprises"
            loading="lazy"
            className="w-full h-full object-cover"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/45 via-transparent to-transparent"
          />
          <div className="absolute bottom-3 left-3 px-3.5 py-1.5 rounded-full bg-canvas/85 backdrop-blur-md border border-[var(--border-subtle)]">
            <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-ink-primary">
              EST. 2010 · {yearsOfCraft}+ YEARS
            </span>
          </div>
        </div>

        <p className="mt-5 font-sans text-[14px] leading-[1.65] text-ink-secondary">
          Founded in 2010 in Karachi, Bin Qasim Enterprises approaches every build as a
          lasting civic landmark—uniting structural discipline, laboratory-tested materials,
          and transparent BOQ delivery across Pakistan.
        </p>

        <div className="mt-6 border-t border-[var(--border-subtle)] divide-y divide-[var(--border-subtle)]">
          {PRINCIPLES.map((item) => (
            <div key={item.code} className="py-3.5 flex items-baseline gap-3.5">
              <span className="font-mono text-[10px] tracking-[0.16em] text-accent shrink-0">
                {item.code}
              </span>
              <div>
                <h3 className="font-display text-[1.0625rem] leading-[1.3] tracking-[-0.015em] font-semibold text-ink-primary">
                  {item.title}
                </h3>
                <p className="font-sans text-[14px] text-ink-secondary mt-0.5 leading-[1.65]">
                  {item.detail}
                </p>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-8 pt-6 border-t border-[var(--border-subtle)]">
          <div className="inline-flex w-full rounded-full p-1 bg-canvas/70 border border-[var(--border-subtle)] mb-5">
            {(['mission', 'vision'] as const).map((tab) => {
              const isSelected = activeTab === tab;
              return (
                <button
                  key={tab}
                  type="button"
                  onClick={() => setActiveTab(tab)}
                  className={`relative flex-1 min-h-[44px] rounded-full font-sans text-[13px] font-medium tracking-[0.01em] transition-all duration-200 active:scale-[0.98] ${
                    isSelected ? 'text-[#F6F3EE]' : 'text-ink-secondary'
                  }`}
                >
                  {isSelected && (
                    <motion.span
                      layoutId="mobileMissionVisionPill"
                      transition={{ type: 'spring', stiffness: 360, damping: 32 }}
                      className="absolute inset-0 rounded-full bg-accent"
                    />
                  )}
                  <span className="relative z-10">
                    {tab === 'mission' ? 'Our Mission' : 'Our Vision'}
                  </span>
                </button>
              );
            })}
          </div>

          <div className="min-h-[92px]">
            <AnimatePresence mode="wait">
              {activeTab === 'mission' ? (
                <motion.p
                  key="m-mission"
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.25 }}
                  className="font-sans text-[14px] leading-[1.65] font-medium text-ink-primary"
                >
                  To deliver enduring architectural and civil solutions that exceed client
                  expectations—anchored in structural safety, verified material integrity,
                  and disciplined schedule delivery.
                </motion.p>
              ) : (
                <motion.p
                  key="m-vision"
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.25 }}
                  className="font-sans text-[14px] leading-[1.65] font-medium text-ink-primary"
                >
                  To stand as Pakistan&apos;s benchmark construction atelier—celebrated for
                  refined architectural craft, sustainable engineering, and spaces that elevate
                  everyday life across generations.
                </motion.p>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>

      {/* ================================================================
          DESKTOP ABOUT (>= 1024px)
          ================================================================ */}
      <div className="hidden lg:block container mx-auto px-8 pb-24">
        <div className="grid grid-cols-12 gap-16 items-center">
          <div className="col-span-6">
            <SectionTitle
              indexLabel="01 — Heritage & Philosophy"
              title="Shaping Space with"
              accentText="Quiet Permanence"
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
                  <span className="font-mono text-[10px] tracking-[0.16em] text-accent shrink-0">
                    {item.code}
                  </span>
                  <div>
                    <h3 className="font-display text-[1.35rem] tracking-[-0.02em] font-semibold text-ink-primary">
                      {item.title}
                    </h3>
                    <p className="font-sans text-[15px] xl:text-[16px] text-ink-secondary mt-1 leading-[1.7] max-w-[58ch]">
                      {item.detail}
                    </p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>

          <div className="col-span-6 pl-8">
            <div ref={imageFrameRef} className="relative max-w-lg mx-auto">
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

              <MaskedReveal delay={0.12} className="mt-6">
                <div className="flex items-baseline justify-between gap-4 border-b border-[var(--border-subtle)] pb-4">
                  <div>
                    <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-accent block mb-1">
                      EST. 2010 // KARACHI
                    </span>
                    <span className="font-display text-[1.85rem] font-semibold tracking-[-0.025em] text-ink-primary">
                      {yearsOfCraft}+ Years of Craft
                    </span>
                  </div>
                  <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-ink-secondary">
                    FIG. A1
                  </span>
                </div>
              </MaskedReveal>
            </div>
          </div>
        </div>

        <div className="mt-24 pt-12 border-t border-[var(--border-subtle)]">
          <div className="grid grid-cols-12 gap-12 items-start">
            <div className="col-span-4 flex flex-col gap-8">
              {(['mission', 'vision'] as const).map((tab) => {
                const isSelected = activeTab === tab;
                return (
                  <button
                    key={tab}
                    type="button"
                    onClick={() => setActiveTab(tab)}
                    className="relative text-left pb-3 group"
                  >
                    <span className="block font-mono text-[10px] uppercase tracking-[0.16em] text-ink-secondary mb-1">
                      {tab === 'mission' ? 'Directive 01' : 'Directive 02'}
                    </span>
                    <span
                      className={`font-display text-[1.75rem] font-semibold tracking-[-0.025em] whitespace-nowrap transition-colors duration-200 ${
                        isSelected
                          ? 'text-accent'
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

            <div className="col-span-8 min-h-[120px]">
              <AnimatePresence mode="wait">
                {activeTab === 'mission' ? (
                  <motion.div
                    key="mission"
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    transition={{ duration: 0.3 }}
                  >
                    <p className="font-display text-[1.65rem] xl:text-[1.85rem] leading-[1.45] tracking-[-0.015em] font-medium text-ink-primary max-w-[58ch]">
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
                    <p className="font-display text-[1.65rem] xl:text-[1.85rem] leading-[1.45] tracking-[-0.015em] font-medium text-ink-primary max-w-[58ch]">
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
      <div className="group/marquee border-y border-[var(--border-subtle)] py-4 lg:py-5 overflow-hidden bg-tonal">
        <div className="flex w-max animate-marquee">
          {[0, 1].map((dupIdx) => (
            <div key={dupIdx} className="flex items-center shrink-0">
              {MARQUEE_ITEMS.map((item) => (
                <div key={`${dupIdx}-${item}`} className="flex items-center">
                  <span className="font-display font-semibold text-[1.0625rem] lg:text-[1.35rem] tracking-[-0.02em] text-ink-primary px-5 lg:px-10 whitespace-nowrap">
                    {item}
                  </span>
                  <span className="text-accent text-base lg:text-lg" aria-hidden="true">
                    •
                  </span>
                </div>
              ))}
            </div>
          ))}
        </div>
      </div>

      <CurvedDivider variant="arch" fillClassName="fill-canvas" className="mt-6 lg:mt-12" />
    </section>
  );
};

export default About;
