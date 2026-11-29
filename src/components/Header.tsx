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
            ? 'bg-canvas/85 backdrop-blur-md border-b border-[var(--border-subtle)] h-16 lg:h-auto lg:py-3'
            : 'bg-canvas/75 backdrop-blur-md lg:bg-transparent lg:backdrop-blur-none h-16 lg:h-auto lg:py-5 border-b border-[var(--border-subtle)] lg:border-b-0'
        }`}
      >
        <div className="container mx-auto h-full lg:h-auto px-4 lg:px-8 flex items-center justify-between gap-4">
          <button
            type="button"
            onClick={() => handleNavClick('home')}
            aria-label="Bin Qasim Enterprises — Back to top"
            className="text-left min-h-[44px] flex items-center focus:outline-none focus-visible:ring-2 focus-visible:ring-accent rounded-lg"
          >
            <BrandLogo />
          </button>

          {/* Desktop Navigation */}
          <nav aria-label="Primary Navigation" className="hidden lg:flex items-center gap-7">
            {NAV_LINKS.map((item) => {
              const isActive = activeLink === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handleNavClick(item.id)}
                  className={`group relative py-1.5 font-sans text-[14px] font-medium transition-colors duration-200 ${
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
              className="inline-flex items-center gap-1.5 font-mono text-[11px] text-ink-secondary hover:text-accent transition-colors"
            >
              <Phone size={13} strokeWidth={1.5} className="text-accent" />
              <span>+92 321 4853051</span>
            </a>

            <ThemeToggle />

            <button
              type="button"
              onClick={() => handleNavClick('contact')}
              className="inline-flex items-center gap-1.5 bg-accent hover:bg-accent-hover text-[#F6F3EE] font-sans text-[13px] font-medium tracking-[0.01em] px-5 py-2.5 rounded-full transition-all duration-200 hover:-translate-y-0.5 active:scale-[0.98]"
            >
              <span>Get a Quote</span>
              <ArrowUpRight size={15} strokeWidth={1.5} />
            </button>
          </div>

          {/* Mobile Right Cluster */}
          <div className="lg:hidden flex items-center gap-2">
            <ThemeToggle />
            <button
              type="button"
              onClick={() => setIsOpen((prev) => !prev)}
              aria-label={isOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={isOpen}
              className="inline-flex items-center justify-center gap-1.5 min-h-[44px] min-w-[44px] px-3.5 rounded-full border border-[var(--border-subtle)] bg-tonal/80 text-ink-primary hover:border-accent/60 transition-all duration-200 active:scale-[0.98]"
            >
              {isOpen ? (
                <X size={17} strokeWidth={1.5} />
              ) : (
                <Menu size={17} strokeWidth={1.5} />
              )}
              <span className="font-mono text-[10px] uppercase tracking-[0.14em]">
                {isOpen ? 'Close' : 'Menu'}
              </span>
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

      {/* Full-Screen Mobile Drawer */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', stiffness: 320, damping: 34 }}
            className="fixed inset-0 z-40 lg:hidden bg-canvas flex flex-col justify-between pt-20 pb-6 px-5 overflow-y-auto"
          >
            <nav aria-label="Mobile Navigation" className="flex flex-col mt-2">
              <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-accent mb-3">
                Navigation // Index
              </span>

              {NAV_LINKS.map((item, idx) => {
                const isActive = activeLink === item.id;
                return (
                  <motion.button
                    key={item.id}
                    type="button"
                    onClick={() => handleNavClick(item.id)}
                    initial={{ opacity: 0, x: 16 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.04 * idx, duration: 0.3 }}
                    className="flex items-center justify-between min-h-[52px] py-3 border-b border-[var(--border-subtle)] text-left"
                  >
                    <div className="flex items-center gap-3">
                      <span
                        aria-hidden="true"
                        className={`w-1.5 h-1.5 rounded-full transition-colors ${
                          isActive ? 'bg-accent' : 'bg-transparent'
                        }`}
                      />
                      <span
                        className={`font-display text-[1.25rem] font-semibold tracking-[-0.02em] transition-colors ${
                          isActive ? 'text-accent' : 'text-ink-primary'
                        }`}
                      >
                        {item.name}
                      </span>
                    </div>
                    <span className="font-mono text-[10px] tracking-[0.16em] text-ink-secondary">
                      0{idx + 1}
                    </span>
                  </motion.button>
                );
              })}
            </nav>

            <div className="mt-6 pt-5 border-t border-[var(--border-subtle)] grid grid-cols-2 gap-3">
              <a
                href="tel:+923214853051"
                className="inline-flex items-center justify-center gap-2 min-h-[48px] rounded-full border border-[var(--border-subtle)] bg-tonal/60 font-sans text-[13px] font-medium tracking-[0.01em] text-ink-primary transition-all duration-200 active:scale-[0.98]"
              >
                <Phone size={15} strokeWidth={1.5} className="text-accent" />
                <span>Call Now</span>
              </a>
              <button
                type="button"
                onClick={() => handleNavClick('contact')}
                className="inline-flex items-center justify-center gap-1.5 min-h-[48px] rounded-full bg-accent hover:bg-accent-hover text-[#F6F3EE] font-sans text-[13px] font-medium tracking-[0.01em] transition-all duration-200 active:scale-[0.98]"
              >
                <span>Get a Quote</span>
                <ArrowUpRight size={15} strokeWidth={1.5} />
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default Header;
