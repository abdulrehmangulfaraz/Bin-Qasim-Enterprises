interface CurvedDividerProps {
  variant?: 'parabolic' | 'arch' | 'sweep';
  fillClassName?: string;
  flip?: boolean;
  className?: string;
}

const PATHS: Record<NonNullable<CurvedDividerProps['variant']>, string> = {
  // Sweeping gentle parabolic curve rising toward edges
  parabolic: 'M0,0 C360,115 1080,115 1440,0 L1440,120 L0,120 Z',
  // Classic architectural inverted dome arch cresting smoothly
  arch: 'M0,112 Q720,-42 1440,112 L1440,120 L0,120 Z',
  // Asymmetric sculptural wave sweep
  sweep: 'M0,96 C420,18 960,126 1440,18 L1440,120 L0,120 Z',
};

const CurvedDivider = ({
  variant = 'parabolic',
  fillClassName = 'fill-tonal',
  flip = false,
  className = '',
}: CurvedDividerProps) => {
  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none relative w-full overflow-hidden leading-none select-none -mt-px ${
        flip ? 'rotate-180' : ''
      } ${className}`}
    >
      <svg
        viewBox="0 0 1440 120"
        preserveAspectRatio="none"
        className="block w-full h-12 sm:h-20 md:h-28"
      >
        <path
          d={PATHS[variant]}
          className={`${fillClassName} transition-colors duration-500`}
        />
      </svg>
    </div>
  );
};

export default CurvedDivider;
