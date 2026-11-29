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
          className={`inline-flex items-center gap-3 font-mono text-[11px] uppercase tracking-[0.16em] text-accent mb-4 ${
            isCentered ? 'justify-center' : ''
          }`}
        >
          <span className="inline-block w-7 h-px bg-accent/70" aria-hidden="true" />
          <span>{indexLabel}</span>
        </div>
      </MaskedReveal>

      <MaskedReveal delay={0.08} immediate={immediate}>
        <h2 className="font-serif text-4xl sm:text-5xl lg:text-[3.75rem] font-medium tracking-[-0.025em] leading-[1.04] text-ink-primary">
          {title}{' '}
          {italicAccent && (
            <em className="italic font-normal text-accent">{italicAccent}</em>
          )}
        </h2>
      </MaskedReveal>

      {description && (
        <MaskedReveal delay={0.14} immediate={immediate}>
          <p className="mt-5 text-base sm:text-lg text-ink-secondary leading-relaxed">
            {description}
          </p>
        </MaskedReveal>
      )}
    </div>
  );
};
