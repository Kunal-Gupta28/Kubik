import React from "react";

const KubikLogoIcon = ({ size = 32, className = "", variant = "dark" }) => {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 100 100"
      width={size}
      height={size}
      className={className}
    >
      <defs>
        <linearGradient id="kubikAmberGradient" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#FBBF24" />
          <stop offset="100%" stopColor="#D97706" />
        </linearGradient>
      </defs>

      {/* Geometric Icon Base */}
      <rect
        width="100"
        height="100"
        rx="22"
        fill={variant === "transparent" ? "transparent" : "#000000"}
      />

      {/* Route Path Line */}
      <path
        d="M 32,70 C 32,45 68,55 68,30"
        fill="none"
        stroke="#FFFFFF"
        strokeWidth="10"
        strokeLinecap="round"
      />

      {/* Destination Node - Signature Brand Amber / Gold */}
      <circle cx="68" cy="30" r="10" fill="url(#kubikAmberGradient)" />

      {/* Origin Node */}
      <rect x="25" y="63" width="14" height="14" rx="3" fill="#FFFFFF" />
    </svg>
  );
};

export default KubikLogoIcon;
