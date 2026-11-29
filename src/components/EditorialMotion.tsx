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
        initial={{ y: 24, opacity: 0 }}
        animate={shouldReveal ? { y: 0, opacity: 1 } : { y: 24, opacity: 0 }}
        transition={{
          duration: 0.68,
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
  accentText?: string;
  italicAccent?: string;
  description?: string;
  align?: 'left' | 'center';
  immediate?: boolean;
  className?: string;
}

export const SectionTitle = ({
  indexLabel,
  title,
  accentText,
  italicAccent,
  description,
  align = 'left',
  immediate = false,
  className = '',
}: SectionTitleProps) => {
  const isCentered = align === 'center';
  const highlighted = accentText ?? italicAccent;

  return (
    <div
      className={`${isCentered ? 'text-center max-w-3xl mx-auto' : 'max-w-2xl'} ${className}`}
    >
      <MaskedReveal immediate={immediate}>
        <div
          className={`inline-flex items-center gap-2.5 lg:gap-3 font-mono text-[10px] tracking-[0.16em] uppercase text-accent mb-3 lg:mb-4 ${
            isCentered ? 'justify-center' : ''
          }`}
        >
          <span className="inline-block w-5 lg:w-7 h-px bg-accent/70" aria-hidden="true" />
          <span>{indexLabel}</span>
        </div>
      </MaskedReveal>

      <MaskedReveal delay={0.07} immediate={immediate}>
        <h2 className="font-display text-[1.45rem] sm:text-[1.75rem] lg:text-[2.5rem] xl:text-[2.85rem] font-semibold tracking-[-0.025em] lg:tracking-[-0.03em] leading-[1.18] lg:leading-[1.12] text-ink-primary">
          {title}{' '}
          {highlighted && (
            <span className="text-accent font-semibold">{highlighted}</span>
          )}
        </h2>
      </MaskedReveal>

      {description && (
        <MaskedReveal delay={0.13} immediate={immediate}>
          <p
            className={`mt-3 lg:mt-4 font-sans text-[14px] lg:text-[15px] xl:text-[16px] text-ink-secondary leading-[1.65] lg:leading-[1.7] max-w-[58ch] ${
              isCentered ? 'mx-auto' : ''
            }`}
          >
            {description}
          </p>
        </MaskedReveal>
      )}
    </div>
  );
};
