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
  const [scheduleTime, setScheduleTime] = useState('now');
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

  const handleBookNow = (vehicleId) => {
    const chosen = vehicleCategories.find((v) => v.id === (vehicleId || selectedVehicle)) || vehicleCategories[1];
    setVehicleInfo(chosen);
    setGlobalFare(chosen.numericPrice);
    setGlobalPickup(pickup);
    setGlobalDestination(destination);

    const token = localStorage.getItem('token');
    if (token) {
      navigate('/home');
    } else {
      navigate('/users/login', {
        state: { pickup, destination, vehicle: chosen.id }
      });
    }
  };

  const swapLocations = () => {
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
          <div className={`w-full lg:w-[410px] xl:w-[430px] shrink-0 border rounded-3xl p-5 sm:p-6.5 transition-all duration-300 ${
            isDarkMode 
              ? 'bg-[#121212] border-zinc-800 text-white shadow-2xl' 
              : 'bg-white border-slate-200/90 text-[#0F172A] shadow-[0_20px_50px_rgba(15,23,42,0.06)]'
          }`}>
            {/* Mode Switcher Tabs */}
            <div className={`flex items-center border-b pb-3 mb-4 space-x-6 ${
              isDarkMode ? 'border-zinc-800' : 'border-slate-200'
            }`}>
              <button
                onClick={() => setActiveTab('ride')}
                className={`flex items-center space-x-2 text-sm sm:text-base font-bold pb-1.5 border-b-2 transition-all ${
                  activeTab === 'ride'
                    ? (isDarkMode ? 'border-white text-white' : 'border-[#0F172A] text-[#0F172A]')
                    : (isDarkMode ? 'border-transparent text-zinc-400 hover:text-zinc-200' : 'border-transparent text-slate-400 hover:text-slate-700')
                }`}
              >
                <i className="ri-car-fill text-lg sm:text-xl text-[#06C167]"></i>
                <span>Request Ride</span>
              </button>

              <button
                onClick={() => setActiveTab('drive')}
                className={`flex items-center space-x-2 text-sm sm:text-base font-bold pb-1.5 border-b-2 transition-all ${
                  activeTab === 'drive'
                    ? (isDarkMode ? 'border-white text-white' : 'border-[#0F172A] text-[#0F172A]')
                    : (isDarkMode ? 'border-transparent text-zinc-400 hover:text-zinc-200' : 'border-transparent text-slate-400 hover:text-slate-700')
                }`}
              >
                <i className="ri-steering-2-line text-lg sm:text-xl text-[#06C167]"></i>
                <span>Drive & Earn</span>
              </button>
            </div>

            {activeTab === 'ride' ? (
              <div>
                <div className={`inline-flex items-center space-x-1.5 px-3 py-0.5 rounded-full text-[11px] font-bold uppercase tracking-wider mb-3 border ${
                  isDarkMode 
                    ? 'bg-emerald-500/10 border-emerald-500/20 text-[#06C167]' 
                    : 'bg-emerald-50 border-emerald-200 text-emerald-700'
                }`}>
                  <span className="w-1.5 h-1.5 rounded-full bg-[#06C167] animate-pulse" />
                  <span>24/7 Instant Dispatch</span>
                </div>

                <h1 className="text-2xl sm:text-[32px] font-black tracking-tight mb-4 leading-tight">
                  Go anywhere with Kubik
                </h1>

                {errorMsg && (
                  <div className="mb-3 px-3.5 py-2 rounded-xl bg-red-500/10 border border-red-500/30 text-red-500 text-xs font-semibold flex items-center space-x-2">
                    <i className="ri-error-warning-fill text-base"></i>
                    <span>{errorMsg}</span>
                  </div>
                )}

                {!isCalculated ? (
                  <form onSubmit={handleSearchPrices} className="space-y-3 mb-4 relative">
                    {/* Inputs & Right Swap Button Container */}
                    <div className="flex items-center space-x-2.5 relative">
                      {/* Left Column: Pickup & Dropoff Inputs */}
                      <div className="flex-1 space-y-2.5">
                        {/* Pickup Input */}
                        <div className="relative">
                          <div className={`absolute left-3.5 top-1/2 -translate-y-1/2 w-2.5 h-2.5 rounded-full border-2 ${
                            isDarkMode ? 'bg-white border-black' : 'bg-[#0F172A] border-white'
                          }`} />
                          <input
                            type="text"
                            placeholder="Enter pickup location"
                            value={pickup}
                            onFocus={() => setActiveInput('pickup')}
                            onChange={(e) => {
                              setPickup(e.target.value);
                              if (errorMsg) setErrorMsg('');
                            }}
                            className={`w-full text-xs sm:text-sm font-medium py-2.5 sm:py-3 pl-10 pr-8 rounded-xl border focus:outline-none transition-all ${
                              isDarkMode 
                                ? 'bg-[#1F1F1F] text-white placeholder-zinc-400 border-zinc-800 focus:border-white' 
                                : 'bg-[#F1F5F9] text-[#0F172A] placeholder-slate-400 border-slate-200 focus:border-[#0F172A] focus:bg-white shadow-inner'
                            }`}
                          />
                          {pickup && (
                            <button
                              type="button"
                              onClick={() => setPickup('')}
                              className="absolute right-2.5 top-1/2 -translate-y-1/2 text-zinc-400 hover:text-zinc-600 p-0.5"
                            >
                              <i className="ri-close-line text-base"></i>
                            </button>
                          )}
                        </div>

                        {/* Dropoff Input */}
                        <div className="relative">
                          <div className={`absolute left-3.5 top-1/2 -translate-y-1/2 w-2.5 h-2.5 ${
                            isDarkMode ? 'bg-white' : 'bg-[#0F172A]'
                          }`} />
                          <input
                            type="text"
                            placeholder="Where to?"
                            value={destination}
                            onFocus={() => setActiveInput('destination')}
                            onChange={(e) => {
                              setDestination(e.target.value);
                              if (errorMsg) setErrorMsg('');
                            }}
                            className={`w-full text-xs sm:text-sm font-medium py-2.5 sm:py-3 pl-10 pr-8 rounded-xl border focus:outline-none transition-all ${
                              isDarkMode 
                                ? 'bg-[#1F1F1F] text-white placeholder-zinc-400 border-zinc-800 focus:border-white' 
                                : 'bg-[#F1F5F9] text-[#0F172A] placeholder-slate-400 border-slate-200 focus:border-[#0F172A] focus:bg-white shadow-inner'
                            }`}
                          />
                          {destination && (
                            <button
                              type="button"
                              onClick={() => setDestination('')}
                              className="absolute right-2.5 top-1/2 -translate-y-1/2 text-zinc-400 hover:text-zinc-600 p-0.5"
                            >
                              <i className="ri-close-line text-base"></i>
                            </button>
                          )}
                        </div>
                      </div>

                      {/* Right Column: Swap Button */}
                      <button
                        type="button"
                        onClick={swapLocations}
                        title="Swap pickup & destination"
                        className={`w-10 h-[82px] shrink-0 rounded-xl border shadow-xs flex items-center justify-center transition-all hover:scale-105 active:scale-95 ${
                          isDarkMode 
                            ? 'bg-zinc-800/90 border-zinc-700 text-white hover:bg-zinc-700' 
                            : 'bg-[#F1F5F9] border-slate-200 text-slate-700 hover:bg-slate-200 hover:text-[#0F172A]'
                        }`}
                      >
                        <i className="ri-arrow-up-down-line text-base font-bold"></i>
                      </button>

                      {/* Autocomplete Suggestions Box - Floating Overlay */}
                      {activeInput && (
                        <div className={`absolute top-full left-0 right-0 z-50 border rounded-xl p-2 shadow-xl space-y-1 mt-1 transition-all ${
                          isDarkMode 
                            ? 'bg-[#181818]/95 border-zinc-700 text-white backdrop-blur-xl' 
                            : 'bg-white/95 border-slate-200 text-slate-800 backdrop-blur-xl'
                        }`}>
                          <div className="text-[10px] font-bold uppercase tracking-wider px-2.5 py-1 text-slate-400 flex items-center justify-between">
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
                                className={`w-full text-left px-3 py-2 rounded-lg text-xs font-medium flex items-center space-x-2.5 transition-colors ${
                                  isDarkMode ? 'hover:bg-zinc-800 text-zinc-200' : 'hover:bg-slate-100 text-slate-700'
                                }`}
                              >
                                <i className="ri-map-pin-2-fill text-[#06C167] text-xs shrink-0"></i>
                                <span className="truncate">{loc}</span>
                              </button>
                            ))}
                        </div>
                      )}
                    </div>

                    {/* Date/Time & Upfront Guarantee */}
                    <div className="flex items-center justify-between pt-1">
                      <div className="relative inline-flex items-center">
                        <div className="pointer-events-none absolute left-2.5 text-[#06C167] font-bold text-xs">
                          <i className="ri-time-line"></i>
                        </div>
                        <select
                          value={scheduleTime}
                          onChange={(e) => setScheduleTime(e.target.value)}
                          className={`appearance-none text-xs font-bold pl-7 pr-7 py-2 rounded-lg border focus:outline-none cursor-pointer transition-all ${
                            isDarkMode 
                              ? 'bg-[#1C1C1E] text-white border-zinc-700/80 hover:bg-zinc-800' 
                              : 'bg-[#F1F5F9] text-[#0F172A] border-slate-200 hover:bg-slate-200/80 shadow-xs'
                          }`}
                        >
                          <option value="now" className={isDarkMode ? 'bg-[#181818] text-white' : 'bg-white text-slate-800'}>Pickup now</option>
                          <option value="later" className={isDarkMode ? 'bg-[#181818] text-white' : 'bg-white text-slate-800'}>Schedule for later</option>
                        </select>
                        <div className="pointer-events-none absolute right-2 text-slate-400 text-xs">
                          <i className="ri-arrow-down-s-line"></i>
                        </div>
                      </div>

                      <span className="text-xs flex items-center space-x-1 font-semibold">
                        <i className="ri-shield-check-fill text-[#06C167] text-sm"></i>
                        <span className={isDarkMode ? 'text-zinc-300' : 'text-slate-700'}>Guaranteed Fare</span>
                      </span>
                    </div>

                    {/* See Prices Button */}
                    <button
                      type="submit"
                      className={`w-full py-3 rounded-xl font-extrabold text-sm sm:text-base transition-all mt-3 flex items-center justify-center space-x-2 shadow-md hover:shadow-lg active:scale-[0.98] ${
                        isDarkMode 
                          ? 'bg-white text-black hover:bg-zinc-100 shadow-white/10' 
                          : 'bg-[#0F172A] text-white hover:bg-[#1E293B] shadow-slate-900/15'
                      }`}
                    >
                      <span>See prices</span>
                      <i className="ri-arrow-right-line text-lg"></i>
                    </button>
                  </form>
                ) : (
                  /* Calculated Fare Result Breakdown Panel */
                  <div className="space-y-3.5 animate-in fade-in duration-300 mb-4">
                    {/* Route Header */}
                    <div className={`px-4 py-2.5 rounded-xl border flex items-center justify-between text-xs ${
                      isDarkMode ? 'bg-[#181818] border-zinc-800' : 'bg-slate-50 border-slate-200'
                    }`}>
                      <div className="flex items-center space-x-2 truncate mr-2">
                        <span className="w-2 h-2 rounded-full bg-emerald-500 shrink-0" />
                        <span className="font-bold truncate max-w-[95px] sm:max-w-[125px]">{pickup}</span>
                        <i className="ri-arrow-right-line text-slate-400 text-xs"></i>
                        <span className="w-2 h-2 rounded-xs bg-[#0F172A] dark:bg-white shrink-0" />
                        <span className="font-bold truncate max-w-[95px] sm:max-w-[125px]">{destination}</span>
                      </div>
                      <span className="text-[11px] font-extrabold text-[#06C167] shrink-0">~14.2 km · 28m</span>
                    </div>

                    {/* 2x2 Grid of Vehicle Options */}
                    <div className="grid grid-cols-2 gap-2.5">
                      {vehicleCategories.map((v) => (
                        <div
                          key={v.id}
                          onClick={() => setSelectedVehicle(v.id)}
                          className={`p-2.5 rounded-xl border flex items-center justify-between cursor-pointer transition-all ${
                            selectedVehicle === v.id
                              ? (isDarkMode ? 'bg-zinc-800 border-white ring-1 ring-white' : 'bg-white border-[#0F172A] ring-2 ring-[#0F172A] shadow-xs')
                              : (isDarkMode ? 'bg-[#181818] border-zinc-800 hover:border-zinc-700' : 'bg-slate-100 border-slate-200 hover:border-slate-300')
                          }`}
                        >
                          <div className="flex items-center space-x-2 truncate">
                            <i className={`${v.icon} text-lg ${selectedVehicle === v.id ? 'text-[#06C167]' : 'text-slate-400'}`}></i>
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
                        className={`px-3.5 py-2.5 rounded-xl font-bold text-xs border transition-all ${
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
                        className={`flex-1 py-2.5 rounded-xl font-extrabold text-xs sm:text-sm transition-all active:scale-[0.98] shadow-md text-center ${
                          isDarkMode 
                            ? 'bg-white text-black hover:bg-zinc-200' 
                            : 'bg-[#0F172A] text-white hover:bg-slate-800'
                        }`}
                      >
                        Book {vehicleCategories.find(v => v.id === selectedVehicle)?.name || 'Ride'} →
                      </button>
                    </div>
                  </div>
                )}

                <div className={`pt-3.5 border-t flex items-center justify-between text-xs ${
                  isDarkMode ? 'border-zinc-800 text-zinc-400' : 'border-slate-200 text-slate-500'
                }`}>
                  <span>Already registered?</span>
                  <Link to="/users/login" className={`font-bold underline ${
                    isDarkMode ? 'text-white hover:text-zinc-200' : 'text-[#0F172A] hover:text-slate-700'
                  }`}>
                    Sign in to book →
                  </Link>
                </div>
              </div>
            ) : (
              <div>
                <span className="text-xs font-bold text-[#06C167] uppercase tracking-widest block mb-2">Captain Partner</span>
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

          {/* Right Column Image Showcase */}
          <div className="flex-1 w-full h-full min-h-[420px] flex flex-col justify-center">
            <div className={`relative w-full h-[58dvh] rounded-3xl overflow-hidden border shadow-xl ${
              isDarkMode ? 'bg-[#090A0C] border-zinc-800' : 'bg-white border-slate-200 shadow-[0_20px_50px_rgba(15,23,42,0.08)]'
            }`}>
              <img
                src="/images/kubik.webp"
                alt="Kubik Premium Mobility"
                className="w-full h-full object-cover opacity-95 hover:scale-105 transition-transform duration-700"
                onError={(e) => {
                  e.target.style.display = 'none';
                }}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent flex flex-col justify-end p-8 md:p-12 text-white">
                <div className="flex items-center space-x-3 mb-3">
                  <span className="px-3.5 py-1 rounded-full bg-[#06C167]/25 border border-[#06C167]/40 text-[#06C167] text-xs font-bold uppercase tracking-wider backdrop-blur-md">
                    ⚡ Live GPS Precision
                  </span>
                  <span className="text-xs text-zinc-200 font-medium">Over 50,000+ City Rides</span>
                </div>
                <h3 className="text-3xl sm:text-4xl font-extrabold leading-tight max-w-xl text-white">
                  Redefining urban transit with speed & safety.
                </h3>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Services Fleet Showcase */}
      <section id="services" className={`w-full max-w-full px-6 md:px-12 lg:px-16 py-[10dvh] transition-colors duration-300 ${
        isDarkMode ? 'bg-[#050505]' : 'bg-[#F8FAFC]'
      }`}>
        <div className="mb-14 text-center md:text-left flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div>
            <span className="text-xs font-bold text-[#06C167] uppercase tracking-widest block mb-2">Ride Fleet</span>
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

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {vehicleCategories.map((v) => (
            <div
              key={v.id}
              onClick={() => setSelectedVehicle(v.id)}
              className={`border rounded-3xl p-8 transition-all duration-300 cursor-pointer flex flex-col justify-between hover:-translate-y-1.5 ${
                selectedVehicle === v.id
                  ? (isDarkMode ? 'bg-[#121417] border-white text-white shadow-2xl' : 'bg-white border-[#0F172A] text-[#0F172A] shadow-xl ring-2 ring-[#0F172A]')
                  : (isDarkMode ? 'bg-[#121212] border-zinc-800 text-white hover:border-zinc-600' : 'bg-white border-slate-200 text-[#0F172A] hover:border-slate-400 shadow-sm')
              }`}
            >
              <div>
                <div className="flex items-center justify-between mb-6">
                  <div className={`w-14 h-14 rounded-2xl flex items-center justify-center text-3xl ${
                    selectedVehicle === v.id 
                      ? (isDarkMode ? 'bg-white text-black' : 'bg-[#0F172A] text-white')
                      : (isDarkMode ? 'bg-zinc-900 text-white' : 'bg-slate-100 text-[#0F172A]')
                  }`}>
                    <i className={v.icon}></i>
                  </div>
                  <span className={`text-xs font-bold px-3 py-1 rounded-full border ${
                    isDarkMode 
                      ? 'bg-zinc-900 text-zinc-300 border-zinc-700' 
                      : 'bg-slate-100 text-slate-700 border-slate-200'
                  }`}>
                    {v.badge}
                  </span>
                </div>

                <h3 className="text-2xl font-bold mb-2">{v.name}</h3>
                <p className={`text-xs leading-relaxed mb-6 ${
                  isDarkMode ? 'text-zinc-400' : 'text-slate-500'
                }`}>{v.desc}</p>
              </div>

              <div className={`pt-6 border-t flex items-center justify-between text-sm font-semibold ${
                isDarkMode ? 'border-zinc-800' : 'border-slate-200'
              }`}>
                <span className={isDarkMode ? 'text-zinc-400' : 'text-slate-500'}>{v.time}</span>
                <span className="text-xl font-extrabold text-[#06C167]">{v.price} est.</span>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Driver Partner Section */}
      <section id="drive-section" className={`w-full max-w-full py-[10dvh] px-6 md:px-12 lg:px-16 border-y transition-colors duration-300 ${
        isDarkMode ? 'bg-[#0E0F12] border-zinc-800' : 'bg-[#F1F5F9] border-slate-200'
      }`}>
        <div className="w-full max-w-full flex flex-col md:flex-row items-center justify-between gap-12">
          <div className="flex-1 max-w-2xl">
            <span className="text-xs font-bold text-[#06C167] uppercase tracking-widest mb-3 block">Captain Opportunity</span>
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
              <i className="ri-money-rupee-circle-fill text-[#06C167] text-3xl"></i>
              <span>Driver Earnings Guarantee</span>
            </h3>
            <ul className={`space-y-5 text-base ${
              isDarkMode ? 'text-zinc-400' : 'text-slate-600'
            }`}>
              <li className="flex items-start space-x-3">
                <i className="ri-check-line text-[#06C167] font-extrabold text-xl"></i>
                <span><strong className={isDarkMode ? 'text-white' : 'text-[#0F172A]'}>Instant Cashout:</strong> Direct bank transfers whenever you request.</span>
              </li>
              <li className="flex items-start space-x-3">
                <i className="ri-check-line text-[#06C167] font-extrabold text-xl"></i>
                <span><strong className={isDarkMode ? 'text-white' : 'text-[#0F172A]'}>Flexible Hours:</strong> Turn trip requests on or off freely.</span>
              </li>
              <li className="flex items-start space-x-3">
                <i className="ri-check-line text-[#06C167] font-extrabold text-xl"></i>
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
          <span className="text-xs font-bold text-[#06C167] uppercase tracking-widest mb-2 block">Safety First Standard</span>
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
              <i className="ri-shield-check-fill text-[#06C167]"></i>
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
              <i className="ri-map-pin-user-fill text-[#06C167]"></i>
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
              <i className="ri-customer-service-2-fill text-[#06C167]"></i>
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

      {/* Footer */}
      <Footer />
    </div>
  );
};

export default Start;
