export default function DevLiftLogo({
  className = '',
  size = 48,
  showWordmark = true,
  showTagline = false,
}) {
  return (
    <span className={`devlift-logo ${className}`.trim()}>
      <svg
        width={size}
        height={size}
        viewBox="0 0 48 48"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="devlift-logo__mark"
        aria-hidden="true"
        focusable="false"
      >
        <defs>
          <linearGradient
            id="devlift-gold"
            x1="12"
            y1="10"
            x2="38"
            y2="38"
            gradientUnits="userSpaceOnUse"
          >
            <stop offset="0%" stopColor="#F5C451" />
            <stop offset="100%" stopColor="#B8860B" />
          </linearGradient>
          <linearGradient
            id="devlift-purple"
            x1="22"
            y1="32"
            x2="30"
            y2="16"
            gradientUnits="userSpaceOnUse"
          >
            <stop offset="0%" stopColor="#A855F7" />
            <stop offset="100%" stopColor="#6D28D9" />
          </linearGradient>
        </defs>

        <rect
          x="1"
          y="1"
          width="46"
          height="46"
          rx="12"
          fill="#121214"
          stroke="#26232b"
          strokeWidth="1.5"
        />

        <path
          d="M14 10H24C33.6 10 39.5 15.8 39.5 24C39.5 32.2 33.6 38 24 38H14V10ZM20 16.8V31.2H24C29.6 31.2 33 28.6 33 24C33 19.4 29.6 16.8 24 16.8H20Z"
          fill="url(#devlift-gold)"
          fillRule="evenodd"
          clipRule="evenodd"
        />

        <g transform="rotate(-18 26 24)">
          <path
            d="M26 15.5L32 23.5H28.6V32.5H23.4V23.5H20L26 15.5Z"
            fill="url(#devlift-purple)"
          />
        </g>
      </svg>

      {showWordmark && (
        <span className="devlift-logo__wordmark">
          <span className="devlift-logo__name">
            <span className="devlift-logo__dev">DEV</span>
            <span className="devlift-logo__lift">LIFT</span>
          </span>
          {showTagline && (
            <span className="devlift-logo__tagline">ELEVATE. BUILD. SCALE.</span>
          )}
        </span>
      )}
    </span>
  );
}
