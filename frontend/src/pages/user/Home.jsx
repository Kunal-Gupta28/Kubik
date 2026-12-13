import { useState, useRef, useContext, useEffect, useLayoutEffect } from "react";
import { useNavigate } from "react-router-dom";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import "remixicon/fonts/remixicon.css";
import axios from "axios";

// Components
import LiveTracking from "../../components/ride/LiveTracking";
import LocationSearchPanel from "../../components/user/LocationSearchPanel";
import Vehicle from "../../components/user/Vehicle";
import ConfirmRide from "../../components/user/ConfirmRide";
import LookingForDriver from "../../components/user/LookingForDriver";
import WaitingForDriver from "../../components/user/WaitingForDriver";
import SidebarHeader from "../../components/layout/SidebarHeader";
import Loader from "../../components/common/Loader";
import BottomSheet from "../../components/user/BottomSheet";
import LocationInput from "../../components/user/LocationInput";
import SavedPlaces from "../../components/user/SavedPlaces";
import { usePanelSlide } from "../../hooks/usePanelSlide";
import { useMenuAnimation } from "../../hooks/useMenuAnimation";

// Contexts
import { SocketContext } from "../../context/socketContext";
import { UserDataContext } from "../../context/UserContext";
import { useRideContext } from "../../context/RideContext";
import { useTheme } from "../../context/ThemeContext";
import { apiUrl, authHeader } from "../../lib/api";
import DragHandle from "../../components/common/DragHandle";

const DEFAULT_LOCATION = "Current Location (28.6139, 77.2090)";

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
      const applyPickup = (address) => {
        setPickup(address);
        resolve(address);
      };

      if (!navigator.geolocation) {
        applyPickup(DEFAULT_LOCATION);
        return;
      }

      navigator.geolocation.getCurrentPosition(
        async ({ coords }) => {
          const userCoordinates = `${coords.latitude}, ${coords.longitude}`;
          const fallbackAddress = `Current Location (${coords.latitude.toFixed(4)}, ${coords.longitude.toFixed(4)})`;
          try {
            const response = await axios.get(
              apiUrl("/maps/getReverseGeocode"),
              {
                params: { userCoordinates },
                headers: authHeader(),
              }
            );
            applyPickup(response?.data?.address || fallbackAddress);
          } catch (error) {
            console.error("Error reverse geocoding:", error);
            applyPickup(fallbackAddress);
          }
        },
        (err) => {
          console.warn("Geolocation error/denied:", err.message);
          // Fallback location if user denied permission or request timed out
          applyPickup(DEFAULT_LOCATION);
        },
        { enableHighAccuracy: true, timeout: 10000, maximumAge: 60000 }
      );
    });
  };

  const fetchSuggestions = async (input) => {
    if (input.length <= 2) return;
    try {
      const response = await axios.get(
        apiUrl("/maps/get-suggestion"),
        {
          params: { input },
          headers: authHeader(),
        }
      );
      setSuggestion(response.data);
    } catch (error) {
      console.error("Error fetching suggestions:", error);
    }
  };

  // loader
  {isLocating && (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-white/60">
      <Loader message="Getting your location, please wait..." />
    </div>
  )}
  
  const resetRideState = () => {
    setPickup('');
    setDestination('');
    setRide(null);
    setVehiclePanelOpen(false);
    setConfirmRidePanel(false);
    setVehicleFound(false);
    setWaitingForDriver(false);
  };

