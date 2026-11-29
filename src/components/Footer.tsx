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
    <footer className="relative bg-contrast text-[#9CA3AF] rounded-t-[2rem] lg:rounded-t-[5rem] -mt-8 lg:-mt-20 overflow-hidden">
      {/* ================================================================
          MOBILE & TABLET FOOTER (< 1024px) — Compact Dark Finale
          ================================================================ */}
      <div className="lg:hidden px-5 pt-12 pb-6 relative z-10">
        <div className="flex items-center justify-between gap-4 pb-8 border-b border-white/10">
          <BrandLogo contrast />

          <button
            type="button"
            onClick={scrollToTop}
            aria-label="Scroll back to top"
            className="min-w-[44px] min-h-[44px] rounded-full bg-[#DF7A3B] hover:bg-[#F29356] text-[#14191F] flex items-center justify-center transition-colors shadow-lg shrink-0"
          >
            <ArrowUp size={19} />
          </button>
        </div>

        <p className="mt-7 text-sm leading-relaxed text-[#B4BAC2]">
          Constructing enduring residential, commercial, and industrial architecture
          across Pakistan since 2010.
        </p>

        {/* Clean 2-Column Grid for Quick Links & Services */}
        <div className="mt-8 grid grid-cols-2 gap-6">
          <div>
            <h4 className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#F3EFE8] mb-3">
              Quick Links
            </h4>
            <ul className="space-y-1 text-sm text-[#B4BAC2]">
              {QUICK_LINKS.map((link) => (
                <li key={link.id}>
                  <button
                    type="button"
                    onClick={() => scrollToSection(link.id)}
                    className="min-h-[36px] flex items-center hover:text-[#DF7A3B] transition-colors"
                  >
                    {link.name}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#F3EFE8] mb-3">
              Services
            </h4>
            <ul className="space-y-1 text-sm text-[#B4BAC2]">
              {DISCIPLINES.map((service) => (
                <li key={service}>
                  <button
                    type="button"
                    onClick={() => scrollToSection('services')}
                    className="min-h-[36px] flex items-center text-left hover:text-[#DF7A3B] transition-colors"
                  >
                    {service}
                  </button>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Contact Details */}
        <div className="mt-8 pt-6 border-t border-white/10 space-y-2 text-sm text-[#B4BAC2]">
          <span className="block font-mono text-[10px] uppercase tracking-[0.14em] text-[#DF7A3B]">
            Karachi Headquarters
          </span>
          <p className="leading-relaxed">
            House # 998, 1st floor, Allah Wala Town, near Sufaid Masjid, Korangi Crossing,
            Karachi, Pakistan
          </p>
          <div className="flex flex-wrap gap-x-5 gap-y-2 pt-1">
            <a href="tel:+923214853051" className="text-[#F3EFE8] font-medium">
              +92 321 4853051
            </a>
            <a
              href="mailto:binqasim.enterprises.pk@gmail.com"
              className="text-[#B4BAC2] break-all"
            >
              binqasim.enterprises.pk@gmail.com
            </a>
          </div>
        </div>

        <div className="mt-7 pt-5 border-t border-white/10 text-center font-mono text-[10px] uppercase tracking-[0.12em] text-[#9CA3AF]/80">
          <p>&copy; {new Date().getFullYear()} Bin Qasim Enterprises. All rights reserved.</p>
        </div>

        {/* Cleanly Scaled Subtle Mobile Watermark */}
        <div
          aria-hidden="true"
          className="pointer-events-none select-none mt-4 text-center overflow-hidden"
        >
          <span className="block font-sans font-bold text-[clamp(2.75rem,15vw,4.75rem)] leading-[0.88] tracking-[-0.04em] text-[#F3EFE8]/[0.05] whitespace-nowrap">
            BIN QASIM
          </span>
        </div>
      </div>

      {/* ================================================================
          DESKTOP FOOTER (>= 1024px) — Strictly Preserved Original Design
          ================================================================ */}
      <div className="hidden lg:block pt-28 pb-6">
        <div className="container mx-auto px-8 relative z-10">
          <div className="flex flex-row items-center justify-between gap-6 pb-12 border-b border-white/10">
            <BrandLogo contrast />

            <motion.button
              type="button"
              onClick={scrollToTop}
              whileHover={{ scale: 1.06, y: -2 }}
              whileTap={{ scale: 0.95 }}
              aria-label="Scroll back to top"
              className="w-12 h-12 rounded-full bg-[#DF7A3B] hover:bg-[#F29356] text-[#14191F] flex items-center justify-center transition-colors shadow-lg shrink-0"
            >
              <ArrowUp size={20} />
            </motion.button>
          </div>

          <div className="grid grid-cols-12 gap-10 py-14">
            <div className="col-span-4">
              <span className="block font-mono text-[11px] uppercase tracking-[0.14em] text-[#DF7A3B] mb-3">
                Est. 2010 · Karachi
              </span>
              <p className="text-sm leading-relaxed text-[#B4BAC2] max-w-sm">
                Constructing enduring residential, commercial, and industrial architecture
                across Pakistan—grounded in structural integrity and timeless proportion.
              </p>
            </div>

            <div className="col-span-2">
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

            <div className="col-span-3">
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

            <div className="col-span-3">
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

          <div className="pt-6 border-t border-white/10 flex flex-row items-center justify-between gap-3 font-mono text-[11px] uppercase tracking-[0.12em] text-[#9CA3AF]/80">
            <p>&copy; {new Date().getFullYear()} Bin Qasim Enterprises. All rights reserved.</p>
            <p>Architectural &amp; Civil Construction</p>
          </div>
        </div>

        <div
          aria-hidden="true"
          className="pointer-events-none select-none mt-4 text-center overflow-hidden"
        >
          <span className="block font-serif font-semibold text-[clamp(3.2rem,17vw,14rem)] leading-[0.82] tracking-[-0.03em] text-[#F3EFE8]/[0.05] whitespace-nowrap">
            BIN QASIM
          </span>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
