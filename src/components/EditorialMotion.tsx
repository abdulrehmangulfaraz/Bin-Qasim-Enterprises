import { useRef, ReactNode } from 'react';
import { motion, useInView } from 'framer-motion';

interface MaskedRevealProps {
  children: ReactNode;
  delay?: number;
  immediate?: boolean;
  className?: string;
}

export const MaskedReveal = ({
  children,
  delay = 0,
  immediate = false,
  className = '',
}: MaskedRevealProps) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(containerRef, { once: true, amount: 'some' });
  const shouldReveal = immediate || isInView;

  return (
    <div ref={containerRef} className={`overflow-hidden ${className}`}>
      <motion.div
        initial={{ y: 28, opacity: 0 }}
        animate={shouldReveal ? { y: 0, opacity: 1 } : { y: 28, opacity: 0 }}
        transition={{
          duration: 0.72,
          delay,
          ease: [0.22, 1, 0.36, 1],
        }}
      >
        {children}
      </motion.div>
    </div>
  );
};

interface SectionTitleProps {
  indexLabel: string;
  title: string;
  italicAccent?: string;
  description?: string;
  align?: 'left' | 'center';
  immediate?: boolean;
  className?: string;
}

export const SectionTitle = ({
  indexLabel,
  title,
  italicAccent,
  description,
  align = 'left',
  immediate = false,
  className = '',
}: SectionTitleProps) => {
  const isCentered = align === 'center';

  return (
    <div
      className={`${isCentered ? 'text-center max-w-3xl mx-auto' : 'max-w-2xl'} ${className}`}
    >
      <MaskedReveal immediate={immediate}>
        <div
          className={`inline-flex items-center gap-2.5 lg:gap-3 font-mono text-[10px] sm:text-[11px] uppercase tracking-[0.14em] lg:tracking-[0.16em] text-accent mb-3 lg:mb-4 ${
            isCentered ? 'justify-center' : ''
          }`}
        >
          <span className="inline-block w-5 lg:w-7 h-px bg-accent/70" aria-hidden="true" />
          <span>{indexLabel}</span>
        </div>
      </MaskedReveal>

      <MaskedReveal delay={0.08} immediate={immediate}>
        <h2 className="font-sans lg:font-serif text-[1.95rem] sm:text-4xl lg:text-[3.75rem] font-bold lg:font-medium tracking-[-0.03em] lg:tracking-[-0.025em] leading-[1.08] lg:leading-[1.04] text-ink-primary">
          {title}{' '}
          {italicAccent && (
            <em className="not-italic lg:italic font-bold lg:font-normal text-accent">
              {italicAccent}
            </em>
          )}
        </h2>
      </MaskedReveal>

      {description && (
        <MaskedReveal delay={0.14} immediate={immediate}>
          <p className="mt-3.5 lg:mt-5 text-[15px] lg:text-lg text-ink-secondary leading-[1.65] lg:leading-relaxed">
            {description}
          </p>
        </MaskedReveal>
      )}
    </div>
  );
};
