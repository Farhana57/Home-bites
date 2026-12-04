import { useId } from 'react';

/**
 * Home Bites brand mark: a basket-roof house with a leaf, plus the wordmark.
 * Pure SVG so it stays crisp at any size and works on light or dark surfaces.
 */
export default function Logo({ className = 'h-11', light = false }) {
  const uid = useId().replace(/[:]/g, '');
  const mark = `mark-${uid}`;
  const leaf = `leaf-${uid}`;
  const word = light ? '#ffffff' : '#10241a';
  const sub = light ? 'rgba(255,255,255,0.68)' : '#187a46';

  return (
    <svg
      viewBox="0 0 224 52"
      className={`w-auto ${className}`}
      role="img"
      aria-label="Home Bites — Sylhet grocery and essentials"
    >
      <defs>
        <linearGradient id={mark} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#3cb677" />
          <stop offset="55%" stopColor="#187a46" />
          <stop offset="100%" stopColor="#0f5132" />
        </linearGradient>
        <linearGradient id={leaf} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#ffb27a" />
          <stop offset="100%" stopColor="#f8551f" />
        </linearGradient>
      </defs>

      {/* Icon tile */}
      <rect x="2" y="3" width="46" height="46" rx="15" fill={`url(#${mark})`} />
      <rect x="2" y="3" width="46" height="46" rx="15" fill="none" stroke="rgba(255,255,255,0.18)" />

      {/* House / shop roof */}
      <path
        d="M12.5 25.5 25 14.5l12.5 11"
        fill="none"
        stroke="#ffffff"
        strokeWidth="2.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M16.5 24.5V37h17V24.5"
        fill="none"
        stroke="rgba(255,255,255,0.92)"
        strokeWidth="2.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      {/* Door */}
      <path d="M22.4 37v-7.2h5.2V37" fill="#ffffff" opacity="0.9" />
      {/* Leaf */}
      <path
        d="M32.6 12.6c4.4-1.7 8.2.7 8.2 5.2-4.6 1.9-8.3-.6-8.2-5.2Z"
        fill={`url(#${leaf})`}
      />
      <path
        d="M32.8 17.8c1.5-1.5 3.6-2.4 5.6-2.7"
        fill="none"
        stroke="#ffffff"
        strokeWidth="1.1"
        strokeLinecap="round"
        opacity="0.8"
      />
      {/* Basket handle */}
      <path
        d="M12.6 37h24.8"
        stroke="rgba(255,255,255,0.55)"
        strokeWidth="2.2"
        strokeLinecap="round"
      />

      {/* Wordmark */}
      <text
        x="58"
        y="29"
        fill={word}
        fontFamily="Inter, 'Hind Siliguri', sans-serif"
        fontSize="22"
        fontWeight="800"
        letterSpacing="-0.6"
      >
        Home Bites
      </text>
      <text
        x="59"
        y="42"
        fill={sub}
        fontFamily="Inter, 'Hind Siliguri', sans-serif"
        fontSize="6.6"
        fontWeight="700"
        letterSpacing="2.1"
      >
        SYLHET · GROCERY &amp; ESSENTIALS
      </text>
    </svg>
  );
}
