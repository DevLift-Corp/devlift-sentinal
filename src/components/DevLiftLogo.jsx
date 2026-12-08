import { useId } from 'react';

export default function DevLiftLogo({
  className = '',
  size = 48,
  showWordmark = true,
  showTagline = false,
}) {
  const uid = useId().replace(/[:]/g, '');
  const goldId = `devlift-gold-${uid}`;
  const goldEdgeId = `devlift-gold-edge-${uid}`;
  const purpleId = `devlift-purple-${uid}`;
  const shadowId = `devlift-shadow-${uid}`;
  const clipId = `devlift-clip-${uid}`;

  return (
    <span className={`devlift-logo ${className}`.trim()}>
      <svg
        width={size}
        height={size}
        viewBox="0 0 64 64"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="devlift-logo__mark"
        role={showWordmark ? undefined : 'img'}
        aria-label={showWordmark ? undefined : 'DevLift'}
        aria-hidden={showWordmark ? 'true' : undefined}
        focusable="false"
      >
        <defs>
          <linearGradient
            id={goldId}
            x1="12"
            y1="8"
            x2="52"
            y2="56"
            gradientUnits="userSpaceOnUse"
          >
            <stop offset="0%" stopColor="#F7D774" />
            <stop offset="24%" stopColor="#F5C84C" />
            <stop offset="56%" stopColor="#D4AF37" />
            <stop offset="82%" stopColor="#B8860B" />
            <stop offset="100%" stopColor="#9A6B16" />
          </linearGradient>

          <linearGradient
            id={goldEdgeId}
            x1="14"
            y1="10"
            x2="40"
            y2="54"
            gradientUnits="userSpaceOnUse"
          >
            <stop offset="0%" stopColor="#FFF6D6" />
            <stop offset="45%" stopColor="#F5C84C" stopOpacity="0.35" />
            <stop offset="100%" stopColor="#9A6B16" stopOpacity="0" />
          </linearGradient>

          <linearGradient
            id={purpleId}
            x1="20"
            y1="50"
            x2="48"
            y2="18"
            gradientUnits="userSpaceOnUse"
          >
            <stop offset="0%" stopColor="#C084FC" />
            <stop offset="30%" stopColor="#A855F7" />
            <stop offset="70%" stopColor="#7C3AED" />
            <stop offset="100%" stopColor="#5B21B6" />
          </linearGradient>

          <filter
            id={shadowId}
            x="-25%"
            y="-25%"
            width="150%"
            height="150%"
            colorInterpolationFilters="sRGB"
          >
            <feDropShadow
              dx="0"
              dy="1.4"
              stdDeviation="1.4"
              floodColor="#000000"
              floodOpacity="0.55"
            />
          </filter>

          <clipPath id={clipId}>
            <path d="M13 12 L40 8.5 C52.5 8 59.5 16.5 59.5 32 C59.5 47.5 52.5 56 40 56 L13 56 Z" />
          </clipPath>
        </defs>

        <g filter={`url(#${shadowId})`}>
          {/* Bold geometric gold "D" with angled top bar */}
          <path
            d="M13 12 L40 8.5 C52.5 8 59.5 16.5 59.5 32 C59.5 47.5 52.5 56 40 56 L13 56 Z M22 20.5 L38.5 18 C45.5 17.5 49 22.5 49 32 C49 41.5 45.5 46.5 38.5 46.5 L22 46.5 Z"
            fill={`url(#${goldId})`}
            fillRule="evenodd"
            clipRule="evenodd"
          />

          {/* Metallic top-bar sheen */}
          <path
            d="M14.4 13.1 L39.6 9.7"
            stroke={`url(#${goldEdgeId})`}
            strokeWidth="1.2"
            strokeLinecap="round"
          />

          {/* Split horizontal crossbar / notch */}
          <rect
            x="22"
            y="29.6"
            width="11"
            height="6"
            rx="2"
            fill={`url(#${goldId})`}
          />
          <rect
            x="39.2"
            y="29.6"
            width="9.6"
            height="6"
            rx="2"
            fill={`url(#${goldId})`}
          />

          {/* Sharp upward-right purple arrow cutting through the form */}
          <g clipPath={`url(#${clipId})`}>
            <path
              d="M26.12 47.12 L43.12 30.12 L45.6 32.6 L46.66 22.34 L36.4 23.4 L38.88 25.88 L21.88 42.88 Z"
              fill={`url(#${purpleId})`}
            />
            <path
              d="M21.88 42.88 L36.4 23.4"
              stroke="#E9D5FF"
              strokeOpacity="0.5"
              strokeWidth="1"
              strokeLinecap="round"
            />
          </g>
        </g>
      </svg>

      {showWordmark && (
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
