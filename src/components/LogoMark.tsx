export function LogoMark({ className, style }: { className?: string; style?: React.CSSProperties }) {
  return (
    <svg
      viewBox="0 0 100 80"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      style={style}
    >
      {/* Top Bun Outline */}
      <path
        d="M 15 35 C 15 15, 85 15, 85 35 Z"
        stroke="currentColor"
        strokeWidth="3"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      
      {/* Sesame Seeds */}
      <circle cx="35" cy="22" r="1.5" fill="currentColor" />
      <circle cx="50" cy="18" r="1.5" fill="currentColor" />
      <circle cx="65" cy="22" r="1.5" fill="currentColor" />
      <circle cx="42" cy="28" r="1.5" fill="currentColor" />
      <circle cx="58" cy="28" r="1.5" fill="currentColor" />

      {/* Left 'm' (Yellow) */}
      <path
        d="M 12 45 C 18 35, 22 35, 25 45 C 28 35, 32 35, 35 45 C 38 48, 42 48, 45 45"
        stroke="var(--color-secondary, #ffcc00)"
        strokeWidth="3"
        strokeLinecap="round"
        strokeLinejoin="round"
        fill="none"
      />

      {/* Ampersand '&' (White/CurrentColor) */}
      <text
        x="50"
        y="50"
        fontFamily="sans-serif"
        fontSize="14"
        fontWeight="bold"
        fill="currentColor"
        textAnchor="middle"
      >
        &amp;
      </text>

      {/* Right 'm' (Yellow) */}
      <path
        d="M 55 45 C 58 35, 62 35, 65 45 C 68 35, 72 35, 75 45 C 78 48, 82 48, 88 45"
        stroke="var(--color-secondary, #ffcc00)"
        strokeWidth="3"
        strokeLinecap="round"
        strokeLinejoin="round"
        fill="none"
      />

      {/* Bottom Bun Outline */}
      <path
        d="M 18 55 C 18 65, 82 65, 82 55 Z"
        stroke="currentColor"
        strokeWidth="3"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}
