import React from 'react';

/* Inspired by secondary.png — animated architectural blueprint line-art SVGs */

export function BlueprintIcon({ type }) {
  switch (type) {
    case 'blueprint':
      return (
        <svg viewBox="0 0 80 80" width="76" height="76" fill="none">
          <rect x="10" y="14" width="60" height="52" rx="4" stroke="#d4af37" strokeWidth="1.6" strokeOpacity="0.85" />
          <path d="M18 54L36 28L56 46L64 36" stroke="#edd078" strokeWidth="2" className="bp-stroke" />
          <path d="M16 24H42M16 32H28" stroke="#9aa5b5" strokeWidth="1.4" strokeDasharray="3 3" />
          <circle cx="36" cy="28" r="3" fill="#d4af37" />
          <circle cx="56" cy="46" r="3" fill="#d4af37" />
        </svg>
      );
    case 'cutting':
      return (
        <svg viewBox="0 0 80 80" width="76" height="76" fill="none">
          <path d="M14 54L66 54L56 64H24L14 54Z" stroke="#9aa5b5" strokeWidth="1.6" />
          <path d="M40 12V36" stroke="#d4af37" strokeWidth="2.4" />
          <path d="M32 36H48L43 44H37L32 36Z" stroke="#edd078" strokeWidth="1.6" fill="rgba(212,175,55,0.12)" />
          <circle cx="40" cy="52" r="4" fill="#edd078" className="weld-core" />
          <path d="M32 48L24 42M48 48L56 42M40 46L40 38" stroke="#ffd56b" strokeWidth="1.6" strokeLinecap="round" className="spark-1" />
        </svg>
      );
    case 'welding':
      return (
        <svg viewBox="0 0 80 80" width="76" height="76" fill="none">
          <path d="M14 52L40 38L66 52" stroke="#9aa5b5" strokeWidth="2" />
          <path d="M14 58L40 44L66 58" stroke="#6f7885" strokeWidth="1.6" />
          <path d="M56 16L41 39" stroke="#d4af37" strokeWidth="2.4" strokeLinecap="round" />
          <circle cx="40" cy="40" r="6" fill="rgba(237, 208, 120, 0.35)" className="weld-core" />
          <circle cx="40" cy="40" r="2.6" fill="#fff6d6" />
          <path d="M34 34L26 26M46 34L54 27M32 42L22 44" stroke="#edd078" strokeWidth="1.6" strokeLinecap="round" className="spark-2" />
        </svg>
      );
    case 'erection':
      return (
        <svg viewBox="0 0 80 80" width="76" height="76" fill="none">
          <path d="M40 10V24" stroke="#d4af37" strokeWidth="2" />
          <path d="M14 48L40 28L66 48H14Z" stroke="#edd078" strokeWidth="1.8" className="bp-stroke" />
          <path d="M24 48L40 28L56 48M40 28V48" stroke="#9aa5b5" strokeWidth="1.3" />
          <path d="M20 48V64M60 48V64M12 64H68" stroke="#d4af37" strokeWidth="1.6" />
        </svg>
      );
    case 'gate-grill':
      return (
        <svg viewBox="0 0 64 64" width="44" height="44" fill="none">
          <rect x="8" y="14" width="48" height="38" rx="2" stroke="#edd078" strokeWidth="1.8" />
          <path d="M32 14V52M20 14V52M44 14V52M8 28H56" stroke="#d4af37" strokeWidth="1.4" className="bp-stroke" />
        </svg>
      );
    case 'shed-truss':
      return (
        <svg viewBox="0 0 64 64" width="44" height="44" fill="none">
          <path d="M8 34L32 14L56 34H8Z" stroke="#edd078" strokeWidth="1.8" className="bp-stroke" />
          <path d="M14 34V52M50 34V52M22 34L32 14L42 34" stroke="#d4af37" strokeWidth="1.4" />
        </svg>
      );
    case 'staircase':
      return (
        <svg viewBox="0 0 64 64" width="44" height="44" fill="none">
          <path d="M10 50H22V40H34V30H46V20H56" stroke="#edd078" strokeWidth="2" className="bp-stroke" />
          <path d="M10 38L46 12" stroke="#d4af37" strokeWidth="1.5" strokeDasharray="3 2" />
        </svg>
      );
    default:
      return (
        <svg viewBox="0 0 64 64" width="44" height="44" fill="none">
          <circle cx="32" cy="32" r="18" stroke="#edd078" strokeWidth="1.8" className="bp-stroke" />
          <path d="M22 32H42M32 22V42" stroke="#d4af37" strokeWidth="1.8" />
        </svg>
      );
  }
}

export function WeldingSuccessAnimation() {
  return (
    <svg className="gpay-tick-svg" viewBox="0 0 120 120" fill="none">
      {/* Expanding outer ripple */}
      <circle
        cx="60"
        cy="60"
        r="50"
        fill="rgba(34, 197, 94, 0.16)"
        className="gpay-ripple"
      />
      {/* Solid green GPay-like circle */}
      <circle
        cx="60"
        cy="60"
        r="40"
        fill="#22c55e"
        className="gpay-circle"
      />
      {/* Smooth animated checkmark */}
      <path
        d="M41 61L54 74L80 46"
        stroke="#ffffff"
        strokeWidth="6"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="gpay-check"
      />
    </svg>
  );
}

export function InstagramIcon({ size = 16, color = 'currentColor' }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke={color}
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
      <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
    </svg>
  );
}
