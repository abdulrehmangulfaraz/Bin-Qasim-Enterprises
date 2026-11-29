interface BrandLogoProps {
  compact?: boolean;
  contrast?: boolean;
  className?: string;
}

const BrandLogo = ({ compact = false, contrast = false, className = '' }: BrandLogoProps) => {
  const titleColor = contrast ? 'text-[#F3EFE8]' : 'text-ink-primary';
  const accentColor = contrast ? 'text-[#DF7A3B]' : 'text-accent';

  return (
    <div className={`inline-flex items-center gap-2.5 lg:gap-3 select-none ${className}`}>
      <svg
        width="36"
        height="36"
        viewBox="0 0 44 44"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        className="w-8 h-8 lg:w-9 lg:h-9 shrink-0"
      >
        {/* Minimalist structural arch & pitched roof truss */}
        <path
          d="M5 29L20 11L28.5 21.2V14.5H32.5V26L39 29H27.5L20 19.8L12 29H5Z"
          fill={contrast ? '#DF7A3B' : 'var(--accent)'}
        />
        {/* Classical parabolic inner arch */}
        <path
          d="M14.5 31C14.5 25.8 17 23 20 23C23 23 25.5 25.8 25.5 31"
          stroke={contrast ? '#F3EFE8' : 'var(--text-primary)'}
          strokeWidth="1.5"
          strokeLinecap="round"
        />
        {/* Ground datum rule */}
        <line
          x1="5"
          y1="34.5"
          x2="39"
          y2="34.5"
          stroke={contrast ? 'rgba(243,239,232,0.35)' : 'var(--border-subtle)'}
          strokeWidth="1.2"
        />
      </svg>

      {!compact && (
        <div className="flex flex-col leading-none">
          <span
            className={`font-display text-[17px] lg:text-[19px] font-bold tracking-[-0.03em] ${titleColor}`}
          >
            Bin Qasim
          </span>
          <span
            className={`font-mono text-[8px] lg:text-[9px] uppercase tracking-[0.2em] lg:tracking-[0.24em] mt-0.5 ${accentColor}`}
          >
            Enterprises
          </span>
        </div>
      )}
    </div>
  );
};

export default BrandLogo;
