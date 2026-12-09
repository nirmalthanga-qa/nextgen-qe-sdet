export function BrandLogo({ className = "h-8 w-8" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 64 64"
      fill="none"
      aria-hidden="true"
      className={`${className} shrink-0 drop-shadow-xs`}
    >
      <defs>
        <linearGradient
          id="nextgen-qe-shield-grad"
          x1="6"
          y1="4"
          x2="58"
          y2="60"
          gradientUnits="userSpaceOnUse"
        >
          <stop offset="0%" stopColor="#4F46E5" />
          <stop offset="100%" stopColor="#059669" />
        </linearGradient>
      </defs>
      <rect width="64" height="64" rx="16" fill="url(#nextgen-qe-shield-grad)" />
      <path
        d="M32 12L49 19V32.5C49 43.2 41.8 50.8 32 54C22.2 50.8 15 43.2 15 32.5V19L32 12Z"
        fill="rgba(255,255,255,0.14)"
        stroke="#FFFFFF"
        strokeWidth="3"
        strokeLinejoin="round"
      />
      <path
        d="M24.5 32.5L29.8 37.8L40.5 26.5"
        stroke="#FFFFFF"
        strokeWidth="3.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <circle cx="48" cy="15" r="4" fill="#34D399" />
    </svg>
  );
}
