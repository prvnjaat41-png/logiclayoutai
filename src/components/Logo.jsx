import React from 'react';

export function Logo({ size = 'md', onClick }) {
  const iconDim = size === 'sm' ? 32 : 38;
  const fontSize = size === 'sm' ? '1.05rem' : '1.22rem';

  return (
    <button
      type="button"
      onClick={onClick}
      aria-label="logiclayoutai Home"
      style={{
        display: 'inline-flex',
        alignItems: 'center',
        gap: 10,
        background: 'transparent',
        border: 'none',
        padding: 0,
        cursor: onClick ? 'pointer' : 'default',
        textAlign: 'left',
      }}
    >
      <svg
        width={iconDim}
        height={iconDim}
        viewBox="0 0 64 64"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        style={{ flexShrink: 0 }}
      >
        <defs>
          <linearGradient id="logicLogoGrad" x1="0" y1="0" x2="64" y2="64" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#BD8BFD" />
            <stop offset="100%" stopColor="#6D28D9" />
          </linearGradient>
        </defs>
        <rect width="64" height="64" rx="16" fill="url(#logicLogoGrad)" />
        {/* Layout grid blocks */}
        <rect x="15" y="16" width="15" height="15" rx="3.5" stroke="#FFFFFF" strokeWidth="3" />
        <rect x="34" y="33" width="15" height="15" rx="3.5" stroke="#FFFFFF" strokeWidth="3" />
        {/* Circuit trace lines with 45° bends & nodes */}
        <path
          d="M30 23.5H39L45 17.5H50"
          stroke="#E4D0FE"
          strokeWidth="3"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M22.5 31V41L28.5 47H34"
          stroke="#E4D0FE"
          strokeWidth="3"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <circle cx="50" cy="17.5" r="3.5" fill="#FFFFFF" />
        <circle cx="22.5" cy="41" r="3" fill="#FFFFFF" />
      </svg>

      <span
        style={{
          display: 'inline-flex',
          alignItems: 'baseline',
          gap: 3,
          fontFamily: 'var(--font-display)',
          fontWeight: 900,
          fontSize,
          letterSpacing: '-0.03em',
          color: 'var(--ink-primary)',
        }}
      >
        logiclayout
        <span
          style={{
            background: 'linear-gradient(135deg, #6D28D9 0%, #BD8BFD 100%)',
            color: '#FFFFFF',
            fontSize: '0.72em',
            padding: '2px 7px',
            borderRadius: 7,
            fontWeight: 900,
            letterSpacing: '0.02em',
          }}
        >
          AI
        </span>
      </span>
    </button>
  );
}
