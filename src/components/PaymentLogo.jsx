/** Stylised payment marks drawn as SVG (no external assets). */
export default function PaymentLogo({ brand, className = 'h-7 w-auto' }) {
  if (brand === 'bkash') {
    return (
      <svg viewBox="0 0 104 34" className={className} role="img" aria-label="bKash">
        <defs>
          <linearGradient id="bkashg" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#e2136e" />
            <stop offset="100%" stopColor="#a80f56" />
          </linearGradient>
        </defs>
        <rect width="104" height="34" rx="7" fill="url(#bkashg)" />
        <path d="M10 21c3-6 8-9 14-8-3 1-5 4-5 7 0 3 2 5 4 5-3 2-8 1-13-4Z" fill="#fff" opacity=".92" />
        <text x="28" y="23" fill="#fff" fontFamily="Inter, sans-serif" fontSize="15" fontWeight="800" fontStyle="italic">
          bKash
        </text>
        <circle cx="90" cy="17" r="3" fill="#fff" opacity=".5" />
      </svg>
    );
  }

  if (brand === 'nagad') {
    return (
      <svg viewBox="0 0 104 34" className={className} role="img" aria-label="Nagad">
        <defs>
          <linearGradient id="nagadg" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#f5821f" />
            <stop offset="100%" stopColor="#e31e24" />
          </linearGradient>
        </defs>
        <rect width="104" height="34" rx="7" fill="url(#nagadg)" />
        <path d="M9 24V10h4l6 8v-8h4v14h-4l-6-8v8H9Z" fill="#fff" />
        <text x="29" y="23" fill="#fff" fontFamily="Inter, sans-serif" fontSize="15" fontWeight="800">
          Nagad
        </text>
      </svg>
    );
  }

  if (brand === 'rocket') {
    return (
      <svg viewBox="0 0 104 34" className={className} role="img" aria-label="Rocket">
        <defs>
          <linearGradient id="rocketg" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#a855f7" />
            <stop offset="100%" stopColor="#6b21a8" />
          </linearGradient>
        </defs>
        <rect width="104" height="34" rx="7" fill="url(#rocketg)" />
        <path d="M12 24c0-7 5-13 12-14-2 3-2 6 0 8 2 2 5 2 8 0-1 5-5 8-10 8-4 0-7-1-10-2Z" fill="#fff" opacity=".92" />
        <circle cx="19" cy="20" r="1.6" fill="#6b21a8" />
        <text x="36" y="23" fill="#fff" fontFamily="Inter, sans-serif" fontSize="14" fontWeight="800">
          Rocket
        </text>
      </svg>
    );
  }

  return (
    <svg viewBox="0 0 132 34" className={className} role="img" aria-label="Cash on Delivery">
      <rect x=".5" y=".5" width="131" height="33" rx="7" fill="#ecfdf5" stroke="#a7f3d0" />
      <rect x="9" y="11" width="18" height="12" rx="2" fill="none" stroke="#047857" strokeWidth="1.4" />
      <circle cx="18" cy="17" r="2.6" fill="none" stroke="#047857" strokeWidth="1.4" />
      <text x="34" y="16" fill="#065f46" fontFamily="Inter, sans-serif" fontSize="8" fontWeight="700">
        Cash on
      </text>
      <text x="34" y="26" fill="#065f46" fontFamily="Inter, sans-serif" fontSize="9" fontWeight="800">
        Delivery
      </text>
    </svg>
  );
}
