import { useState, useEffect } from 'react';
import { Menu, X, Phone, ArrowUpRight } from 'lucide-react';
import { motion, AnimatePresence, useScroll, useSpring } from 'framer-motion';
import BrandLogo from './BrandLogo';
import ThemeToggle from './ThemeToggle';
import { getLenis, scrollToSection } from '../lib/scroll';

const NAV_LINKS = [
  { name: 'Home', id: 'home' },
  { name: 'About', id: 'about' },
  { name: 'Services', id: 'services' },
  { name: 'Projects', id: 'projects' },
  { name: 'Testimonials', id: 'testimonials' },
  { name: 'Contact', id: 'contact' },
] as const;

const Header = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [activeLink, setActiveLink] = useState('home');

  const { scrollYProgress } = useScroll();
  const readingScaleX = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 30,
    restDelta: 0.001,
  });

  useEffect(() => {
    const handleScroll = () => {
      const scrollY = window.scrollY;
      setIsScrolled(scrollY > 36);

      let currentSection = 'home';
      for (const link of NAV_LINKS) {
        const element = document.getElementById(link.id);
        if (element && element.offsetTop <= scrollY + 150) {
          currentSection = link.id;
        }
      }
      setActiveLink(currentSection);
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const lenis = getLenis();
    if (isOpen) {
      document.body.style.overflow = 'hidden';
      lenis?.stop();
    } else {
      document.body.style.overflow = '';
      lenis?.start();
    }

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape' && isOpen) {
        setIsOpen(false);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = '';
      lenis?.start();
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen]);

  const handleNavClick = (sectionId: string) => {
    setIsOpen(false);
    window.setTimeout(() => {
      scrollToSection(sectionId);
    }, 30);
  };

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          isScrolled
            ? 'bg-canvas/85 backdrop-blur-md border-b border-[var(--border-subtle)] py-3'
            : 'bg-transparent py-5'
        }`}
      >
        <div className="container mx-auto px-4 sm:px-8 flex items-center justify-between gap-4">
          <button
            type="button"
            onClick={() => handleNavClick('home')}
            aria-label="Bin Qasim Enterprises — Back to top"
            className="text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-accent rounded-lg"
          >
            <BrandLogo />
          </button>

          {/* Editorial Navigation */}
          <nav aria-label="Primary Navigation" className="hidden lg:flex items-center gap-7">
            {NAV_LINKS.map((item) => {
              const isActive = activeLink === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handleNavClick(item.id)}
                  className={`group relative py-1.5 text-sm font-medium transition-colors duration-200 ${
                    isActive
                      ? 'text-ink-primary'
                      : 'text-ink-secondary hover:text-ink-primary'
                  }`}
                >
                  <span>{item.name}</span>
                  <span
                    aria-hidden="true"
                    className={`absolute left-0 right-0 bottom-0 h-px bg-accent origin-left transition-transform duration-300 ${
                      isActive ? 'scale-x-100' : 'scale-x-0 group-hover:scale-x-100'
                    }`}
                  />
                </button>
              );
            })}
          </nav>

          {/* Desktop Actions */}
          <div className="hidden lg:flex items-center gap-4">
            <a
              href="tel:+923214853051"
              className="inline-flex items-center gap-1.5 font-mono text-xs text-ink-secondary hover:text-accent transition-colors"
            >
              <Phone size={13} className="text-accent" />
              <span>+92 321 4853051</span>
            </a>

            <ThemeToggle />

            <button
              type="button"
              onClick={() => handleNavClick('contact')}
              className="inline-flex items-center gap-1.5 bg-accent hover:bg-accent-hover text-[#F6F3EE] text-sm font-medium px-5 py-2.5 rounded-full transition-colors duration-200"
            >
              <span>Get a Quote</span>
              <ArrowUpRight size={15} />
            </button>
          </div>

          {/* Mobile Actions */}
          <div className="lg:hidden flex items-center gap-2.5">
            <ThemeToggle />
            <button
              type="button"
              onClick={() => setIsOpen((prev) => !prev)}
              aria-label={isOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={isOpen}
              className="inline-flex items-center justify-center w-10 h-10 rounded-full border border-[var(--border-subtle)] bg-tonal/80 text-ink-primary hover:border-accent/60 transition-colors"
            >
              {isOpen ? <X size={19} /> : <Menu size={19} />}
            </button>
          </div>
        </div>

        {/* 2px Smooth Architectural Reading Progress Line */}
        <motion.div
          aria-hidden="true"
          style={{ scaleX: readingScaleX }}
          className="absolute bottom-0 left-0 right-0 h-[2px] bg-accent origin-left pointer-events-none"
        />
      </header>

      {/* Full-Screen Sculptural Mobile Menu Drawer */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 z-40 lg:hidden bg-canvas bg-drafting-grid flex flex-col justify-between pt-24 pb-8 px-5 sm:px-8 overflow-y-auto"
          >
            <nav aria-label="Mobile Navigation" className="flex flex-col">
              <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-accent mb-4">
                Directory
              </span>

              {NAV_LINKS.map((item, idx) => {
                const isActive = activeLink === item.id;
                return (
                  <motion.button
                    key={item.id}
                    type="button"
                    onClick={() => handleNavClick(item.id)}
                    initial={{ opacity: 0, y: 16 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{
                      delay: 0.04 * idx,
                      duration: 0.35,
                      ease: [0.22, 1, 0.36, 1],
                    }}
                    className="group flex items-baseline justify-between py-3.5 sm:py-4 border-b border-[var(--border-subtle)] text-left"
                  >
                    <span
                      className={`font-serif text-3xl sm:text-5xl font-medium transition-colors ${
                        isActive
                          ? 'italic text-accent'
                          : 'text-ink-primary group-hover:text-accent'
                      }`}
                    >
                      {item.name}
                    </span>
                    <span className="font-mono text-xs text-ink-secondary">
                      0{idx + 1}
                    </span>
                  </motion.button>
                );
              })}
            </nav>

            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.25, duration: 0.3 }}
              className="mt-6 pt-4 flex flex-col gap-3"
            >
              <a
                href="tel:+923214853051"
                className="inline-flex items-center justify-center gap-2 font-mono text-xs text-ink-primary py-3 rounded-full border border-[var(--border-subtle)]"
              >
                <Phone size={14} className="text-accent" />
                <span>+92 321 4853051</span>
              </a>
              <button
                type="button"
                onClick={() => handleNavClick('contact')}
                className="w-full inline-flex items-center justify-center gap-2 bg-accent hover:bg-accent-hover text-[#F6F3EE] font-medium py-3.5 rounded-full transition-colors"
              >
                <span>Request Consultation</span>
                <ArrowUpRight size={17} />
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default Header;
