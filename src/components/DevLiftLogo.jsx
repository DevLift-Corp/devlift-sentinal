import React from 'react';

export default function DevLiftLogo({ className = '', size = 50 }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 100 100"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={`devlift-logo-svg ${className}`}
      aria-hidden="true"
    >
      <defs>
        {/* Metallic Gold Gradient */}
        <linearGradient id="gold-metallic" x1="20" y1="20" x2="80" y2="80" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#FFF176" />
          <stop offset="25%" stopColor="#F5C71A" />
          <stop offset="50%" stopColor="#E5A900" />
          <stop offset="75%" stopColor="#C69200" />
          <stop offset="100%" stopColor="#8E6500" />
        </linearGradient>

        {/* Glossy Purple/Magenta Gradient */}
        <linearGradient id="purple-glossy" x1="28" y1="74" x2="54" y2="50" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#E879F9" />
          <stop offset="40%" stopColor="#C084FC" />
          <stop offset="70%" stopColor="#A855F7" />
          <stop offset="100%" stopColor="#701A75" />
        </linearGradient>

        {/* Drop Shadow Filter for Logo Elements */}
        <filter id="logo-shadow" x="-10%" y="-10%" width="120%" height="120%">
          <feDropShadow dx="0" dy="2" stdDeviation="2" floodColor="#000000" floodOpacity="0.5" />
        </filter>

        {/* Bevel/Emboss style light highlight for Purple shape */}
        <linearGradient id="purple-highlight" x1="28" y1="74" x2="48" y2="54" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.6" />
          <stop offset="30%" stopColor="#FFFFFF" stopOpacity="0.1" />
          <stop offset="100%" stopColor="#FFFFFF" stopOpacity="0" />
        </linearGradient>
      </defs>

      {/* Rounded Square Button Background */}
      <rect
        x="3"
        y="3"
        width="94"
        height="94"
        rx="22"
        fill="#121214"
        stroke="#242427"
        strokeWidth="1.5"
      />
      <rect
        x="4.5"
        y="4.5"
        width="91"
        height="91"
        rx="20.5"
        fill="none"
        stroke="#1C1C1E"
        strokeWidth="1"
      />

      {/* Group for Logo shapes with Shadow */}
      <g filter="url(#logo-shadow)">
        {/* Top Wing & D Loop (Gold Gradient) */}
        <path
          d="M 28 24 
             L 60 24 
             C 76 24, 85 36, 85 51 
             C 85 66, 76 78, 60 78 
             L 48 78 
             L 54 68 
             L 60 68 
             C 70 68, 75 60, 75 51 
             C 75 42, 70 34, 60 34 
             L 38 34 
             Z"
          fill="url(#gold-metallic)"
        />

        {/* Middle Wing (Gold Gradient) */}
        <path
          d="M 33 39 
             L 62 39 
             L 56 49 
             L 41 49 
             Z"
          fill="url(#gold-metallic)"
        />

        {/* Bottom Diagonal Slash (Purple Gradient) */}
        <path
          d="M 28 74 
             L 48 54 
             L 54 54 
             L 34 74 
             Z"
          fill="url(#purple-glossy)"
        />
        
        {/* Shine Overlay on Purple Slash */}
        <path
          d="M 28 74 
             L 48 54 
             L 54 54 
             L 34 74 
             Z"
          fill="url(#purple-highlight)"
          style={{ mixBlendMode: 'overlay' }}
        />
      </g>
    </svg>
  );
}
