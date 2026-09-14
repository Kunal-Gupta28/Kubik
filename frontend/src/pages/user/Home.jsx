import { useState, useRef, useContext, useEffect, useLayoutEffect } from "react";
import { useNavigate } from "react-router-dom";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import "remixicon/fonts/remixicon.css";
import axios from "axios";

// Components
import LiveTracking from "../../components/LiveTracking";
import LocationSearchPanel from "../../components/LocationSearchPanel";
import Vehicle from "../../components/Vehicle";
import ConfirmRide from "../../components/ConfirmRide";
import LookingForDriver from "../../components/LookingForDriver";
import WaitingForDriver from "../../components/WaitingForDriver";
import SidebarHeader from "../../components/SidebarHeader";
import Loader from "../../components/Loader";

// Contexts
import { SocketContext } from "../../context/socketContext";
import { UserDataContext } from "../../context/UserContext";
import { useRideContext } from "../../context/RideContext";
import { useTheme } from "../../context/ThemeContext";

const Home = () => {
  const navigate = useNavigate();
  const { isDarkMode } = useTheme();
  
  // rideContext
  const { user } = useContext(UserDataContext);
  const { socket } = useContext(SocketContext);
  const { pickup, setPickup, destination, setDestination, setRide } = useRideContext();

  // useStates
  const [isMenuOpen] = useState(false);
  const [suggestion, setSuggestion] = useState("");
  const [isPickupSelected, setIsPickupSelected] = useState(false);
  const [panelOpen, setPanelOpen] = useState(false);
  const [vehiclePanelOpen, setVehiclePanelOpen] = useState(false);
  const [vehicleFound, setVehicleFound] = useState(false);
  const [confirmRidePanel, setConfirmRidePanel] = useState(false);
  const [waitingForDriver, setWaitingForDriver] = useState(false);
  const [isLocating, setIsLocating] = useState(false);
  
  // useRef
  const navbarRef = useRef(null);
  const menuRef = useRef(null);
  const pickupInputRef = useRef(null);
  const lineRef = useRef(null);
  const panelOpenRef = useRef(null);
  const panelCloseRef = useRef(null);
  const vehiclePanelOpenRef = useRef(null);
  const vehiclePanelCloseRef = useRef(null);
  const confirmRidePanelRef = useRef(null);
  const vehicleFoundRef = useRef(null);
  const waitingForDriverRef = useRef(null);
  
  // handle for use my location
  const handleUseMyLocation = async () => {
    return new Promise((resolve) => {
      if (navigator.geolocation) {
        navigator.geolocation.getCurrentPosition(
          async ({ coords }) => {
            const userCoordinates = `${coords.latitude}, ${coords.longitude}`;
            try {
              const response = await axios.get(
                `${import.meta.env.VITE_BASE_URL}/maps/getReverseGeocode`,
                {
                  params: { userCoordinates },
                  headers: {
                    Authorization: `Bearer ${localStorage.getItem("token")}`,
                  },
                }
              );
              if (response?.data?.address) {
                setPickup(response.data.address);
                resolve(response.data.address);
              } else {
                const fallbackAddress = `Current Location (${coords.latitude.toFixed(4)}, ${coords.longitude.toFixed(4)})`;
                setPickup(fallbackAddress);
                resolve(fallbackAddress);
              }
            } catch (error) {
              console.error("Error reverse geocoding:", error);
              const fallbackAddress = `Current Location (${coords.latitude.toFixed(4)}, ${coords.longitude.toFixed(4)})`;
              setPickup(fallbackAddress);
              resolve(fallbackAddress);
            }
          },
          (err) => {
            console.warn("Geolocation error/denied:", err.message);
            const defaultAddress = "Connaught Place, New Delhi";
            setPickup(defaultAddress);
            resolve(defaultAddress);
          },
          { enableHighAccuracy: true, timeout: 10000, maximumAge: 60000 }
        );
      } else {
        const defaultAddress = "Connaught Place, New Delhi";
        setPickup(defaultAddress);
        resolve(defaultAddress);
      }
    });
  };

  // loader
  {isLocating && (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-white/60">
      <Loader message="Getting your location, please wait..." />
    </div>
  )}
  
// sockets functions
  useEffect(() => {
    // Reset any stale state when component mounts
    setPickup('');
    setDestination('');
    setRide(null);
    setVehiclePanelOpen(false);
    setConfirmRidePanel(false);
    setVehicleFound(false);
    setWaitingForDriver(false);
    
    // Hide all panels initially using GSAP
    if (vehiclePanelOpenRef.current) {
      gsap.set(vehiclePanelOpenRef.current, { 
        display: 'none',
        y: '100%',
        opacity: 0 
      });
    }
    if (confirmRidePanelRef.current) {
      gsap.set(confirmRidePanelRef.current, { 
        display: 'none',
        y: '100%',
        opacity: 0 
      });
    }
    if (vehicleFoundRef.current) {
      gsap.set(vehicleFoundRef.current, { 
        display: 'none',
        y: '100%',
        opacity: 0 
      });
    }
    if (waitingForDriverRef.current) {
      gsap.set(waitingForDriverRef.current, { 
        display: 'none',
        y: '100%',
        opacity: 0 
      });
    }
    
    return () => {
      // Clean up when component unmounts
      setPickup('');
      setDestination('');
      setRide(null);
      setVehiclePanelOpen(false);
      setConfirmRidePanel(false);
      setVehicleFound(false);
      setWaitingForDriver(false);
    };
  }, []);

  useEffect(() => {
    if (!user?._id) return;

    socket.emit("join", { userType: "user", userId: user._id });

    socket.on("ride-confirmed", (ride) => {
      setVehicleFound(false);
      setWaitingForDriver(true);
      setRide(ride);
    });

    socket.on("ride-start", (ride) => {
      setWaitingForDriver(false);
      navigate("/users/riding", {
        state: { ride }
      });
    });

    return () => {
      socket.off("ride-confirmed");
      socket.off("ride-start");
      // Clean up any remaining state
      setVehicleFound(false);
      setWaitingForDriver(false);
      setRide(null);
    };
  }, [user]);

  // fetching cordinaties
  const submitHandler = async (e) => {
    e.preventDefault();
    try {
      const response = await axios.get(
        `${import.meta.env.VITE_BASE_URL}/maps/getAddressCoordinates`,
        {
          params: { pickup, destination },
          headers: {
            Authorization: `Bearer ${localStorage.getItem("token")}`,
          },
        }
      );

      localStorage.setItem("coordinates", JSON.stringify(response.data));
    } catch (error) {
      console.error(
        "Error fetching coordinates:",
        error.response?.data || error.message
      );
    }
  };

  // navbar animation
  useGSAP(() => {
    if (navbarRef.current) {
      gsap.to(navbarRef.current, {
        y: panelOpen || confirmRidePanel ? -100 : 0,
        opacity: panelOpen || confirmRidePanel ? 0 : 1,
        duration: 0.5,
        ease: "power2.inOut",
        force3D: true,
      });
    }
  }, [panelOpen, confirmRidePanel]);

  // menu animation
  useGSAP(() => {
    if (menuRef.current) {
      gsap.to(menuRef.current, {
        opacity: isMenuOpen ? 1 : 0,
        y: isMenuOpen ? 0 : -100,
        duration: 0.3,
        ease: "power2.out",
      });
    }
  }, [isMenuOpen]);

  // Position line relative to pickup input
  useLayoutEffect(() => {
    if (pickupInputRef.current && lineRef.current) {
      const rect = pickupInputRef.current.getBoundingClientRect();
      const parentRect = pickupInputRef.current.offsetParent.getBoundingClientRect();

      gsap.set(lineRef.current, {
        top: rect.top - parentRect.top + rect.height / 2.1,
        left: rect.left - parentRect.left + 45,
        transform: "translateY(10%)",
      });
    }
  }, [panelOpen]);

  // location search panel animation
  useGSAP(() => {
    if (panelOpenRef.current && panelCloseRef.current) {
      const screenWidth = window.innerWidth;
  
      let targetHeight = "60dvh"; 
      if (screenWidth >= 2560) {
        targetHeight = "28dvh"; 
      } else if (screenWidth >= 1280) {
        targetHeight = "59dvh";
      }
  
      gsap.to(panelOpenRef.current, {
        height: panelOpen ? targetHeight : "0dvh",
        display: panelOpen ? "block" : "none",
        duration: 0.5,
        ease: "power2.inOut",
        force3D: true,
        willChange: "height"
      });
  
      gsap.to(panelCloseRef.current, {
        opacity: panelOpen ? 1 : 0,
        duration: 0.2,
        ease: "none",
        delay: panelOpen ? 0.1 : 0,
        force3D: true,
        overwrite: "auto"
      });
    }
  }, [panelOpen]);
  
  // vehicle panel animation
  useGSAP(() => {
    if (vehiclePanelOpenRef.current) {
      if (vehiclePanelOpen) {
        gsap.set(vehiclePanelOpenRef.current, { display: 'flex' });
        gsap.fromTo(
          vehiclePanelOpenRef.current,
          { y: 70, opacity: 0, scale: 0.95 },
          {
            y: 0,
            opacity: 1,
            scale: 1,
            duration: 0.5,
            ease: "back.out(1.2)",
            force3D: true,
          }
        );
      } else {
        gsap.to(vehiclePanelOpenRef.current, {
          y: 50,
          opacity: 0,
          scale: 0.95,
          duration: 0.3,
          ease: "power2.in",
          onComplete: () => {
            gsap.set(vehiclePanelOpenRef.current, { display: 'none' });
          }
        });
      }
    }
  }, [vehiclePanelOpen]);

  // confirm your ride panel animation
  useGSAP(() => {
    if (confirmRidePanelRef.current) {
      if (confirmRidePanel) {
        gsap.set(confirmRidePanelRef.current, { display: 'flex' });
        gsap.fromTo(
          confirmRidePanelRef.current,
          { y: 70, opacity: 0, scale: 0.95 },
          {
            y: 0,
            opacity: 1,
            scale: 1,
            duration: 0.5,
            ease: "back.out(1.2)",
            force3D: true,
          }
        );
      } else {
        gsap.to(confirmRidePanelRef.current, {
          y: 50,
          opacity: 0,
          scale: 0.95,
          duration: 0.3,
          ease: "power2.in",
          onComplete: () => {
            gsap.set(confirmRidePanelRef.current, { display: 'none' });
          }
        });
      }
    }
  }, [confirmRidePanel]);

  // looking for driver panel animation
  useGSAP(() => {
    if (vehicleFoundRef.current) {
      if (vehicleFound) {
        gsap.set(vehicleFoundRef.current, { display: 'flex' });
        gsap.fromTo(
          vehicleFoundRef.current,
          { y: 70, opacity: 0, scale: 0.95 },
          {
            y: 0,
            opacity: 1,
            scale: 1,
            duration: 0.5,
            ease: "back.out(1.2)",
            force3D: true,
          }
        );
      } else {
        gsap.to(vehicleFoundRef.current, {
          y: 50,
          opacity: 0,
          scale: 0.95,
          duration: 0.3,
          ease: "power2.in",
          onComplete: () => {
            gsap.set(vehicleFoundRef.current, { display: 'none' });
          }
        });
      }
    }
  }, [vehicleFound]);

  // waiting for driver panel animation
  useGSAP(() => {
    if (waitingForDriverRef.current) {
      if (waitingForDriver) {
        gsap.set(waitingForDriverRef.current, { display: 'flex' });
        gsap.fromTo(
          waitingForDriverRef.current,
          { y: 70, opacity: 0, scale: 0.95 },
          {
            y: 0,
            opacity: 1,
            scale: 1,
            duration: 0.5,
            ease: "back.out(1.2)",
            force3D: true,
          }
        );
      } else {
        gsap.to(waitingForDriverRef.current, {
          y: 50,
          opacity: 0,
          scale: 0.95,
          duration: 0.3,
          ease: "power2.in",
          onComplete: () => {
            gsap.set(waitingForDriverRef.current, { display: 'none' });
          }
        });
      }
    }
  }, [waitingForDriver]);

 

  return (
    <div className={`h-[100dvh] w-full max-w-full overflow-hidden flex flex-col lg:flex-row relative font-sans transition-colors duration-300 ${
      isDarkMode ? "bg-[#050505] text-white" : "bg-[#F8FAFC] text-[#0F172A]"
    }`}>
      
      {/* Desktop Left Form Sidebar / Mobile Bottom Panels Container */}
      <div className="order-2 lg:order-1 w-full lg:w-[440px] xl:w-[480px] h-[45dvh] lg:h-full flex flex-col justify-end lg:justify-start relative z-30 flex-shrink-0 lg:border-r lg:border-slate-200/80 dark:border-zinc-800/60 shadow-2xl overflow-hidden">

        {/* Sidebar Top Header (Brand logo, Theme Switcher & Profile Dropdown) */}
        <SidebarHeader userType="user" />

        {/* find a trip panel and suggests */}
        <div className={`w-full pt-3 pb-6 rounded-t-[2.5rem] lg:rounded-none shadow-2xl lg:shadow-none relative lg:h-full lg:overflow-y-auto no-scrollbar backdrop-blur-2xl border-t lg:border-t-0 transition-all duration-500 flex-1 ${
          isDarkMode 
            ? "bg-[#090A0C]/95 border-amber-500/20 text-white" 
            : "bg-white/95 border-slate-200 text-slate-900"
        }`}>
          
          {/* Top Drag Indicator Pill (Mobile only) */}
          <div className="w-12 h-1.5 rounded-full bg-zinc-400/40 dark:bg-zinc-600/50 mx-auto mb-3 pointer-events-none lg:hidden" />
        
          <div className="px-6 sm:px-8 flex justify-between items-center mb-1">
            <div className="flex items-center space-x-2.5">
              <span className="w-2.5 h-2.5 rounded-full bg-amber-500 animate-pulse" />
              <h4 className="text-xl sm:text-2xl font-black tracking-tight">Find a trip</h4>
            </div>
            <i
              onClick={() => {
                setPanelOpen(false);
                setPickup("");
                setDestination("");
              }}
              ref={panelCloseRef}
              className="ri-arrow-down-wide-fill text-2xl text-zinc-400 hover:text-amber-500 cursor-pointer opacity-0 transition-all duration-300 p-1"
            ></i>
          </div>

          <form onSubmit={submitHandler} className="mt-2 space-y-3">
            {/* pickup input field */}
            <div ref={pickupInputRef} className="px-6 sm:px-8 relative">
              <div className="relative flex items-center">
                <div className="absolute left-4 z-10 w-8 h-8 rounded-xl bg-amber-500/15 border border-amber-500/30 flex items-center justify-center text-amber-500">
                  <i className="ri-map-pin-user-fill text-base"></i>
                </div>
                <input
                  className={`w-full pl-14 pr-10 py-3.5 text-sm sm:text-base font-medium rounded-2xl border transition-all duration-300 outline-none ${
                    isDarkMode
                      ? "bg-[#14141b] border-zinc-800 text-white placeholder-zinc-500 focus:border-amber-400 focus:ring-2 focus:ring-amber-500/20 shadow-inner"
                      : "bg-slate-50 border-slate-200 text-slate-900 placeholder-slate-400 focus:border-amber-400 focus:ring-2 focus:ring-amber-500/20 shadow-sm"
                  }`}
                  type="text"
                  onClick={() => {
                    setPanelOpen(true);
                    setIsPickupSelected(true);
                  }}
                  onChange={async (e) => {
                    setPickup(e.target.value);
                    if (e.target.value.length > 2) {
                      try {
                        const response = await axios.get(
                          `${import.meta.env.VITE_BASE_URL}/maps/get-suggestion`,
                          {
                            params: { input: e.target.value },
                            headers: {
                              Authorization: `Bearer ${localStorage.getItem("token")}`,
                            },
                          }
                        );
                        setSuggestion(response.data);
                      } catch (error) {
                        console.error("Error fetching suggestions:", error);
                      }
                    }
                  }}
                  value={pickup}
                  placeholder="Add a pick-up location"
                />
                {pickup ? (
                  <button
                    type="button"
                    onClick={() => setPickup("")}
                    className="absolute right-4 text-zinc-400 hover:text-white text-lg"
                  >
                    <i className="ri-close-circle-fill"></i>
                  </button>
                ) : (
                  <button
                    type="button"
                    onClick={() => handleUseMyLocation()}
                    title="Use Current Location"
                    className="absolute right-3.5 p-1 rounded-lg bg-amber-500/15 text-amber-500 hover:bg-amber-500 hover:text-black transition-all text-xs font-bold flex items-center space-x-1 btn-interactive"
                  >
                    <i className="ri-gps-line text-sm"></i>
                  </button>
                )}
              </div>
            </div>

            {/* destination input field */}
            <div className="px-6 sm:px-8 relative">
              <div className="relative flex items-center">
                <div className="absolute left-4 z-10 w-8 h-8 rounded-xl bg-amber-500/15 border border-amber-500/30 flex items-center justify-center text-amber-500">
                  <i className="ri-navigation-fill text-base"></i>
                </div>
                <input
                  className={`w-full pl-14 pr-10 py-3.5 text-sm sm:text-base font-medium rounded-2xl border transition-all duration-300 outline-none ${
                    isDarkMode
                      ? "bg-[#14141b] border-zinc-800 text-white placeholder-zinc-500 focus:border-amber-400 focus:ring-2 focus:ring-amber-500/20 shadow-inner"
                      : "bg-slate-50 border-slate-200 text-slate-900 placeholder-slate-400 focus:border-amber-400 focus:ring-2 focus:ring-amber-500/20 shadow-sm"
                  }`}
                  type="text"
                  onClick={() => {
                    setPanelOpen(true);
                    setIsPickupSelected(false);
                  }}
                  onChange={async (e) => {
                    setDestination(e.target.value);
                    if (e.target.value.length > 2) {
                      try {
                        const response = await axios.get(
                          `${import.meta.env.VITE_BASE_URL}/maps/get-suggestion`,
                          {
                            params: { input: e.target.value },
                            headers: {
                              Authorization: `Bearer ${localStorage.getItem("token")}`,
                            },
                          }
                        );
                        setSuggestion(response.data);
                      } catch (error) {
                        console.error("Error fetching suggestions:", error);
                      }
                    }
                  }}
                  value={destination}
                  placeholder="Enter destination"
                />
                {destination && (
                  <button
                    type="button"
                    onClick={() => setDestination("")}
                    className="absolute right-4 text-zinc-400 hover:text-white text-lg"
                  >
                    <i className="ri-close-circle-fill"></i>
                  </button>
                )}
              </div>
            </div>

            {/* Action Buttons Bar */}
            <div className="flex items-center justify-between gap-4 px-6 sm:px-8 pt-2">
              <button
                type="button"
                className={`flex-1 py-3.5 px-4 rounded-2xl font-extrabold text-xs sm:text-sm text-black transition-all flex items-center justify-center space-x-2 shadow-lg active:scale-95 cursor-pointer btn-shimmer btn-interactive btn-icon-slide ${
                  pickup && destination
                    ? "bg-amber-500 hover:bg-amber-400 shadow-amber-500/25"
                    : "bg-zinc-800 text-zinc-500 border border-zinc-700/50 cursor-not-allowed opacity-80"
                }`}
                onClick={() => {
                  if (pickup && destination) {
                    setPanelOpen(false);
                    setVehiclePanelOpen(true);
                  }
                }}
              >
                <span>Find Trip</span>
                <i className="ri-arrow-right-line text-base btn-icon-target"></i>
              </button>

              <button 
                type="button"
                className={`flex-1 py-3.5 px-4 rounded-2xl font-extrabold text-xs sm:text-sm transition-all flex items-center justify-center space-x-2 border shadow-md active:scale-95 cursor-pointer btn-interactive ${
                  isDarkMode
                    ? "bg-[#14141b] border-amber-500/30 text-amber-400 hover:bg-amber-500/20 hover:border-amber-400"
                    : "bg-amber-50 border-amber-300 text-amber-700 hover:bg-amber-100 hover:text-amber-900"
                }`}
                onClick={() => handleUseMyLocation()}
              >
                <i className="ri-gps-fill text-base text-amber-500 animate-pulse"></i>
                <span>Use My Location</span>
              </button>
            </div>
          </form>

          {/* Location search panel*/}
          <div
            ref={panelOpenRef}
            className="overflow-hidden transition-all duration-500 ease-in-out hidden w-full mt-3 border-t border-white/5"
          >
            <LocationSearchPanel
              suggestion={suggestion}
              isPickupSelected={isPickupSelected}
              handleUseMyLocation={handleUseMyLocation}
              setPanelOpen={setPanelOpen}
              setSuggestion={setSuggestion}
            />
          </div>
        
        </div>

        {/* vehicle panel */}
        <div
          ref={vehiclePanelOpenRef}
          className="hidden fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/60 dark:bg-black/75 backdrop-blur-md"
        >
          <div className="w-full max-w-md sm:max-w-lg max-h-[85dvh] overflow-y-auto no-scrollbar rounded-3xl bg-white dark:bg-[#0E131F] border border-slate-200 dark:border-white/10 shadow-[0_25px_60px_rgba(0,0,0,0.7)] p-4 sm:p-5 relative">
            <div className="flex justify-between items-center px-1 mb-2 pb-2 border-b border-slate-100 dark:border-white/5">
              <div className="flex items-center space-x-2">
                <span className="w-2.5 h-2.5 rounded-full bg-[#06C167] animate-pulse"></span>
                <h3 className="text-lg font-extrabold text-slate-900 dark:text-white">Choose a Vehicle</h3>
              </div>
              <button
                onClick={() => {
                  setPanelOpen(true);
                  setVehiclePanelOpen(false);
                }}
                className="w-8 h-8 rounded-xl bg-slate-100 dark:bg-zinc-800 text-slate-500 dark:text-zinc-400 hover:text-emerald-500 flex items-center justify-center transition-colors"
              >
                <i className="ri-close-line text-xl"></i>
              </button>
            </div>

            <Vehicle
              vehiclePanelOpen={vehiclePanelOpen}
              setConfirmRidePanel={setConfirmRidePanel}
              setVehiclePanelOpen={setVehiclePanelOpen}
            />
          </div>
        </div>

        {/* confirm your ride panel */}
        <div
          ref={confirmRidePanelRef}
          className="hidden fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/60 dark:bg-black/75 backdrop-blur-md"
        >
          <div className="w-full max-w-md sm:max-w-lg max-h-[85dvh] overflow-y-auto no-scrollbar rounded-3xl bg-white dark:bg-[#0E131F] border border-slate-200 dark:border-white/10 shadow-[0_25px_60px_rgba(0,0,0,0.7)] relative">
            <ConfirmRide
              setConfirmRidePanel={setConfirmRidePanel}
              setVehicleFound={setVehicleFound}
              setPanelOpen={setPanelOpen}
            />
          </div>
        </div>

        {/* looking for driver */}
        <div
          ref={vehicleFoundRef}
          className="hidden fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/60 dark:bg-black/75 backdrop-blur-md"
        >
          <div className="w-full max-w-md sm:max-w-lg max-h-[85dvh] overflow-y-auto no-scrollbar rounded-3xl bg-white dark:bg-[#0E131F] border border-slate-200 dark:border-white/10 shadow-[0_25px_60px_rgba(0,0,0,0.7)] relative">
            <LookingForDriver
              setVehicleFound={setVehicleFound}
              setConfirmRidePanel={setConfirmRidePanel}
            />
          </div>
        </div>

        {/* waiting for driver */}
        <div
          ref={waitingForDriverRef}
          className="hidden fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/60 dark:bg-black/75 backdrop-blur-md"
        >
          <div className="w-full max-w-md sm:max-w-lg max-h-[85dvh] overflow-y-auto no-scrollbar rounded-3xl bg-white dark:bg-[#0E131F] border border-slate-200 dark:border-white/10 shadow-[0_25px_60px_rgba(0,0,0,0.7)] relative">
            <WaitingForDriver />
          </div>
        </div>

      </div>

      {/* Desktop Right Side Live Map Container */}
      <div className="order-1 lg:order-2 h-[65%] lg:h-full flex-1 w-full bg-gray-100 dark:bg-gray-800 relative z-10 pt-16 lg:pt-0">
        <LiveTracking
          pickup={pickup}
          destination={destination}
          userType="user"
        />
      </div>

    </div>
  );
};

export default Home;
