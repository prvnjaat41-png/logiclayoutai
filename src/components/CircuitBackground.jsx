import React from 'react';

/**
 * Full-site background matching the subtle grid + 45° circuit-board trace lines
 * from Parveen's portrait photo, styled cleanly in the lavender-violet palette.
 */
export function CircuitBackground() {
  return (
    <div
      aria-hidden="true"
      style={{
        position: 'fixed',
        inset: 0,
        zIndex: 0,
        pointerEvents: 'none',
        overflow: 'hidden',
        backgroundColor: '#FFFFFF',
      }}
    >
      {/* Soft top & bottom lavender aura */}
      <div
        style={{
          position: 'absolute',
          top: '-18%',
          right: '-10%',
          width: '620px',
          height: '620px',
          borderRadius: '50%',
          background: 'radial-gradient(circle, rgba(228, 208, 254, 0.55) 0%, rgba(255, 255, 255, 0) 70%)',
        }}
      />
      <div
        style={{
          position: 'absolute',
          bottom: '-20%',
          left: '-12%',
          width: '580px',
          height: '580px',
          borderRadius: '50%',
          background: 'radial-gradient(circle, rgba(202, 163, 253, 0.35) 0%, rgba(255, 255, 255, 0) 72%)',
        }}
      />

      {/* Crisp SVG Square Grid + Circuit Trace Lines */}
      <svg
        width="100%"
        height="100%"
        xmlns="http://www.w3.org/2000/svg"
        preserveAspectRatio="xMidYMid slice"
        viewBox="0 0 1440 900"
        style={{ position: 'absolute', inset: 0, width: '100%', height: '100%' }}
      >
        <defs>
          <pattern id="fineGrid" width="48" height="48" patternUnits="userSpaceOnUse">
            <path
              d="M 48 0 L 0 0 0 48"
              fill="none"
              stroke="#E4D0FE"
              strokeWidth="1"
              strokeOpacity="0.65"
            />
          </pattern>
        </defs>

        {/* Subtle full-page square grid */}
        <rect width="1440" height="900" fill="url(#fineGrid)" />

        {/* Left circuit traces (45-degree PCB bends + endpoint nodes) */}
        <g fill="none" stroke="#D9BCFD" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
          <path d="M -20 144 H 168 L 216 192 H 360" />
          <path d="M -20 192 H 120 L 168 240 H 288" />
          <path d="M 48 432 H 192 L 240 384 H 384" />
          <path d="M -20 672 H 144 L 192 624 H 336 L 384 672 H 480" />
          <path d="M 96 768 H 240 L 288 720 H 408" />

          {/* Right circuit traces */}
          <path d="M 1460 168 H 1248 L 1200 216 H 1056" />
          <path d="M 1460 264 H 1296 L 1248 312 H 1128" />
          <path d="M 1460 528 H 1224 L 1176 480 H 1008" />
          <path d="M 1460 720 H 1272 L 1224 768 H 1080" />

          {/* Subtle center-vertical connectors */}
          <path d="M 624 0 V 96 L 672 144 V 216" strokeOpacity="0.65" />
          <path d="M 864 900 V 792 L 816 744 V 672" strokeOpacity="0.65" />
        </g>

        {/* Animated subtle signal pulses along key lines */}
        <g fill="none" stroke="#BD8BFD" strokeWidth="2.2" strokeLinecap="round">
          <path className="circuit-pulse" d="M -20 144 H 168 L 216 192 H 360" />
          <path className="circuit-pulse-slow" d="M 1460 528 H 1224 L 1176 480 H 1008" />
          <path className="circuit-pulse" d="M -20 672 H 144 L 192 624 H 336 L 384 672 H 480" />
        </g>

        {/* Circuit terminal nodes */}
        <g fill="#CAA3FD" stroke="#FFFFFF" strokeWidth="1.5">
          <circle cx="360" cy="192" r="4.5" />
          <circle cx="288" cy="240" r="4" />
          <circle cx="384" cy="384" r="4.5" />
          <circle cx="48" cy="432" r="4" />
          <circle cx="480" cy="672" r="4.5" />
          <circle cx="408" cy="720" r="4" />
          <circle cx="96" cy="768" r="4" />

          <circle cx="1056" cy="216" r="4.5" />
          <circle cx="1128" cy="312" r="4" />
          <circle cx="1008" cy="480" r="4.5" />
          <circle cx="1080" cy="768" r="4" />
          <circle cx="672" cy="216" r="4" />
          <circle cx="816" cy="672" r="4" />
        </g>
      </svg>
    </div>
  );
}
