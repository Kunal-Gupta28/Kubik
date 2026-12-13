export const defaultSuggestions = [
  'Harphool Vihar, Najafgarh, New Delhi',
  'DTU - Delhi Technological University, Rohini',
  'Indira Gandhi International Airport, Terminal 3',
  'Connaught Place, Central Delhi',
  'Cyber Hub, DLF Cyber City, Gurugram',
  'Noida Sector 62, Electronic City',
];

export const vehicleCategories = [
  {
    id: 'auto',
    name: 'Kubik Auto',
    desc: 'Doorstep 3-wheeler auto rides',
    price: '₹110',
    numericPrice: 110,
    time: '2 mins away',
    icon: 'ri-taxi-line',
    badge: 'Popular',
    tag: 'Quick City Transit',
  },
  {
    id: 'go',
    name: 'Kubik Go',
    desc: 'Compact AC hatchbacks for everyday',
    price: '₹165',
    numericPrice: 165,
    time: '3 mins away',
    icon: 'ri-car-fill',
    badge: 'Fastest',
    tag: 'Everyday Comfort',
  },
  {
    id: 'premier',
    name: 'Premier Sedan',
    desc: 'Top-rated captains in high-end sedans',
    price: '₹280',
    numericPrice: 280,
    time: '5 mins away',
    icon: 'ri-car-washing-line',
    badge: 'Executive',
    tag: 'Luxury & Space',
  },
  {
    id: 'moto',
    name: 'Kubik Moto',
    desc: 'Fast motorbikes to beat urban traffic',
    price: '₹55',
    numericPrice: 55,
    time: '1 min away',
    icon: 'ri-motorbike-line',
    badge: 'Economy',
    tag: 'Zip Through Traffic',
  },
];

// Up to four suggested locations matching what has been typed
export const filterSuggestions = (query) =>
  defaultSuggestions
    .filter((loc) => !query || loc.toLowerCase().includes(query.toLowerCase()))
    .slice(0, 4);
