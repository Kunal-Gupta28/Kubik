import { useNavigate } from 'react-router-dom';
import Header from '../components/Header';
import Footer from '../components/Footer';
import { useTheme } from '../context/ThemeContext';

const categories = [
  {
    id: 'auto',
    name: 'Kubik Auto',
    desc: 'Doorstep 3-wheeler auto rides designed for quick urban commutes without traffic delays.',
    capacity: '3 Passengers',
    speed: 'Quick City Short Trips',
    basePrice: '₹35 base + ₹12/km',
    avgWait: '2 mins average ETA',
    luggage: 'Light hand luggage',
    icon: 'ri-taxi-line',
    badge: 'Most Popular',
    color: 'from-amber-500 to-yellow-400'
  },
  {
    id: 'go',
    name: 'Kubik Go',
    desc: 'Comfortable air-conditioned hatchbacks for everyday city travel with luggage support.',
    capacity: '4 Passengers',
    speed: 'Everyday Comfort & AC',
    basePrice: '₹50 base + ₹15/km',
    avgWait: '3 mins average ETA',
    luggage: '2 Medium Suitcases',
    icon: 'ri-car-fill',
    badge: 'Fastest ETA',
    color: 'from-emerald-500 to-teal-400'
  },
  {
    id: 'premier',
    name: 'Premier Sedan',
    desc: 'Top-rated captains in high-end sedans for executive business travel and luxury comfort.',
    capacity: '4 Passengers',
    speed: 'Executive Luxury Tier',
    basePrice: '₹80 base + ₹22/km',
    avgWait: '5 mins average ETA',
    luggage: '4 Large Suitcases',
    icon: 'ri-car-washing-line',
    badge: 'Executive',
    color: 'from-blue-600 to-indigo-500'
  },
  {
    id: 'moto',
    name: 'Kubik Moto',
    desc: 'Fast motorbikes with helmet safety provided to zip through rush-hour traffic.',
    capacity: '1 Passenger',
    speed: 'Traffic Beat Specialist',
    basePrice: '₹20 base + ₹7/km',
    avgWait: '1 min average ETA',
    luggage: 'Backpack / Handbag',
    icon: 'ri-motorbike-line',
    badge: 'Budget Economy',
    color: 'from-purple-600 to-pink-500'
  }
];

const CategoriesPage = () => {
  const navigate = useNavigate();
  const { isDarkMode } = useTheme();

  const handleBookNow = (vehicleId) => {
    const token = localStorage.getItem('token');
    if (token) {
      navigate('/home', { state: { vehicle: vehicleId } });
    } else {
      navigate('/users/login', { state: { vehicle: vehicleId } });
    }
  };

  return (
    <div className={`min-h-screen w-full flex flex-col font-sans transition-colors duration-300 ${
      isDarkMode ? 'bg-[#050505] text-white' : 'bg-[#F8FAFC] text-[#0F172A]'
    }`}>
      {/* Header */}
      <Header activePage="categories" />

      {/* Fleet Categories */}
      <main className="max-w-6xl mx-auto px-6 md:px-12 py-16 w-full space-y-12">
        <div className="text-center max-w-2xl mx-auto">
          <span className="text-xs font-bold text-amber-500 uppercase tracking-widest block mb-2">Fleet Options</span>
          <h1 className="text-4xl sm:text-6xl font-black tracking-tight mb-4">
            Kubik Vehicle Fleet
          </h1>
          <p className={`text-base sm:text-lg ${isDarkMode ? 'text-zinc-400' : 'text-slate-600'}`}>
            Explore our tailored transit options designed for every travel need, budget, and group size.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {categories.map((cat) => (
            <div
              key={cat.id}
              className={`p-8 rounded-3xl border flex flex-col justify-between transition-all ${
                isDarkMode ? 'bg-[#090A0C] border-zinc-800/80 hover:border-amber-500/40' : 'bg-white border-slate-200 shadow-md hover:shadow-xl'
              }`}
            >
              <div>
                <div className="flex items-center justify-between mb-6">
                  <div className={`w-14 h-14 rounded-2xl bg-gradient-to-tr ${cat.color} text-white flex items-center justify-center text-3xl shadow-lg`}>
                    <i className={cat.icon}></i>
                  </div>
                  <span className="text-xs font-bold px-3 py-1 rounded-full bg-amber-500/15 text-amber-500 border border-amber-500/30">
                    {cat.badge}
                  </span>
                </div>

                <h3 className="text-2xl font-bold mb-2">{cat.name}</h3>
                <p className={`text-sm leading-relaxed mb-6 ${isDarkMode ? 'text-zinc-400' : 'text-slate-600'}`}>
                  {cat.desc}
                </p>
              </div>

              <div className="space-y-4 pt-6 border-t border-slate-200 dark:border-zinc-800">
                <div className="flex items-center justify-between text-xs font-semibold">
                  <span className="text-slate-400">Capacity:</span>
                  <span>{cat.capacity}</span>
                </div>
                <div className="flex items-center justify-between text-xs font-semibold">
                  <span className="text-slate-400">Rate Standard:</span>
                  <span className="text-amber-500 font-bold">{cat.basePrice}</span>
                </div>
                <button
                  onClick={() => handleBookNow(cat.id)}
                  className="w-full py-3.5 rounded-2xl font-extrabold text-center text-sm transition-all cursor-pointer bg-amber-500 hover:bg-amber-400 text-black shadow-md shadow-amber-500/20 btn-shimmer btn-interactive btn-icon-slide flex items-center justify-center space-x-2"
                >
                  <span>Book {cat.name} Now</span>
                  <i className="ri-arrow-right-line text-base btn-icon-target"></i>
                </button>
              </div>
            </div>
          ))}
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default CategoriesPage;
