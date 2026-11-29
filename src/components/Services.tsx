import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Plus, Minus, ArrowRight } from 'lucide-react';
import { SectionTitle } from './EditorialMotion';
import { scrollToSection } from '../lib/scroll';

const SERVICES = [
  {
    index: '01',
    title: 'Residential Construction',
    mode: 'With / Without Material',
    summary:
      'Bespoke villas, private estates, and multi-unit residential complexes executed with architectural sensitivity.',
    deliverables: [
      'Architectural & structural execution',
      'Curated grade-A material sourcing',
      'Turnkey interior finishing & handover',
    ],
    image:
      'https://images.pexels.com/photos/323780/pexels-photo-323780.jpeg?auto=compress&cs=tinysrgb&w=900&h=1200&fit=crop',
    caption: 'Bespoke Residential Estates',
  },
  {
    index: '02',
    title: 'Commercial Construction',
    mode: 'With / Without Material',
    summary:
      'Corporate headquarters, retail destinations, and contemporary workspaces built for enduring presence.',
    deliverables: [
      'High-span RCC & structural glazing',
      'Integrated MEP, HVAC & life-safety',
      'High-traffic facade & lobby finishes',
    ],
    image:
      'https://images.pexels.com/photos/443383/pexels-photo-443383.jpeg?auto=compress&cs=tinysrgb&w=900&h=1200&fit=crop',
    caption: 'Corporate & Mixed-Use Towers',
  },
  {
    index: '03',
    title: 'Industrial Projects',
    mode: 'With / Without Material',
    summary:
      'Textile plants, manufacturing facilities, and logistics warehouses built to heavy structural tolerances.',
    deliverables: [
      'Heavy-load industrial floor slabs',
      'Pre-engineered & conventional steel bays',
      'Strict OSHA-aligned site compliance',
    ],
    image:
      'https://images.pexels.com/photos/1216589/pexels-photo-1216589.jpeg?auto=compress&cs=tinysrgb&w=900&h=1200&fit=crop',
    caption: 'Industrial & Logistics Infrastructure',
  },
  {
    index: '04',
    title: 'Renovation Services',
    mode: 'With / Without Material',
    summary:
      'Structural retrofitting, facade revitalization, and interior re-imagining with minimal operational downtime.',
    deliverables: [
      'Structural strengthening & spatial flow',
      'Stone, timber & bronze material upgrades',
      'Phased low-disruption execution',
    ],
    image:
      'https://images.pexels.com/photos/1396122/pexels-photo-1396122.jpeg?auto=compress&cs=tinysrgb&w=900&h=1200&fit=crop',
    caption: 'Adaptive Restoration & Remodeling',
  },
  {
    index: '05',
    title: 'Project Management',
    mode: 'Turnkey Supervision',
    summary:
      'End-to-end civil supervision, contractor orchestration, BOQ verification, and milestone quality assurance.',
    deliverables: [
      'Dedicated resident site engineers',
      'Itemized BOQ & procurement auditing',
      'Weekly progress & QA inspection logs',
    ],
    image:
      'https://images.pexels.com/photos/2225617/pexels-photo-2225617.jpeg?auto=compress&cs=tinysrgb&w=900&h=1200&fit=crop',
    caption: 'Disciplined Site Governance',
  },
  {
    index: '06',
    title: 'Construction Consulting',
    mode: 'Technical Advisory',
    summary:
      'Pre-construction feasibility, structural value engineering, and accurate capital forecasting for stakeholders.',
    deliverables: [
      'Feasibility & soil engineering studies',
      'Detailed cost modeling & scheduling',
      'Building code & regulatory guidance',
    ],
    image:
      'https://images.pexels.com/photos/380769/pexels-photo-380769.jpeg?auto=compress&cs=tinysrgb&w=900&h=1200&fit=crop',
    caption: 'Feasibility & Value Engineering',
  },
];

