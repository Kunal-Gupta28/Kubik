// Top-down vehicle drawings used as map markers. All of them face north.
const svg = (shapes) =>
  `<svg width="64" height="64" viewBox="0 0 64 64" xmlns="http://www.w3.org/2000/svg">${shapes}</svg>`;

// Soft ground shadow, then a white rim so the body stands out on light and dark maps
const base = (body, shadowWidth) => `
  <ellipse cx="34" cy="35" rx="${shadowWidth}" ry="28" fill="#000000" fill-opacity="0.22"/>
  <path d="${body}" fill="#FFFFFF" stroke="#FFFFFF" stroke-width="7" stroke-linejoin="round"/>`;

const CAR_BODY = "M32 4C41.5 4 46 8.5 46 17V49C46 56.5 41.5 60 32 60C22.500 60 18 56.500 18 49V17C18 8.500 22.500 4 32 4Z";

const car = svg(`
  ${base(CAR_BODY, 18)}
  <g fill="#18181B">
    <rect x="14.5" y="13" width="7" height="11" rx="3"/><rect x="42.5" y="13" width="7" height="11" rx="3"/>
    <rect x="14.5" y="41" width="7" height="11" rx="3"/><rect x="42.5" y="41" width="7" height="11" rx="3"/>
  </g>
  <path d="${CAR_BODY}" fill="#FBBF24" stroke="#18181B" stroke-width="2"/>
  <path d="M22 21Q32 16 42 21L39.500 28.500H24.500Z" fill="#1F2937"/>
  <rect x="23" y="29" width="18" height="16" rx="4" fill="#FDE68A" stroke="#D97706" stroke-width="1"/>
  <path d="M24.500 45.500H39.500L42 51Q32 55 22 51Z" fill="#1F2937"/>
  <g fill="#FBBF24" stroke="#18181B" stroke-width="1.500">
    <ellipse cx="16.500" cy="24" rx="3" ry="2"/><ellipse cx="47.500" cy="24" rx="3" ry="2"/>
  </g>
  <rect x="22" y="7" width="7" height="3.500" rx="1.750" fill="#FFFFFF"/>
  <rect x="35" y="7" width="7" height="3.500" rx="1.750" fill="#FFFFFF"/>
  <rect x="22" y="55" width="6" height="2.500" rx="1.250" fill="#DC2626"/>
  <rect x="36" y="55" width="6" height="2.500" rx="1.250" fill="#DC2626"/>
`);

const AUTO_BODY = "M32 9C37.500 9 40.500 13 42.500 21L48.500 46C50 54 47 58 40 58H24C17 58 14 54 15.500 46L21.500 21C23.500 13 26.500 9 32 9Z";

const auto = svg(`
  ${base(AUTO_BODY, 20)}
  <g fill="#18181B">
    <rect x="28.500" y="3" width="7" height="12" rx="3"/>
    <rect x="11" y="41" width="8" height="14" rx="3.500"/><rect x="45" y="41" width="8" height="14" rx="3.500"/>
  </g>
  <path d="${AUTO_BODY}" fill="#15803D" stroke="#18181B" stroke-width="2"/>
  <path d="M23.500 20Q32 15.500 40.500 20L42.500 28H21.500Z" fill="#1F2937"/>
  <path d="M21 29H43L45.500 51Q32 56 18.500 51Z" fill="#FBBF24" stroke="#D97706" stroke-width="1.500"/>
  <path d="M27 32V51M37 32V51" stroke="#D97706" stroke-width="1.500" stroke-linecap="round"/>
  <circle cx="32" cy="13" r="2.500" fill="#FFFFFF"/>
`);

const MOTO_BODY = "M32 15C38 16.500 39.500 25 37.500 34L36 50H28L26.500 34C24.500 25 26 16.500 32 15Z";

const moto = svg(`
  ${base(MOTO_BODY, 13)}
  <rect x="28" y="3" width="8" height="16" rx="4" fill="#18181B" stroke="#FFFFFF" stroke-width="1.500"/>
  <rect x="27.500" y="45" width="9" height="17" rx="4.500" fill="#18181B" stroke="#FFFFFF" stroke-width="1.500"/>
  <path d="${MOTO_BODY}" fill="#FBBF24" stroke="#18181B" stroke-width="2"/>
  <path d="M17 22Q32 17 47 22" fill="none" stroke="#18181B" stroke-width="4" stroke-linecap="round"/>
  <path d="M21 29Q24 24 27 22M43 29Q40 24 37 22" fill="none" stroke="#374151" stroke-width="4.500" stroke-linecap="round"/>
  <ellipse cx="32" cy="35" rx="12.500" ry="8" fill="#374151" stroke="#18181B" stroke-width="1.500"/>
  <circle cx="32" cy="31" r="8" fill="#FBBF24" stroke="#18181B" stroke-width="2"/>
  <path d="M26.500 27.500Q32 23 37.500 27.500" fill="none" stroke="#18181B" stroke-width="3" stroke-linecap="round"/>
  <circle cx="32" cy="7" r="2" fill="#FFFFFF"/>
`);

const ICONS = {
  car: { svg: car, size: 62 },
  auto: { svg: auto, size: 62 },
  moto: { svg: moto, size: 66 },
};

export const getVehicleIcon = (vehicleType) => {
  const type = String(vehicleType || "").toLowerCase();
  if (type.includes("auto")) return ICONS.auto;
  if (type.includes("moto") || type.includes("bike")) return ICONS.moto;
  return ICONS.car;
};
