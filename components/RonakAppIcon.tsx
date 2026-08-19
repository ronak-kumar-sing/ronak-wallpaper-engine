import React from "react"

interface RonakAppIconProps {
  className?: string
  size?: number
}

export function RonakAppIcon({ className = "w-10 h-10", size = 40 }: RonakAppIconProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 120 120"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
    >
      <defs>
        {/* macOS Squircle Gradient */}
        <linearGradient id="bgGradient" x1="0" y1="0" x2="120" y2="120" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#3B82F6" />
          <stop offset="40%" stopColor="#6366F1" />
          <stop offset="100%" stopColor="#8B5CF6" />
        </linearGradient>

        {/* Mountain 1 Gradient */}
        <linearGradient id="mountain1" x1="20" y1="50" x2="80" y2="105" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#EC4899" />
          <stop offset="100%" stopColor="#F43F5E" />
        </linearGradient>

        {/* Mountain 2 Gradient */}
        <linearGradient id="mountain2" x1="50" y1="40" x2="110" y2="105" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#F59E0B" />
          <stop offset="100%" stopColor="#EA580C" />
        </linearGradient>

        {/* Glass Overlay */}
        <linearGradient id="glassGloss" x1="0" y1="0" x2="120" y2="60" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#ffffff" stopOpacity="0.35" />
          <stop offset="100%" stopColor="#ffffff" stopOpacity="0.0" />
        </linearGradient>

        {/* Outer Shadow */}
        <filter id="iconShadow" x="-10%" y="-10%" width="120%" height="125%" filterUnits="userSpaceOnUse">
          <feDropShadow dx="0" dy="4" stdDeviation="6" floodColor="#1e1b4b" floodOpacity="0.25" />
        </filter>
        <clipPath id="squircleClip">
          <rect x="6" y="6" width="108" height="108" rx="24" />
        </clipPath>
      </defs>

      {/* Main Squircle Container */}
      <g filter="url(#iconShadow)">
        <rect x="6" y="6" width="108" height="108" rx="24" fill="url(#bgGradient)" />
      </g>

      <g clipPath="url(#squircleClip)">
        {/* Sun / Ambient Orbit */}
        <circle cx="88" cy="34" r="14" fill="#FDE047" fillOpacity="0.9" />
        <circle cx="88" cy="34" r="20" fill="#FDE047" fillOpacity="0.25" />

        {/* Layered Wallpaper Mountains */}
        <path
          d="M10 114 L42 62 C45 57 52 57 55 62 L82 108 L10 114 Z"
          fill="url(#mountain1)"
          fillOpacity="0.85"
        />
        <path
          d="M45 114 L72 50 C75 45 82 45 85 50 L118 110 L45 114 Z"
          fill="url(#mountain2)"
          fillOpacity="0.9"
        />

        {/* Wallpaper Frame border overlay */}
        <rect
          x="18"
          y="18"
          width="84"
          height="84"
          rx="12"
          stroke="#ffffff"
          strokeOpacity="0.3"
          strokeWidth="2.5"
          strokeDasharray="4 3"
        />

        {/* Subtle Rotation Arrow Motif */}
        <circle cx="60" cy="60" r="16" stroke="#ffffff" strokeOpacity="0.75" strokeWidth="2.5" fill="none" />
        <polygon points="68,54 75,60 68,66" fill="#ffffff" fillOpacity="0.9" />

        {/* Gloss Effect */}
        <rect x="6" y="6" width="108" height="54" fill="url(#glassGloss)" />
      </g>

      {/* Outer Border Stroke */}
      <rect
        x="6.5"
        y="6.5"
        width="107"
        height="107"
        rx="23.5"
        stroke="#ffffff"
        strokeOpacity="0.25"
        strokeWidth="1"
      />
    </svg>
  )
}
