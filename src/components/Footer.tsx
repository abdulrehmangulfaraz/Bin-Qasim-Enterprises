import { ArrowUp } from 'lucide-react';
import { motion } from 'framer-motion';
import BrandLogo from './BrandLogo';
import { scrollToSection, scrollToTop } from '../lib/scroll';

const QUICK_LINKS = [
  { name: 'Home', id: 'home' },
  { name: 'About', id: 'about' },
  { name: 'Services', id: 'services' },
  { name: 'Projects', id: 'projects' },
  { name: 'Testimonials', id: 'testimonials' },
  { name: 'Contact', id: 'contact' },
];

const DISCIPLINES = [
  'Residential Construction',
  'Commercial Construction',
  'Industrial Projects',
  'Renovation Services',
  'Project Management',
  'Construction Consulting',
];

const Footer = () => {
  return (
    <footer className="relative bg-contrast text-[#9CA3AF] rounded-t-[2.5rem] sm:rounded-t-[3.5rem] md:rounded-t-[5rem] -mt-12 sm:-mt-20 pt-16 sm:pt-28 pb-6 overflow-hidden">
      <div className="container mx-auto px-4 sm:px-8 relative z-10">
        {/* Top Row: Brand & Magnetic Circular Scroll-to-Top */}
        <div className="flex flex-row items-center justify-between gap-4 pb-8 sm:pb-12 border-b border-white/10">
          <BrandLogo contrast />

          <motion.button
            type="button"
            onClick={scrollToTop}
            whileHover={{ scale: 1.06, y: -2 }}
            whileTap={{ scale: 0.95 }}
            aria-label="Scroll back to top"
            className="w-11 h-11 sm:w-12 sm:h-12 rounded-full bg-[#DF7A3B] hover:bg-[#F29356] text-[#14191F] flex items-center justify-center transition-colors shadow-lg shrink-0"
          >
            <ArrowUp size={19} />
          </motion.button>
        </div>

        {/* 4-Column Editorial Layout (2-col links grid on mobile) */}
        <div className="grid grid-cols-2 lg:grid-cols-12 gap-x-6 gap-y-10 py-10 sm:py-14">
          <div className="col-span-2 lg:col-span-4">
            <span className="block font-mono text-[11px] uppercase tracking-[0.14em] text-[#DF7A3B] mb-3">
              Est. 2010 · Karachi
            </span>
            <p className="text-sm leading-relaxed text-[#B4BAC2] max-w-sm">
              Constructing enduring residential, commercial, and industrial architecture
              across Pakistan—grounded in structural integrity and timeless proportion.
            </p>
          </div>

          <div className="col-span-1 lg:col-span-2">
            <h4 className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#F3EFE8] mb-4">
              Directory
            </h4>
            <ul className="space-y-2.5 text-sm text-[#B4BAC2]">
              {QUICK_LINKS.map((link) => (
                <li key={link.id}>
                  <button
                    type="button"
                    onClick={() => scrollToSection(link.id)}
                    className="hover:text-[#DF7A3B] transition-colors"
                  >
                    {link.name}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          <div className="col-span-1 lg:col-span-3">
            <h4 className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#F3EFE8] mb-4">
              Disciplines
            </h4>
            <ul className="space-y-2.5 text-sm text-[#B4BAC2]">
              {DISCIPLINES.map((service) => (
                <li key={service}>
                  <button
                    type="button"
                    onClick={() => scrollToSection('services')}
                    className="hover:text-[#DF7A3B] transition-colors text-left"
                  >
                    {service}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          <div className="col-span-2 lg:col-span-3">
            <h4 className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#F3EFE8] mb-4">
              Headquarters
            </h4>
            <div className="space-y-3 text-sm text-[#B4BAC2]">
              <p className="leading-relaxed">
                House # 998, 1st floor, Allah Wala Town, near Sufaid Masjid, Korangi Crossing,
                Karachi, Pakistan
              </p>
              <a
                href="tel:+923214853051"
                className="block text-[#F3EFE8] hover:text-[#DF7A3B] transition-colors"
              >
                +92 321 4853051
              </a>
              <a
                href="mailto:binqasim.enterprises.pk@gmail.com"
                className="block hover:text-[#DF7A3B] transition-colors break-all"
              >
                binqasim.enterprises.pk@gmail.com
              </a>
            </div>
          </div>
        </div>

        {/* Bottom Copyright Rule */}
        <div className="pt-6 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-2.5 font-mono text-[10px] sm:text-[11px] uppercase tracking-[0.12em] text-[#9CA3AF]/80 text-center sm:text-left">
          <p>&copy; {new Date().getFullYear()} Bin Qasim Enterprises. All rights reserved.</p>
          <p>Architectural &amp; Civil Construction</p>
        </div>
      </div>

      {/* Monumental Edge-to-Edge BIN QASIM Serif Watermark */}
      <div
        aria-hidden="true"
        className="pointer-events-none select-none mt-4 text-center overflow-hidden"
      >
        <span className="block font-serif font-semibold text-[clamp(3.2rem,17vw,14rem)] leading-[0.82] tracking-[-0.03em] text-[#F3EFE8]/[0.05] whitespace-nowrap">
          BIN QASIM
        </span>
      </div>
    </footer>
  );
};

export default Footer;