const Services = () => {
  const [activeIndex, setActiveIndex] = useState<string>('01');
  const activeService = SERVICES.find((s) => s.index === activeIndex) ?? SERVICES[0];

  const handleMobileToggle = (index: string) => {
    setActiveIndex((prev) => (prev === index ? '' : index));
  };

  return (
    <section id="services" className="bg-canvas relative py-12 px-5 lg:py-24 lg:px-0">
      {/* ================================================================
          MOBILE & TABLET SERVICES (< 1024px) — Expandable Accordion List
          ================================================================ */}
      <div className="lg:hidden">
        <SectionTitle
          indexLabel="02 — Disciplines"
          title="Crafted Across Every"
          accentText="Architectural Scale"
          description="Tap any construction discipline below to preview deliverables and scope."
        />

        <div className="mt-7 border-t border-[var(--border-subtle)]">
          {SERVICES.map((service) => {
            const isOpen = activeIndex === service.index;

            return (
              <div
                key={service.index}
                className="border-b border-[var(--border-subtle)]"
              >
                <button
                  type="button"
                  onClick={() => handleMobileToggle(service.index)}
                  aria-expanded={isOpen}
                  className="w-full min-h-[60px] py-4 flex items-center justify-between gap-4 text-left"
                >
                  <div className="flex items-baseline gap-3.5 min-w-0">
                    <span className="font-mono text-[10px] tracking-[0.16em] text-accent shrink-0">
                      {service.index}
                    </span>
                    <div className="min-w-0">
                      <h3
                        className={`font-display text-[1.0625rem] leading-[1.3] tracking-[-0.015em] font-semibold transition-colors ${
                          isOpen ? 'text-accent' : 'text-ink-primary'
                        }`}
                      >
                        {service.title}
                      </h3>
                      <span className="block font-mono text-[10px] uppercase tracking-[0.14em] text-ink-secondary mt-0.5">
                        {service.mode}
                      </span>
                    </div>
                  </div>

                  <span
                    aria-hidden="true"
                    className={`w-10 h-10 rounded-full border border-[var(--border-subtle)] flex items-center justify-center shrink-0 text-accent transition-transform duration-300 ${
                      isOpen ? 'rotate-45 border-accent bg-accent/10' : 'rotate-0'
                    }`}
                  >
                    <Plus size={17} strokeWidth={1.5} />
                  </span>
                </button>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                      className="overflow-hidden"
                    >
                      <div className="pb-6 pt-1 pl-7">
                        <div className="relative aspect-[16/9] w-full rounded-2xl overflow-hidden bg-tonal mb-4">
                          <img
                            src={service.image}
                            alt={`${service.title} — ${service.caption}`}
                            loading="lazy"
                            className="w-full h-full object-cover"
                          />
                        </div>

                        <p className="font-sans text-[14px] leading-[1.65] text-ink-secondary mb-4">
                          {service.summary}
                        </p>

                        <ul className="space-y-2 mb-4">
                          {service.deliverables.map((item) => (
                            <li
                              key={item}
                              className="flex items-center gap-2.5 font-sans text-[14px] font-medium text-ink-primary"
                            >
                              <span
                                className="w-1.5 h-1.5 rounded-full bg-accent shrink-0"
                                aria-hidden="true"
                              />
                              <span>{item}</span>
                            </li>
                          ))}
                        </ul>

                        <button
                          type="button"
                          onClick={() => scrollToSection('contact')}
                          className="inline-flex items-center gap-2 min-h-[44px] font-sans text-[13px] font-medium tracking-[0.01em] text-accent transition-all duration-200 active:scale-[0.98]"
                        >
                          <span>Commission Scope</span>
                          <ArrowRight size={14} strokeWidth={1.5} />
                        </button>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </div>

      {/* ================================================================
          DESKTOP SERVICES (>= 1024px)
          ================================================================ */}
      <div className="hidden lg:block container mx-auto px-8 pb-12">
        <SectionTitle
          indexLabel="02 — Disciplines"
          title="Crafted Across Every"
          accentText="Architectural Scale"
          description="From residential sanctuaries to heavy-span industrial complexes, explore each discipline to inspect its engineering deliverables."
        />

        <div className="mt-14 grid grid-cols-12 gap-16 items-start">
          <div className="col-span-7 border-t border-[var(--border-subtle)]">
            {SERVICES.map((service) => {
              const isActive = activeIndex === service.index;

              return (
                <div
                  key={service.index}
                  onMouseEnter={() => setActiveIndex(service.index)}
                  className={`relative border-b border-[var(--border-subtle)] transition-colors duration-300 ${
                    isActive ? 'bg-tonal/55' : 'hover:bg-tonal/30'
                  }`}
                >
                  <span
                    aria-hidden="true"
                    className={`absolute left-0 top-0 bottom-0 w-[2px] bg-accent transition-opacity duration-300 ${
                      isActive ? 'opacity-100' : 'opacity-0'
                    }`}
                  />

                  <button
                    type="button"
                    onClick={() => setActiveIndex(service.index)}
                    aria-expanded={isActive}
                    className="w-full py-6 px-6 text-left flex items-start justify-between gap-6"
                  >
                    <div className="flex items-baseline gap-7">
                      <span className="font-mono text-[10px] tracking-[0.16em] text-accent shrink-0">
                        {service.index}
                      </span>
                      <div>
                        <div className="flex flex-wrap items-baseline gap-3">
                          <h3
                            className={`font-display text-[1.35rem] tracking-[-0.02em] font-semibold transition-colors ${
                              isActive ? 'text-accent' : 'text-ink-primary'
                            }`}
                          >
                            {service.title}
                          </h3>
                          <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-ink-secondary">
                            {service.mode}
                          </span>
                        </div>
                        <p className="font-sans text-[15px] xl:text-[16px] text-ink-secondary mt-2 leading-[1.7] max-w-[58ch]">
                          {service.summary}
                        </p>
                      </div>
                    </div>

                    <span
                      aria-hidden="true"
                      className={`mt-1 shrink-0 w-9 h-9 rounded-full border flex items-center justify-center transition-colors ${
                        isActive
                          ? 'border-accent text-accent'
                          : 'border-[var(--border-subtle)] text-ink-secondary'
                      }`}
                    >
                      {isActive ? (
                        <Minus size={15} strokeWidth={1.5} />
                      ) : (
                        <Plus size={15} strokeWidth={1.5} />
                      )}
                    </span>
                  </button>

                  <AnimatePresence initial={false}>
                    {isActive && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
                        className="overflow-hidden"
                      >
                        <div className="px-6 pb-6 pl-16 flex flex-row items-end justify-between gap-6">
                          <ul className="space-y-2">
                            {service.deliverables.map((item) => (
                              <li
                                key={item}
                                className="flex items-center gap-3 font-sans text-[14px] text-ink-primary"
                              >
                                <span
                                  className="w-1.5 h-1.5 rounded-full bg-accent shrink-0"
                                  aria-hidden="true"
                                />
                                <span>{item}</span>
                              </li>
                            ))}
                          </ul>

                          <button
                            type="button"
                            onClick={() => scrollToSection('contact')}
                            className="inline-flex items-center gap-2 font-sans text-[13px] font-medium tracking-[0.01em] text-accent hover:text-accent-hover transition-all duration-200 active:scale-[0.98] self-end shrink-0"
                          >
                            <span>Commission Scope</span>
                            <ArrowRight size={14} strokeWidth={1.5} />
                          </button>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>

          <div className="col-span-5">
            <div className="sticky top-28 w-full max-w-md ml-auto">
              <div className="relative h-[460px] xl:h-[500px] w-full rounded-t-[14rem] overflow-hidden bg-tonal">
                <AnimatePresence mode="wait">
                  <motion.img
                    key={activeService.index}
                    src={activeService.image}
                    alt={`${activeService.title} — ${activeService.caption}`}
                    initial={{ opacity: 0, scale: 1.04 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.98 }}
                    transition={{ duration: 0.42, ease: [0.22, 1, 0.36, 1] }}
                    className="w-full h-full object-cover"
                  />
                </AnimatePresence>
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/30 via-transparent to-transparent"
                />
              </div>

              <div className="mt-4 pt-3 border-t border-[var(--border-subtle)] flex items-baseline justify-between gap-4">
                <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-ink-primary">
                  {activeService.index} — {activeService.title.toUpperCase()}
                </span>
                <span className="font-display font-medium text-[14px] text-accent shrink-0">
                  {activeService.caption}
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Services;
