type LogoProps = {
  className?: string;
  withWordmark?: boolean;
};

export function Logo({ className, withWordmark = true }: LogoProps) {
  return (
    <span className={`inline-flex items-center gap-2 ${className ?? ""}`}>
      <svg
        viewBox="0 0 48 48"
        aria-hidden
        className="h-full w-auto"
      >
        <defs>
          <linearGradient id="drop" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#7aa7dc" />
            <stop offset="100%" stopColor="#1e3a7b" />
          </linearGradient>
        </defs>
        <polygon
          points="6,14 24,4 42,14 42,34 24,44 6,34"
          fill="none"
          stroke="#1e3a7b"
          strokeWidth="2"
        />
        <g fill="#c8cede">
          <rect x="10" y="18" width="5" height="5" />
          <rect x="10" y="25" width="5" height="5" />
          <rect x="17" y="25" width="5" height="5" />
          <rect x="17" y="32" width="5" height="5" />
        </g>
        <path
          d="M30 12 C 36 20, 38 26, 30 34 C 22 26, 24 20, 30 12 Z"
          fill="url(#drop)"
        />
      </svg>
      {withWordmark && (
        <span className="flex flex-col leading-none">
          <span className="font-display text-[17px] font-extrabold tracking-tight text-navy">
            KAYOCHEM
            <sup className="ml-0.5 text-[8px] font-semibold align-super text-navy/70">
              TM
            </sup>
          </span>
          <span className="text-[9px] font-semibold uppercase tracking-[0.32em] text-navy/70">
            Solutions
          </span>
        </span>
      )}
    </span>
  );
}
