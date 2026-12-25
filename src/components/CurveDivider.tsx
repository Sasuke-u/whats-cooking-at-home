interface CurveDividerProps {
  topColor: string;
  bottomColor: string;
  flip?: boolean;
  className?: string;
}

export function CurveDivider({
  topColor,
  bottomColor,
  flip = false,
  className = '',
}: CurveDividerProps) {
  return (
    <div
      aria-hidden="true"
      className={`relative -my-px w-full overflow-hidden leading-none ${className}`}
      style={{ backgroundColor: topColor }}
    >
      <svg
        viewBox="0 0 1440 96"
        preserveAspectRatio="none"
        className={`block h-10 w-full sm:h-14 md:h-20 ${flip ? 'scale-x-[-1]' : ''}`}
      >
        <path
          d="M0,48 C240,96 480,0 720,42 C960,84 1200,12 1440,56 L1440,96 L0,96 Z"
          fill={bottomColor}
        />
      </svg>
    </div>
  );
}
