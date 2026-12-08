import { useId } from 'react';

export default function DevLiftLogo({
  className = '',
  size = 48,
  showWordmark = true,
  showText,
  showTagline = false,
}) {
  const showName = showText === undefined ? showWordmark : showText;
  const uid = useId().replace(/[:]/g, '');
  const goldId = `devlift-gold-${uid}`;
  const purpleId = `devlift-purple-${uid}`;
  const shadowId = `devlift-shadow-${uid}`;

  return (
    <span className={`devlift-logo ${className}`.trim()}>
      <svg
        width={size}
        height={size}
        viewBox="0 0 100 100"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="devlift-logo__mark"
        role={showName ? undefined : 'img'}
        aria-label={showName ? undefined : 'DevLift'}
        aria-hidden={showName ? 'true' : undefined}
        focusable="false"
      >
        <defs>
          <linearGradient
            id={goldId}
            x1="18"
            y1="14"
            x2="88"
            y2="86"
            gradientUnits="userSpaceOnUse"
          >
            <stop offset="0%" stopColor="#F7D060" />
            <stop offset="30%" stopColor="#E5B84B" />
            <stop offset="60%" stopColor="#D4AF37" />
            <stop offset="85%" stopColor="#B8860B" />
            <stop offset="100%" stopColor="#9A6B16" />
          </linearGradient>

          <linearGradient
            id={purpleId}
            x1="23"
            y1="82"
            x2="51"
            y2="51"
            gradientUnits="userSpaceOnUse"
          >
            <stop offset="0%" stopColor="#C084FC" />
            <stop offset="22%" stopColor="#A855F7" />
            <stop offset="65%" stopColor="#7C3AED" />
            <stop offset="100%" stopColor="#6D28D9" />
          </linearGradient>

          <filter
            id={shadowId}
            x="-20%"
            y="-20%"
            width="140%"
            height="140%"
            colorInterpolationFilters="sRGB"
          >
            <feDropShadow
              dx="0"
              dy="1.2"
              stdDeviation="1.2"
              floodColor="#000000"
              floodOpacity="0.5"
            />
          </filter>
        </defs>

        <g filter={`url(#${shadowId})`}>
          {/* 1. Main outer gold "D" arc: beveled top bar, thick right bowl, bottom arm */}
          <path
            d="M16 18 L58 18 C78 18 90 32 90 50 C90 68 78 82 58 82 L40 82 L49 71 L54 71 C64 71 71 62 71 50 C71 38 64 29 54 29 L27 29 Z"
            fill={`url(#${goldId})`}
            stroke="#FBE9A8"
            strokeOpacity="0.22"
            strokeWidth="0.6"
          />

          {/* 2. Middle floating gold parallelogram with 45-degree cuts */}
          <path d="M23 35 L46 35 L56 46 L33 46 Z" fill={`url(#${goldId})`} />

          {/* 3. Bottom-left upward diagonal purple slash */}
          <path d="M23 82 L44 51 L51 57 L36 82 Z" fill={`url(#${purpleId})`} />
        </g>
      </svg>

      {showName && (
        <span className="devlift-logo__wordmark">
          <span className="devlift-logo__name">
            <span className="devlift-logo__dev">DEV</span>
            <span className="devlift-logo__lift">LI</span>
            <span className="devlift-logo__ft">FT</span>
          </span>
          {showTagline && (
            <span className="devlift-logo__tagline">ELEVATE. BUILD. SCALE.</span>
          )}
        </span>
      )}
    </span>
  );
}