// sockets functions
  useEffect(() => {
    // Reset any stale state when component mounts
    resetRideState();
    
    // Hide all panels initially using GSAP
    [vehiclePanelOpenRef, confirmRidePanelRef, vehicleFoundRef, waitingForDriverRef].forEach((ref) => {
      if (ref.current) {
        gsap.set(ref.current, { display: 'none', y: '100%', opacity: 0 });
      }
    });
    
    // Clean up when component unmounts
    return resetRideState;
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
        apiUrl("/maps/getAddressCoordinates"),
        {
          params: { pickup, destination },
          headers: authHeader(),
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
  useMenuAnimation(menuRef, isMenuOpen);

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
  
  // bottom sheet animations
  const sheetSlide = { duration: 0.5, exitDuration: 0.4, fromBottom: true };
  usePanelSlide(vehiclePanelOpenRef, vehiclePanelOpen, sheetSlide);
  usePanelSlide(confirmRidePanelRef, confirmRidePanel, sheetSlide);
  usePanelSlide(vehicleFoundRef, vehicleFound, sheetSlide);
  usePanelSlide(waitingForDriverRef, waitingForDriver, sheetSlide);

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
          <DragHandle className="w-12 h-1.5 bg-zinc-400/40 dark:bg-zinc-600/50 mb-3 lg:hidden" />
        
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
              <LocationInput
                icon="ri-map-pin-user-fill"
                iconClassName="bg-amber-500/15 border-amber-500/30 text-amber-500"
                className="pr-24"
                onClick={() => {
                  setPanelOpen(true);
                  setIsPickupSelected(true);
                }}
                onChange={(e) => {
                  setPickup(e.target.value);
                  fetchSuggestions(e.target.value);
                }}
                value={pickup}
                placeholder="Add a pick-up location"
              >
                {pickup ? (
                  <button
                    type="button"
                    onClick={() => setPickup("")}
                    className="absolute right-4 text-zinc-400 hover:text-white text-lg cursor-pointer"
                  >
                    <i className="ri-close-circle-fill"></i>
                  </button>
                ) : (
                  <button
                    type="button"
                    onClick={() => handleUseMyLocation()}
                    title="Use Current Location"
                    className="absolute right-3.5 px-2.5 py-1 rounded-xl bg-amber-400/15 hover:bg-amber-400 hover:text-black text-amber-400 border border-amber-400/30 transition-all text-xs font-bold flex items-center space-x-1 cursor-pointer"
                  >
                    <i className="ri-[#090a0c] ri-crosshair-2-fill text-sm text-amber-400 animate-pulse"></i>
                    <span>Current Location</span>
                  </button>
                )}
              </LocationInput>
            </div>

            {/* destination input field */}
            <div className="px-6 sm:px-8 relative">
              <LocationInput
                icon="ri-navigation-fill"
                iconClassName="bg-red-500/15 border-red-500/30 text-red-400"
                className="pr-10"
                onClick={() => {
                  setPanelOpen(true);
                  setIsPickupSelected(false);
                }}
                onChange={(e) => {
                  setDestination(e.target.value);
                  fetchSuggestions(e.target.value);
                }}
                value={destination}
                placeholder="Where to? (Enter destination)"
              >
                {destination && (
                  <button
                    type="button"
                    onClick={() => setDestination("")}
                    className="absolute right-4 text-zinc-400 hover:text-white text-lg cursor-pointer"
                  >
                    <i className="ri-close-circle-fill"></i>
                  </button>
                )}
              </LocationInput>
            </div>

            {/* Single Full-Width Action Button */}
            <div className="px-6 sm:px-8 pt-1">
              <button
                type="button"
                className={`w-full py-3.5 px-4 rounded-2xl font-extrabold text-sm transition-all flex items-center justify-center space-x-2 shadow-lg active:scale-95 cursor-pointer ${
                  pickup || destination
                    ? "bg-amber-400 hover:bg-amber-300 text-black shadow-amber-400/20"
                    : "bg-amber-400/20 text-amber-400 border border-amber-400/30 hover:bg-amber-400 hover:text-black"
                }`}
                onClick={async () => {
                  let currentPickup = pickup;
                  if (!currentPickup) {
                    currentPickup = await handleUseMyLocation();
                  }
                  if (currentPickup && destination) {
                    setPanelOpen(false);
                    setVehiclePanelOpen(true);
                  } else {
                    setPanelOpen(true);
                    setIsPickupSelected(false);
                  }
                }}
              >
                <span>Find Trip</span>
                <i className="ri-arrow-right-line text-base font-bold"></i>
              </button>
            </div>
          </form>

          {/* Quick Saved Places Shortcuts (1-Click Destination) */}
          <div className="px-6 sm:px-8 mt-5 space-y-3">
            <div className="flex items-center justify-between text-xs">
              <span className="font-extrabold uppercase tracking-wider text-amber-400 flex items-center gap-1.5">
                <i className="ri-bookmark-3-fill"></i> Saved Favorites
              </span>
              <span className="text-[10px] text-zinc-400 font-semibold">Quick Destination</span>
            </div>

            <SavedPlaces onSelect={setDestination} />
          </div>

          {/* Kubik Cash Wallet & Active Promo Coupon Widget */}
          <div className="px-6 sm:px-8 mt-4 space-y-2">
            <div className={`p-3.5 rounded-2xl border flex items-center justify-between transition-all ${
              isDarkMode ? "bg-[#14141b] border-zinc-800/90" : "bg-slate-50 border-slate-200"
            }`}>
              <div className="flex items-center space-x-3">
                <div className="w-9 h-9 rounded-xl bg-amber-400/15 border border-amber-400/30 text-amber-400 flex items-center justify-center">
                  <i className="ri-wallet-3-line text-lg font-bold"></i>
                </div>
                <div>
                  <span className="text-[10px] text-zinc-400 uppercase font-bold tracking-wider block">Kubik Wallet</span>
                  <span className={`text-sm font-extrabold font-mono ${isDarkMode ? "text-white" : "text-slate-900"}`}>₹450.00</span>
                </div>
              </div>
              <span className="px-2.5 py-1 rounded-xl bg-amber-400/15 text-amber-400 border border-amber-400/30 text-[10px] font-extrabold">
                Auto Pay Active
              </span>
            </div>

            <div className="p-3 rounded-xl bg-gradient-to-r from-amber-500/15 to-yellow-500/10 border border-amber-500/30 text-amber-400 text-xs flex items-center justify-between">
              <div className="flex items-center space-x-2">
                <i className="ri-coupon-3-fill text-sm"></i>
                <span className="font-bold">50% OFF Applied</span>
              </div>
              <span className="font-mono font-extrabold px-2 py-0.5 rounded bg-amber-400 text-black text-[10px]">
                KUBIK50
              </span>
            </div>
          </div>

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
        <BottomSheet ref={vehiclePanelOpenRef} className="p-5">
          {/* Top Drag Indicator Pill */}
          <DragHandle className="w-12 h-1 bg-zinc-300 dark:bg-zinc-700 mb-3" />

          <div className="flex justify-between items-center px-1 mb-3 pb-3 border-b border-slate-100 dark:border-white/10">
            <div className="flex items-center space-x-2.5">
              <span className="w-2.5 h-2.5 rounded-full bg-amber-400 animate-ping"></span>
              <h3 className="text-lg sm:text-xl font-black text-slate-900 dark:text-white tracking-tight">Choose a Vehicle</h3>
            </div>
            <button
              onClick={() => {
                setPanelOpen(true);
                setVehiclePanelOpen(false);
              }}
              className="p-1.5 rounded-xl bg-slate-100 dark:bg-zinc-800 text-slate-500 dark:text-zinc-400 hover:text-amber-400 hover:bg-zinc-700 flex items-center justify-center transition-all cursor-pointer"
            >
              <i className="ri-close-line text-xl font-bold"></i>
            </button>
          </div>

          <Vehicle
            vehiclePanelOpen={vehiclePanelOpen}
            setConfirmRidePanel={setConfirmRidePanel}
            setVehiclePanelOpen={setVehiclePanelOpen}
          />
        </BottomSheet>

        {/* confirm your ride panel */}
        <BottomSheet ref={confirmRidePanelRef}>
          <ConfirmRide
            setConfirmRidePanel={setConfirmRidePanel}
            setVehicleFound={setVehicleFound}
            setPanelOpen={setPanelOpen}
          />
        </BottomSheet>

        {/* looking for driver */}
        <BottomSheet ref={vehicleFoundRef}>
          <LookingForDriver
            setVehicleFound={setVehicleFound}
            setConfirmRidePanel={setConfirmRidePanel}
          />
        </BottomSheet>

        {/* waiting for driver */}
        <BottomSheet ref={waitingForDriverRef}>
          <WaitingForDriver />
        </BottomSheet>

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
