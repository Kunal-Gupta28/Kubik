const KubikLogoIcon = ({ size = 32, className = "" }) => {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 100 100"
      width={size}
      height={size}
      className={className}
    >
      {/* Uber-Style Clean Geometric Pin/Mark */}
      <rect width="100" height="100" rx="22" fill="#000000" />
      
      {/* Route Line & Pin Node */}
      <path
        d="M 32,70 C 32,45 68,55 68,30"
        fill="none"
        stroke="#FFFFFF"
        strokeWidth="10"
        strokeLinecap="round"
      />
      
      {/* Destination Node */}
      <circle cx="68" cy="30" r="10" fill="#06C167" />
      
      {/* Origin Square Node */}
      <rect x="25" y="63" width="14" height="14" rx="3" fill="#FFFFFF" />
    </svg>
  );
};

export default KubikLogoIcon;
