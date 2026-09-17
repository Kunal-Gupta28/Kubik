import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import Header from '../components/Header';
import Footer from '../components/Footer';
import KubikLogoIcon from '../components/KubikLogoIcon';
import VoidHeroVideo from '../components/VoidHeroVideo';
import CatCabStoryModal from '../components/CatCabStoryModal';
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

const Start = () => {
  const navigate = useNavigate();
  const { isDarkMode } = useTheme();
  const { setPickup: setGlobalPickup, setDestination: setGlobalDestination, setVehicleInfo, setFare: setGlobalFare } = useRideContext();

  const [activeTab, setActiveTab] = useState('ride'); // 'ride' | 'drive'
  const [pickup, setPickup] = useState('');
  const [destination, setDestination] = useState('');
  const [activeInput, setActiveInput] = useState(null); // 'pickup' | 'destination' | null
  const [selectedVehicle, setSelectedVehicle] = useState('go');
  const [isCalculated, setIsCalculated] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');
  const [isCatStoryOpen, setIsCatStoryOpen] = useState(false);

  const isSwapEnabled = Boolean(pickup.trim() || destination.trim());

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

  const handleBookNow = (vehicleId) => {
    const chosen = vehicleCategories.find((v) => v.id === (vehicleId || selectedVehicle)) || vehicleCategories[1];
    setVehicleInfo(chosen);
    setGlobalFare(chosen.numericPrice);
    setGlobalPickup(pickup);
    setGlobalDestination(destination);

    const token = localStorage.getItem('token');
    const bookingState = {
      pickup,
      destination,
      vehicle: chosen.id
    };

    if (token) {
      navigate('/home', { state: bookingState });
    } else {
      navigate('/users/login', { state: bookingState });
    }
  };

  const swapLocations = () => {
    if (!isSwapEnabled) return;
    const temp = pickup;
    setPickup(destination);
    setDestination(temp);
    setErrorMsg('');
  };

  return (
    <div className={`min-h-[100dvh] min-h-[100svh] w-full max-w-full flex flex-col font-sans transition-colors duration-300 overflow-x-hidden ${
      isDarkMode 
        ? 'bg-[#000000] text-white selection:bg-white selection:text-black' 
        : 'bg-[#F8FAFC] text-[#0F172A] selection:bg-[#0F172A] selection:text-white'
    }`}>
      {/* Header */}
      <Header activePage="start" />

      {/* Hero Section */}
      <section id="ride-box" className={`w-full min-h-[calc(100dvh-68px)] min-h-[calc(100svh-68px)] py-[4dvh] px-6 md:px-12 lg:px-16 relative overflow-hidden border-b flex items-center transition-colors duration-300 ${
        isDarkMode 
          ? 'bg-[#000000] border-zinc-800 text-white' 
          : 'bg-gradient-to-b from-[#F1F5F9] via-[#F8FAFC] to-[#F8FAFC] border-slate-200 text-[#0F172A]'
      }`}>
        <div className="w-full max-w-full flex flex-col lg:flex-row items-center justify-between gap-10 lg:gap-16">
          {/* Booking Card - Optimal Comfort Dimensions */}
          <div className={`w-full lg:w-[420px] xl:w-[440px] shrink-0 border rounded-3xl p-5 sm:p-6 transition-all duration-300 ${
            isDarkMode 
              ? 'bg-[#0d0d12]/95 border-zinc-800/90 text-white shadow-2xl backdrop-blur-2xl' 
              : 'bg-white/95 border-slate-200/90 text-[#0F172A] shadow-[0_20px_60px_-15px_rgba(15,23,42,0.12)] backdrop-blur-2xl'
          }`}>
            {/* Segmented Mode Switcher Tabs */}
            <div className="grid grid-cols-2 gap-1 p-1 rounded-2xl border mb-5 bg-slate-100/90 dark:bg-zinc-900/90 border-slate-200/80 dark:border-zinc-800">
              <button
                type="button"
                onClick={() => setActiveTab('ride')}
                className={`py-2 px-3 rounded-xl text-xs sm:text-sm font-extrabold transition-all flex items-center justify-center space-x-2 cursor-pointer ${
                  activeTab === 'ride'
                    ? (isDarkMode ? 'bg-zinc-800 text-white shadow-sm' : 'bg-white text-slate-900 shadow-sm border border-slate-200/80')
                    : (isDarkMode ? 'text-zinc-400 hover:text-white' : 'text-slate-500 hover:text-slate-900')
                }`}
              >
                <i className="ri-car-fill text-amber-500 text-base"></i>
                <span>Request Ride</span>
              </button>

              <button
                type="button"
                onClick={() => setActiveTab('drive')}
                className={`py-2 px-3 rounded-xl text-xs sm:text-sm font-extrabold transition-all flex items-center justify-center space-x-2 cursor-pointer ${
                  activeTab === 'drive'
                    ? (isDarkMode ? 'bg-zinc-800 text-white shadow-sm' : 'bg-white text-slate-900 shadow-sm border border-slate-200/80')
                    : (isDarkMode ? 'text-zinc-400 hover:text-white' : 'text-slate-500 hover:text-slate-900')
                }`}
              >
                <i className="ri-steering-2-line text-amber-500 text-base"></i>
                <span>Drive & Earn</span>
              </button>
            </div>

            {activeTab === 'ride' ? (
              <div>
                <div className="inline-flex items-center space-x-1.5 px-3 py-1 rounded-full text-[11px] font-extrabold uppercase tracking-wider mb-3 bg-[#06C167]/15 text-[#06C167] border border-[#06C167]/30">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#06C167] animate-pulse" />
                  <span>24/7 Instant Dispatch</span>
                </div>

                <h1 className="text-2xl sm:text-3xl font-black tracking-tight mb-4 leading-tight text-slate-900 dark:text-white">
                  Go anywhere with Kubik
                </h1>

                {errorMsg && (
                  <div className="mb-3 px-3.5 py-2 rounded-xl bg-red-500/10 border border-red-500/30 text-red-500 text-xs font-semibold flex items-center space-x-2">
                    <i className="ri-error-warning-fill text-base"></i>
                    <span>{errorMsg}</span>
                  </div>
                )}

                {!isCalculated ? (
                  <form onSubmit={handleSearchPrices} className="space-y-4 mb-4 relative">
                    {/* Inputs & Vertical Timeline Container */}
                    <div className="relative space-y-3">
                      {/* Floating Circular Swap Button */}
                      <button
                        type="button"
                        onClick={swapLocations}
                        disabled={!isSwapEnabled}
                        title={isSwapEnabled ? "Swap pickup & destination" : "Enter pickup or destination to swap"}
                        className={`w-9 h-9 rounded-full border shadow-md flex items-center justify-center transition-all absolute right-3 top-1/2 -translate-y-1/2 z-20 ${
                          !isSwapEnabled
                            ? 'opacity-30 cursor-not-allowed border-slate-200 dark:border-zinc-800 bg-slate-100 dark:bg-zinc-900 text-slate-400 dark:text-zinc-600'
                            : isDarkMode 
                              ? 'bg-zinc-800 border-zinc-700 text-amber-400 hover:bg-zinc-700 hover:scale-110 active:scale-95 cursor-pointer' 
                              : 'bg-white border-slate-200 text-amber-500 hover:bg-amber-400 hover:text-black hover:scale-110 active:scale-95 cursor-pointer'
                        }`}
                      >
                        <i className="ri-arrow-up-down-line text-sm font-bold"></i>
                      </button>

                      {/* Pickup Input */}
                      <div className="relative">
                        <div className="absolute left-3.5 top-1/2 -translate-y-1/2 w-2.5 h-2.5 rounded-full bg-[#06C167] shadow-sm shadow-emerald-500/50 z-10" />
                        <input
                          type="text"
                          placeholder="Enter pickup location"
                          value={pickup}
                          onFocus={() => setActiveInput('pickup')}
                          onChange={(e) => {
                            setPickup(e.target.value);
                            if (errorMsg) setErrorMsg('');
                          }}
                          className={`w-full text-xs sm:text-sm font-semibold py-3 pl-9 pr-12 rounded-2xl border focus:outline-none transition-all ${
                            isDarkMode 
                              ? 'bg-zinc-900 text-white placeholder-zinc-500 border-zinc-800 focus:border-amber-400' 
                              : 'bg-white text-slate-900 placeholder-slate-400 border-slate-200 focus:border-amber-400 shadow-sm'
                          }`}
                        />
                        {pickup && (
                          <button
                            type="button"
                            onClick={() => setPickup('')}
                            className="absolute right-12 top-1/2 -translate-y-1/2 text-zinc-400 hover:text-zinc-600 p-0.5 z-10"
                          >
                            <i className="ri-close-line text-base"></i>
                          </button>
                        )}
                      </div>

                      {/* Destination Input */}
                      <div className="relative">
                        <div className="absolute left-3.5 top-1/2 -translate-y-1/2 w-2.5 h-2.5 rounded-sm bg-indigo-500 shadow-sm shadow-indigo-500/50 z-10" />
                        <input
                          type="text"
                          placeholder="Where to?"
                          value={destination}
                          onFocus={() => setActiveInput('destination')}
                          onChange={(e) => {
                            setDestination(e.target.value);
                            if (errorMsg) setErrorMsg('');
                          }}
                          className={`w-full text-xs sm:text-sm font-semibold py-3 pl-9 pr-12 rounded-2xl border focus:outline-none transition-all ${
                            isDarkMode 
                              ? 'bg-zinc-900 text-white placeholder-zinc-500 border-zinc-800 focus:border-amber-400' 
                              : 'bg-white text-slate-900 placeholder-slate-400 border-slate-200 focus:border-amber-400 shadow-sm'
                          }`}
                        />
                        {destination && (
                          <button
                            type="button"
                            onClick={() => setDestination('')}
                            className="absolute right-12 top-1/2 -translate-y-1/2 text-zinc-400 hover:text-zinc-600 p-0.5 z-10"
                          >
                            <i className="ri-close-line text-base"></i>
                          </button>
                        )}
                      </div>

                      {/* Autocomplete Suggestions Box */}
                      {activeInput && (
                        <div className={`absolute top-full left-0 right-0 z-50 border rounded-2xl p-2 shadow-2xl space-y-1 mt-1 transition-all ${
                          isDarkMode 
                            ? 'bg-[#16161a]/95 border-zinc-700 text-white backdrop-blur-xl' 
                            : 'bg-white/95 border-slate-200 text-slate-800 backdrop-blur-xl shadow-xl'
                        }`}>
                          <div className="text-[10px] font-bold uppercase tracking-wider px-2.5 py-1 text-slate-400 flex items-center justify-between border-b border-slate-100 dark:border-zinc-800 mb-1">
                            <span>Suggested Locations</span>
                            <button
                              type="button"
                              onClick={() => setActiveInput(null)}
                              className="text-[11px] hover:underline text-slate-400 font-semibold"
                            >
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
                                  if (activeInput === 'pickup') {
                                    setPickup(loc);
                                  } else {
                                    setDestination(loc);
                                  }
                                  setActiveInput(null);
                                }}
                                className={`w-full text-left px-3 py-2 rounded-xl text-xs font-medium flex items-center space-x-2.5 transition-colors ${
                                  isDarkMode ? 'hover:bg-zinc-800 text-zinc-200' : 'hover:bg-slate-100 text-slate-700'
                                }`}
                              >
                                <i className="ri-map-pin-2-fill text-amber-500 text-xs shrink-0"></i>
                                <span className="truncate">{loc}</span>
                              </button>
                            ))}
                        </div>
                      )}
                    </div>

                    {/* Instant Dispatch & Upfront Guarantee Badges */}
                    <div className="flex items-center justify-between pt-1">
                      <span className="text-xs flex items-center space-x-1.5 font-extrabold text-amber-500">
                        <i className="ri-flashlight-fill"></i>
                        <span>Instant Dispatch</span>
                      </span>

                      <span className="text-xs flex items-center space-x-1 font-bold text-slate-600 dark:text-zinc-300">
                        <i className="ri-shield-check-fill text-[#06C167] text-sm"></i>
                        <span>Guaranteed Upfront Fare</span>
                      </span>
                    </div>

                    {/* See Prices Button */}
                    <button
                      type="submit"
                      className="w-full py-3.5 rounded-2xl font-extrabold text-sm sm:text-base text-black bg-amber-400 hover:bg-amber-300 shadow-lg shadow-amber-400/25 hover:shadow-amber-400/40 transition-all cursor-pointer flex items-center justify-center space-x-2 btn-shimmer btn-interactive btn-icon-slide mt-2"
                    >
                      <span>See Prices & Rides</span>
                      <i className="ri-arrow-right-line text-lg font-bold btn-icon-target"></i>
                    </button>
                  </form>
                ) : (
                  /* Calculated Fare Result Breakdown Panel */
                  <div className="space-y-3.5 animate-in fade-in duration-300 mb-4">
                    {/* Route Header */}
                    <div className={`px-4 py-3 rounded-2xl border flex items-center justify-between text-xs ${
                      isDarkMode ? 'bg-zinc-900 border-zinc-800' : 'bg-slate-50 border-slate-200 shadow-sm'
                    }`}>
                      <div className="flex items-center space-x-2 truncate mr-2">
                        <span className="w-2 h-2 rounded-full bg-[#06C167] shrink-0" />
                        <span className="font-bold truncate max-w-[95px] sm:max-w-[125px]">{pickup}</span>
                        <i className="ri-arrow-right-line text-slate-400 text-xs"></i>
                        <span className="w-2 h-2 rounded-xs bg-indigo-500 shrink-0" />
                        <span className="font-bold truncate max-w-[95px] sm:max-w-[125px]">{destination}</span>
                      </div>
                      <span className="text-[11px] font-extrabold text-amber-500 shrink-0">~14.2 km · 28m</span>
                    </div>

                    {/* 2x2 Grid of Vehicle Options */}
                    <div className="grid grid-cols-2 gap-2.5">
                      {vehicleCategories.map((v) => (
                        <div
                          key={v.id}
                          onClick={() => setSelectedVehicle(v.id)}
                          className={`p-3 rounded-2xl border flex items-center justify-between cursor-pointer transition-all ${
                            selectedVehicle === v.id
                              ? (isDarkMode ? 'bg-zinc-800 border-amber-400 ring-1 ring-amber-400' : 'bg-white border-amber-400 ring-2 ring-amber-400/40 shadow-md')
                              : (isDarkMode ? 'bg-zinc-900 border-zinc-800 hover:border-zinc-700' : 'bg-slate-50 border-slate-200 hover:border-slate-300')
                          }`}
                        >
                          <div className="flex items-center space-x-2 truncate">
                            <i className={`${v.icon} text-lg ${selectedVehicle === v.id ? 'text-amber-500' : 'text-slate-400'}`}></i>
                            <div className="truncate">
                              <div className="font-bold text-xs truncate">{v.name}</div>
                              <div className="text-[10px] text-slate-400">{v.time}</div>
                            </div>
                          </div>
                          <span className="text-xs font-black text-[#06C167] ml-1 shrink-0">{v.price}</span>
                        </div>
                      ))}
                    </div>

                    {/* Compact Actions */}
                    <div className="flex items-center space-x-2.5 pt-0.5">
                      <button
                        type="button"
                        onClick={() => setIsCalculated(false)}
                        className={`px-3.5 py-3 rounded-2xl font-bold text-xs border transition-all ${
                          isDarkMode 
                            ? 'bg-zinc-800 border-zinc-700 text-zinc-300 hover:bg-zinc-700' 
                            : 'bg-slate-100 border-slate-200 text-slate-700 hover:bg-slate-200'
                        }`}
                      >
                        Edit Route
                      </button>
                      <button
                        type="button"
                        onClick={() => handleBookNow()}
                        className="flex-1 py-3 rounded-2xl font-extrabold text-xs sm:text-sm text-black bg-amber-400 hover:bg-amber-300 shadow-md shadow-amber-400/20 transition-all active:scale-[0.98] text-center"
                      >
                        Book {vehicleCategories.find(v => v.id === selectedVehicle)?.name || 'Ride'} →
                      </button>
                    </div>
                  </div>
                )}

                {/* Footer Strip */}
                <div className="pt-4 mt-3 border-t border-slate-200 dark:border-zinc-800 flex flex-col sm:flex-row items-center justify-between gap-2.5 text-xs">
                  <button
                    type="button"
                    onClick={() => setIsCatStoryOpen(true)}
                    className="w-full sm:w-auto px-3 py-1.5 rounded-full bg-amber-500/15 border border-amber-500/30 text-amber-600 dark:text-amber-400 font-extrabold text-[11px] hover:bg-amber-500/25 transition-all cursor-pointer flex items-center justify-center space-x-1.5 shadow-xs"
                  >
                    <span>🐱 Watch Kitty's Cab Story</span>
                  </button>

                  <div className="flex items-center space-x-1.5 text-slate-500 dark:text-zinc-400 font-medium">
                    <span>Already registered?</span>
                    <Link to="/users/login" className="font-extrabold text-amber-600 dark:text-amber-400 hover:underline">
                      Sign in →
                    </Link>
                  </div>
                </div>
              </div>
            ) : (
              <div>
                <span className="text-xs font-bold text-amber-500 uppercase tracking-widest block mb-2">Captain Partner</span>
                <h1 className="text-2xl sm:text-3xl font-black tracking-tight mb-3 leading-tight">
                  Drive & earn on your schedule
                </h1>
                <p className={`text-sm mb-5 leading-relaxed ${
                  isDarkMode ? 'text-zinc-400' : 'text-slate-600'
                }`}>
                  Make daily income with industry-low commission rates, instant cashouts, and 24/7 dedicated support.
                </p>

                <div className="space-y-2.5 mb-4">
                  <Link
                    to="/captains/signup"
                    className={`w-full py-3.5 rounded-xl font-extrabold text-sm sm:text-base text-center block transition-all active:scale-[0.98] ${
                      isDarkMode 
                        ? 'bg-white text-black hover:bg-zinc-200' 
                        : 'bg-[#0F172A] text-white hover:bg-slate-800 shadow-slate-900/10'
                    }`}
                  >
                    Register as Captain
                  </Link>
                  <Link
                    to="/captains/login"
                    className={`w-full py-3 rounded-xl font-bold text-xs sm:text-sm text-center border transition-all block ${
                      isDarkMode 
                        ? 'bg-[#1F1F1F] text-white hover:bg-zinc-800 border-zinc-800' 
                        : 'bg-[#F1F5F9] text-[#0F172A] hover:bg-slate-200 border-slate-300'
                    }`}
                  >
                    Captain Sign In
                  </Link>
                </div>
              </div>
            )}
          </div>

          {/* Right Column Video Animation Showcase */}
          <div className="flex-1 w-full h-full min-h-[420px] flex flex-col justify-center">
            <VoidHeroVideo isDarkMode={isDarkMode} />
          </div>
        </div>
      </section>

      {/* Services Fleet Showcase */}
      <section id="services" className={`w-full max-w-full px-6 md:px-12 lg:px-16 py-[10dvh] transition-colors duration-300 ${
        isDarkMode ? 'bg-[#050505]' : 'bg-[#F8FAFC]'
      }`}>
        <div className="mb-14 text-center md:text-left flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div>
            <span className="text-xs font-bold text-amber-500 uppercase tracking-widest block mb-2">Ride Fleet</span>
            <h2 className="text-3xl sm:text-5xl font-black tracking-tight">
              A ride for every journey
            </h2>
          </div>
          <p className={`text-base max-w-md ${
            isDarkMode ? 'text-zinc-400' : 'text-slate-600'
          }`}>
            Choose from economical bike taxis, comfortable hatchbacks, spacious autos, or executive sedans.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8">
          {vehicleCategories.map((v) => {
            const isSelected = selectedVehicle === v.id;
            return (
              <div
                key={v.id}
                onClick={() => {
                  setSelectedVehicle(v.id);
                  handleBookNow(v.id);
                }}
                className={`group border rounded-3xl p-7 transition-all duration-300 cursor-pointer flex flex-col justify-between hover:-translate-y-2 relative overflow-hidden ${
                  isSelected
                    ? isDarkMode
                      ? 'bg-gradient-to-b from-[#16161f] to-[#121217] border-amber-400 text-white shadow-2xl shadow-amber-500/10 ring-2 ring-amber-400/40'
                      : 'bg-gradient-to-b from-white via-white to-amber-50/60 border-2 border-amber-400 text-slate-900 shadow-[0_20px_50px_-10px_rgba(245,158,11,0.22)] ring-4 ring-amber-400/20'
                    : isDarkMode
                      ? 'bg-[#0d0d12] border-zinc-800/90 text-white hover:border-amber-400/40 shadow-lg'
                      : 'bg-white/95 border-slate-200/90 text-slate-900 hover:border-amber-400/50 shadow-[0_10px_30px_-5px_rgba(15,23,42,0.06)] hover:shadow-xl'
                }`}
              >
                <div>
                  <div className="flex items-center justify-between mb-6">
                    <div className={`w-14 h-14 rounded-2xl flex items-center justify-center text-2xl transition-transform duration-300 group-hover:scale-110 ${
                      isSelected
                        ? 'bg-amber-400 text-black shadow-md shadow-amber-400/30 font-black'
                        : isDarkMode
                          ? 'bg-zinc-800 text-amber-400 border border-zinc-700'
                          : 'bg-slate-100 text-slate-800 border border-slate-200'
                    }`}>
                      <i className={v.icon}></i>
                    </div>

                    <span className={`text-[11px] font-extrabold px-3 py-1 rounded-full border transition-colors ${
                      isSelected
                        ? 'bg-amber-400 text-black border-amber-400 shadow-xs'
                        : isDarkMode
                          ? 'bg-zinc-900 text-zinc-300 border-zinc-700'
                          : 'bg-slate-100 text-slate-700 border-slate-200'
                    }`}>
                      {v.badge}
                    </span>
                  </div>

                  <h3 className="text-2xl font-black tracking-tight mb-2 text-slate-900 dark:text-white">
                    {v.name}
                  </h3>
                  <p className="text-xs font-medium leading-relaxed mb-6 text-slate-500 dark:text-zinc-400">
                    {v.desc}
                  </p>
                </div>

                <div className="pt-4 border-t border-slate-200/80 dark:border-zinc-800/80 flex items-center justify-between text-xs">
                  <span className="font-extrabold text-amber-600 dark:text-amber-400 flex items-center gap-1">
                    <i className="ri-flashlight-fill"></i> {v.tag}
                  </span>
                  <span className="font-bold text-slate-600 dark:text-zinc-300 bg-slate-100 dark:bg-zinc-800/90 px-2.5 py-1 rounded-xl border border-slate-200/80 dark:border-zinc-700/80">
                    {v.time}
                  </span>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Driver Partner Section */}
      <section id="drive-section" className={`w-full max-w-full py-[10dvh] px-6 md:px-12 lg:px-16 border-y transition-colors duration-300 ${
        isDarkMode ? 'bg-[#0E0F12] border-zinc-800' : 'bg-[#F1F5F9] border-slate-200'
      }`}>
        <div className="w-full max-w-full flex flex-col md:flex-row items-center justify-between gap-12">
          <div className="flex-1 max-w-2xl">
            <span className="text-xs font-bold text-amber-500 uppercase tracking-widest mb-3 block">Captain Opportunity</span>
            <h2 className="text-3xl sm:text-6xl font-black tracking-tight mb-6 leading-tight">
              Drive when you want, make what you need
            </h2>
            <p className={`text-lg mb-10 leading-relaxed ${
              isDarkMode ? 'text-zinc-400' : 'text-slate-600'
            }`}>
              Earn on your terms with daily payouts, low commissions, and dedicated captain support.
            </p>

            <div className="flex flex-col sm:flex-row gap-4">
              <Link
                to="/captains/signup"
                className={`px-10 py-5 rounded-2xl font-extrabold text-lg text-center transition-all hover:scale-105 active:scale-95 shadow-xl ${
                  isDarkMode ? 'bg-white text-black hover:bg-zinc-200' : 'bg-[#0F172A] text-white hover:bg-slate-800 shadow-slate-900/10'
                }`}
              >
                Get started as driver
              </Link>
              <Link
                to="/captains/login"
                className={`px-10 py-5 rounded-2xl font-bold text-lg text-center border transition-all hover:scale-105 active:scale-95 ${
                  isDarkMode 
                    ? 'bg-zinc-900 border-zinc-800 text-zinc-200 hover:bg-zinc-800' 
                    : 'bg-white border-slate-300 text-slate-800 hover:bg-slate-100 shadow-sm'
                }`}
              >
                Sign in to drive
              </Link>
            </div>
          </div>

          <div className={`w-full md:w-[540px] border rounded-3xl p-10 shadow-2xl transition-colors duration-300 ${
            isDarkMode 
              ? 'bg-[#050505] border-zinc-800 text-white' 
              : 'bg-white border-slate-200 text-[#0F172A] shadow-[0_20px_50px_rgba(15,23,42,0.06)]'
          }`}>
            <h3 className="text-2xl font-bold mb-6 flex items-center space-x-3">
              <i className="ri-money-rupee-circle-fill text-amber-500 text-3xl"></i>
              <span>Driver Earnings Guarantee</span>
            </h3>
            <ul className={`space-y-5 text-base ${
              isDarkMode ? 'text-zinc-400' : 'text-slate-600'
            }`}>
              <li className="flex items-start space-x-3">
                <i className="ri-check-line text-amber-500 font-extrabold text-xl"></i>
                <span><strong className={isDarkMode ? 'text-white' : 'text-[#0F172A]'}>Instant Cashout:</strong> Direct bank transfers whenever you request.</span>
              </li>
              <li className="flex items-start space-x-3">
                <i className="ri-check-line text-amber-500 font-extrabold text-xl"></i>
                <span><strong className={isDarkMode ? 'text-white' : 'text-[#0F172A]'}>Flexible Hours:</strong> Turn trip requests on or off freely.</span>
              </li>
              <li className="flex items-start space-x-3">
                <i className="ri-check-line text-amber-500 font-extrabold text-xl"></i>
                <span><strong className={isDarkMode ? 'text-white' : 'text-[#0F172A]'}>Fair Commissions:</strong> Maximum driver earnings retained per trip.</span>
              </li>
            </ul>
          </div>
        </div>
      </section>

      {/* Safety Section */}
      <section id="safety" className={`w-full max-w-full px-6 md:px-12 lg:px-16 py-[10dvh] transition-colors duration-300 ${
        isDarkMode ? 'bg-[#000000]' : 'bg-[#F8FAFC]'
      }`}>
        <div className="mb-14">
          <span className="text-xs font-bold text-amber-500 uppercase tracking-widest mb-2 block">Safety First Standard</span>
          <h2 className="text-3xl sm:text-5xl font-black tracking-tight mb-4">
            Your safety drives us
          </h2>
          <p className={`text-lg max-w-2xl ${
            isDarkMode ? 'text-zinc-400' : 'text-slate-600'
          }`}>
            Whether you're in the back seat or behind the wheel, your security is our top priority.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
          <div className={`border rounded-3xl p-8 space-y-4 transition-all ${
            isDarkMode 
              ? 'bg-[#121212] border-zinc-800 hover:border-zinc-700' 
              : 'bg-white border-slate-200 hover:border-slate-400 shadow-sm hover:shadow-md'
          }`}>
            <div className={`w-14 h-14 rounded-2xl flex items-center justify-center text-2xl ${
              isDarkMode ? 'bg-zinc-900 border border-zinc-800' : 'bg-slate-100 border border-slate-200'
            }`}>
              <i className="ri-shield-check-fill text-amber-500"></i>
            </div>
            <h3 className="text-2xl font-bold">100% Background Checks</h3>
            <p className={`text-base leading-relaxed ${
              isDarkMode ? 'text-zinc-400' : 'text-slate-600'
            }`}>
              All Captains must pass criminal background verification and vehicle safety inspections before taking trips.
            </p>
          </div>

          <div className={`border rounded-3xl p-8 space-y-4 transition-all ${
            isDarkMode 
              ? 'bg-[#121212] border-zinc-800 hover:border-zinc-700' 
              : 'bg-white border-slate-200 hover:border-slate-400 shadow-sm hover:shadow-md'
          }`}>
            <div className={`w-14 h-14 rounded-2xl flex items-center justify-center text-2xl ${
              isDarkMode ? 'bg-zinc-900 border border-zinc-800' : 'bg-slate-100 border border-slate-200'
            }`}>
              <i className="ri-map-pin-user-fill text-amber-500"></i>
            </div>
            <h3 className="text-2xl font-bold">Live GPS Trip Sharing</h3>
            <p className={`text-base leading-relaxed ${
              isDarkMode ? 'text-zinc-400' : 'text-slate-600'
            }`}>
              Share your live location and trip route with family or friends in real time so they know when you arrive safely.
            </p>
          </div>

          <div className={`border rounded-3xl p-8 space-y-4 transition-all ${
            isDarkMode 
              ? 'bg-[#121212] border-zinc-800 hover:border-zinc-700' 
              : 'bg-white border-slate-200 hover:border-slate-400 shadow-sm hover:shadow-md'
          }`}>
            <div className={`w-14 h-14 rounded-2xl flex items-center justify-center text-2xl ${
              isDarkMode ? 'bg-zinc-900 border border-zinc-800' : 'bg-slate-100 border border-slate-200'
            }`}>
              <i className="ri-customer-service-2-fill text-amber-500"></i>
            </div>
            <h3 className="text-2xl font-bold">24/7 Safety Support</h3>
            <p className={`text-base leading-relaxed ${
              isDarkMode ? 'text-zinc-400' : 'text-slate-600'
            }`}>
              Access 24/7 dedicated safety support with emergency assistance built directly into the app.
            </p>
          </div>
        </div>
      </section>

      <CatCabStoryModal isOpen={isCatStoryOpen} onClose={() => setIsCatStoryOpen(false)} />
      <Footer />
    </div>
  );
};

export default Start;
