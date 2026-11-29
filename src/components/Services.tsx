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

  const handleRowClick = (index: string) => {
    setActiveIndex((prev) => (prev === index ? '' : index));
  };

  return (
    <section id="services" className="bg-canvas relative pt-12 sm:pt-20 pb-20 sm:pb-32">
      <div className="container mx-auto px-4 sm:px-8">
        <SectionTitle
          indexLabel="02 — Disciplines"
          title="Crafted Across Every"
          italicAccent="Architectural Scale"
          description="From residential sanctuaries to heavy-span industrial complexes, explore each discipline to inspect its engineering deliverables."
        />

        <div className="mt-10 lg:mt-16 grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Left: Full-Width Hairline Interactive Index */}
          <div className="lg:col-span-7 border-t border-[var(--border-subtle)]">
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
                    onClick={() => handleRowClick(service.index)}
                    aria-expanded={isActive}
                    className="w-full py-5 sm:py-7 px-3 sm:px-6 text-left flex items-start justify-between gap-3 sm:gap-6"
                  >
                    <div className="flex items-baseline gap-3 sm:gap-7 min-w-0">
                      <span className="font-mono text-xs text-accent shrink-0">
                        {service.index}
                      </span>
                      <div className="min-w-0">
                        <div className="flex flex-col sm:flex-row sm:flex-wrap sm:items-baseline gap-1 sm:gap-3">
                          <h3
                            className={`font-serif text-2xl sm:text-4xl font-medium transition-colors leading-tight ${
                              isActive ? 'text-accent' : 'text-ink-primary'
                            }`}
                          >
                            {service.title}
                          </h3>
                          <span className="font-mono text-[10px] uppercase tracking-[0.12em] text-ink-secondary">
                            {service.mode}
                          </span>
                        </div>
                        <p className="text-sm sm:text-base text-ink-secondary mt-2 leading-relaxed max-w-xl">
                          {service.summary}
                        </p>
                      </div>
                    </div>

                    <span
                      aria-hidden="true"
                      className={`mt-1 shrink-0 w-8 h-8 sm:w-9 sm:h-9 rounded-full border flex items-center justify-center transition-colors ${
                        isActive
                          ? 'border-accent text-accent'
                          : 'border-[var(--border-subtle)] text-ink-secondary'
                      }`}
                    >
                      {isActive ? <Minus size={15} /> : <Plus size={15} />}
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
                        <div className="px-3 sm:px-6 pb-6 sm:pb-7 pl-8 sm:pl-16">
                          {/* Compact Mobile Architectural Preview Image */}
                          <div className="lg:hidden mb-4 rounded-xl overflow-hidden aspect-[16/9] bg-tonal relative">
                            <img
                              src={service.image}
                              alt={`${service.title} — ${service.caption}`}
                              loading="lazy"
                              className="w-full h-full object-cover"
                            />
                            <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/45 via-transparent to-transparent" />
                            <span className="absolute bottom-2.5 left-3 font-serif italic text-lg text-[#F6F3EE]">
                              {service.caption}
                            </span>
                          </div>

                          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-5 sm:gap-6">
                            <ul className="space-y-2">
                              {service.deliverables.map((item) => (
                                <li
                                  key={item}
                                  className="flex items-center gap-3 text-sm text-ink-primary"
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
                              className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.14em] text-accent hover:text-accent-hover transition-colors self-start sm:self-end shrink-0"
                            >
                              <span>Commission Scope</span>
                              <ArrowRight size={14} />
                            </button>
                          </div>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>

          {/* Right: Taller Sticky Arched Architectural Preview Image + Caption Below (Desktop) */}
          <div className="lg:col-span-5 hidden lg:block">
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

              {/* Refined Monospace Caption Underneath the Arch */}
              <div className="mt-4 pt-3 border-t border-[var(--border-subtle)] flex items-baseline justify-between gap-4">
                <span className="font-mono text-xs uppercase tracking-[0.14em] text-ink-primary">
                  {activeService.index} — {activeService.title.toUpperCase()}
                </span>
                <span className="font-serif italic text-base text-accent shrink-0">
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
