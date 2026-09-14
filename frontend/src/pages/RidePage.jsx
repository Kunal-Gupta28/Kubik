import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import Header from '../components/Header';
import Footer from '../components/Footer';
import KubikLogoIcon from '../components/KubikLogoIcon';
import { useTheme } from '../context/ThemeContext';
import { useRideContext } from '../context/RideContext';

const defaultSuggestions = [
  'Harphool Vihar, Najafgarh, New Delhi',
  'DTU - Delhi Technological University, Rohini',
  'Indira Gandhi International Airport, Terminal 3',
  'Connaught Place, Central Delhi',
  'Cyber Hub, DLF Cyber City, Gurugram',
  'Noida Sector 62, Electronic City',
];

const vehicleCategories = [
  {
    id: 'auto',
    name: 'Kubik Auto',
    desc: 'Doorstep 3-wheeler auto rides',
    price: '₹110',
    numericPrice: 110,
    time: '2 mins away',
    icon: 'ri-taxi-line',
    badge: 'Popular',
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
  },
];

const RidePage = () => {
  const navigate = useNavigate();
  const { isDarkMode } = useTheme();
  const { setPickup: setGlobalPickup, setDestination: setGlobalDestination, setVehicleInfo, setFare: setGlobalFare } = useRideContext();

  const [pickup, setPickup] = useState('');
  const [destination, setDestination] = useState('');
  const [activeInput, setActiveInput] = useState(null);
  const [selectedVehicle, setSelectedVehicle] = useState('go');
  const [isCalculated, setIsCalculated] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');

  const handleSearchPrices = (e) => {
    e.preventDefault();
    if (!pickup.trim() || !destination.trim()) {
      setErrorMsg('Please enter both pickup and destination locations.');
      return;
    }
    setErrorMsg('');
    setGlobalPickup(pickup);
    setGlobalDestination(destination);
    setIsCalculated(true);
  };

  const handleBookNow = () => {
    const chosen = vehicleCategories.find((v) => v.id === selectedVehicle) || vehicleCategories[1];
    setVehicleInfo(chosen);
    setGlobalFare(chosen.numericPrice);
    setGlobalPickup(pickup);
    setGlobalDestination(destination);

    const token = localStorage.getItem('token');
    if (token) {
      navigate('/home');
    } else {
      navigate('/users/login', { state: { pickup, destination, vehicle: chosen.id } });
    }
  };

  const swapLocations = () => {
    const temp = pickup;
    setPickup(destination);
    setDestination(temp);
    setErrorMsg('');
  };

  return (
    <div className={`min-h-screen w-full flex flex-col font-sans transition-colors duration-300 ${
      isDarkMode ? 'bg-[#050505] text-white' : 'bg-[#F8FAFC] text-[#0F172A]'
    }`}>
      {/* Header */}
      <Header activePage="ride" />

      {/* Hero Ride Booking */}
      <main className="max-w-6xl mx-auto px-6 md:px-12 py-12 w-full flex-1 flex flex-col justify-center">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <div className="inline-flex items-center space-x-2 px-3.5 py-1 rounded-full text-xs font-bold uppercase tracking-wider mb-4 bg-amber-500/15 text-amber-500 border border-amber-500/30">
            <span>⚡ Instant On-Demand Dispatch</span>
          </div>
          <h1 className="text-4xl sm:text-6xl font-black tracking-tight mb-4 leading-tight">
            Book Your Next Ride
          </h1>
          <p className={`text-base sm:text-lg ${isDarkMode ? 'text-zinc-400' : 'text-slate-600'}`}>
            Enter pickup & destination for guaranteed upfront fares and instant driver dispatch.
          </p>
        </div>

        <div className={`max-w-xl mx-auto w-full border rounded-3xl p-8 shadow-2xl transition-colors ${
          isDarkMode ? 'bg-[#090A0C] border-zinc-800 text-white' : 'bg-white border-slate-200 text-[#0F172A]'
        }`}>
          {errorMsg && (
            <div className="mb-4 px-4 py-3 rounded-xl bg-red-500/10 border border-red-500/30 text-red-500 text-sm font-semibold flex items-center space-x-2">
              <i className="ri-error-warning-fill text-lg"></i>
              <span>{errorMsg}</span>
            </div>
          )}

          {!isCalculated ? (
            <form onSubmit={handleSearchPrices} className="space-y-4">
              <div className="flex items-center space-x-3 relative">
                <div className="flex-1 space-y-3">
                  <div className="relative">
                    <div className="absolute left-4 top-1/2 -translate-y-1/2 w-3.5 h-3.5 rounded-full border-2 bg-amber-400 border-black" />
                    <input
                      type="text"
                      placeholder="Enter pickup location"
                      value={pickup}
                      onFocus={() => setActiveInput('pickup')}
                      onChange={(e) => {
                        setPickup(e.target.value);
                        if (errorMsg) setErrorMsg('');
                      }}
                      className={`w-full text-base font-medium py-3.5 pl-12 pr-9 rounded-2xl border focus:outline-none transition-all ${
                        isDarkMode 
                          ? 'bg-[#18181B] text-white border-zinc-800 focus:border-amber-400' 
                          : 'bg-[#F1F5F9] text-[#0F172A] border-slate-200 focus:border-amber-500'
                      }`}
                    />
                  </div>

                  <div className="relative">
                    <div className="absolute left-4 top-1/2 -translate-y-1/2 w-3.5 h-3.5 bg-amber-500" />
                    <input
                      type="text"
                      placeholder="Where to?"
                      value={destination}
                      onFocus={() => setActiveInput('destination')}
                      onChange={(e) => {
                        setDestination(e.target.value);
                        if (errorMsg) setErrorMsg('');
                      }}
                      className={`w-full text-base font-medium py-3.5 pl-12 pr-9 rounded-2xl border focus:outline-none transition-all ${
                        isDarkMode 
                          ? 'bg-[#18181B] text-white border-zinc-800 focus:border-amber-400' 
                          : 'bg-[#F1F5F9] text-[#0F172A] border-slate-200 focus:border-amber-500'
                      }`}
                    />
                  </div>
                </div>

                <button
                  type="button"
                  onClick={swapLocations}
                  className={`w-12 h-[104px] shrink-0 rounded-2xl border flex items-center justify-center transition-all btn-interactive ${
                    isDarkMode ? 'bg-zinc-800 border-zinc-700 text-amber-400' : 'bg-[#F1F5F9] border-slate-200 text-amber-600'
                  }`}
                >
                  <i className="ri-arrow-up-down-line text-lg font-bold"></i>
                </button>

                {activeInput && (
                  <div className={`absolute top-full left-0 right-0 z-50 border rounded-2xl p-2.5 shadow-2xl space-y-1 mt-2 ${
                    isDarkMode ? 'bg-[#181818] border-zinc-700 text-white' : 'bg-white border-slate-200 text-slate-800'
                  }`}>
                    <div className="text-[11px] font-bold uppercase tracking-wider px-3 py-1 text-slate-400 flex items-center justify-between">
                      <span>Suggested Locations</span>
                      <button type="button" onClick={() => setActiveInput(null)} className="text-xs hover:underline text-slate-400 font-semibold">
                        Close ✕
                      </button>
                    </div>
                    {defaultSuggestions
                      .filter((loc) => {
                        const val = activeInput === 'pickup' ? pickup : destination;
                        return !val || loc.toLowerCase().includes(val.toLowerCase());
                      })
                      .slice(0, 4)
                      .map((loc, idx) => (
                        <button
                          key={idx}
                          type="button"
                          onClick={() => {
                            if (activeInput === 'pickup') setPickup(loc);
                            else setDestination(loc);
                            setActiveInput(null);
                          }}
                          className={`w-full text-left px-3.5 py-2.5 rounded-xl text-sm font-medium flex items-center space-x-3 transition-colors ${
                            isDarkMode ? 'hover:bg-zinc-800 text-zinc-200' : 'hover:bg-slate-100 text-slate-700'
                          }`}
                        >
                          <i className="ri-map-pin-2-fill text-amber-500 text-base shrink-0"></i>
                          <span className="truncate">{loc}</span>
                        </button>
                      ))}
                  </div>
                )}
              </div>

              <button
                type="submit"
                className="w-full py-4 rounded-2xl font-extrabold text-lg transition-all mt-4 flex items-center justify-center space-x-2.5 bg-amber-500 hover:bg-amber-400 text-black shadow-lg shadow-amber-500/25 btn-shimmer btn-interactive btn-icon-slide cursor-pointer"
              >
                <span>Calculate Fares</span>
                <i className="ri-arrow-right-line text-xl btn-icon-target"></i>
              </button>
            </form>
          ) : (
            <div className="space-y-5">
              <div className={`p-4 rounded-2xl border space-y-2 ${
                isDarkMode ? 'bg-[#181818] border-zinc-800' : 'bg-slate-50 border-slate-200'
              }`}>
                <div className="text-sm font-semibold flex items-center space-x-2">
                  <span className="w-3 h-3 rounded-full bg-amber-500" />
                  <span className="truncate">From: {pickup}</span>
                </div>
                <div className="text-sm font-semibold flex items-center space-x-2">
                  <span className="w-3 h-3 rounded-sm bg-black dark:bg-white" />
                  <span className="truncate">To: {destination}</span>
                </div>
                <div className="text-xs font-bold text-amber-500 pt-1">Distance: ~14.2 km (28 mins)</div>
              </div>

              <div className="space-y-3">
                <div className="text-xs font-bold uppercase tracking-wider text-slate-400">Choose Vehicle Tier</div>
                {vehicleCategories.map((v) => (
                  <div
                    key={v.id}
                    onClick={() => setSelectedVehicle(v.id)}
                    className={`p-3.5 rounded-2xl border flex items-center justify-between cursor-pointer transition-all ${
                      selectedVehicle === v.id
                        ? (isDarkMode ? 'bg-zinc-800 border-amber-400' : 'bg-amber-50/50 border-amber-500 ring-2 ring-amber-500')
                        : (isDarkMode ? 'bg-[#18181B] border-zinc-800' : 'bg-slate-100 border-slate-200')
                    }`}
                  >
                    <div className="flex items-center space-x-3">
                      <div className={`w-10 h-10 rounded-xl flex items-center justify-center text-xl ${
                        isDarkMode ? 'bg-zinc-900 text-amber-400' : 'bg-amber-100 text-amber-600'
                      }`}>
                        <i className={v.icon}></i>
                      </div>
                      <div>
                        <div className="font-bold text-sm">{v.name}</div>
                        <div className="text-xs text-slate-400">{v.time}</div>
                      </div>
                    </div>
                    <span className="text-lg font-extrabold text-amber-500">{v.price}</span>
                  </div>
                ))}
              </div>

              <div className="flex items-center space-x-3 pt-2">
                <button
                  type="button"
                  onClick={() => setIsCalculated(false)}
                  className="px-5 py-3.5 rounded-2xl font-bold text-sm border bg-zinc-100 hover:bg-zinc-200 dark:bg-zinc-800 dark:hover:bg-zinc-700 text-zinc-700 dark:text-zinc-300 transition-all border-zinc-200 dark:border-zinc-700/60 btn-interactive cursor-pointer"
                >
                  Edit
                </button>
                <button
                  type="button"
                  onClick={handleBookNow}
                  className="flex-1 py-3.5 rounded-2xl font-extrabold text-base bg-amber-500 hover:bg-amber-400 text-black shadow-lg shadow-amber-500/25 btn-shimmer btn-interactive btn-icon-slide cursor-pointer flex items-center justify-center space-x-2"
                >
                  <span>Confirm & Book</span>
                  <i className="ri-arrow-right-line text-lg btn-icon-target"></i>
                </button>
              </div>
            </div>
          )}
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default RidePage;
