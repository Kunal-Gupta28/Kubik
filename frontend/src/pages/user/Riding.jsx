import { useLocation, useNavigate } from "react-router-dom";
import { useContext, useEffect, useRef, useState } from "react";
import { SocketContext } from "../../context/socketContext";
import { useRideContext } from "../../context/RideContext";
import LiveTracking from "../../components/ride/LiveTracking";
import RideDetails from "../../components/ride/RideDetails";
import Payment from "../../components/user/Payment";
import gsap from "gsap";
import DragHandle from "../../components/common/DragHandle";

const Riding = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const { socket } = useContext(SocketContext);
  const { setPickup, setDestination, setRide, ride, distance } = useRideContext();

  const [showHomeButton, setShowHomeButton] = useState(false);
  const rideDetailsRef = useRef(null);

  const state = location.state || {};
  const rideData = state.ride || null;
  const coordinates = state.coordinates || JSON.parse(localStorage.getItem("coordinates"));

  // Set ride data on mount
  useEffect(() => {
    if (rideData) {
      setRide(rideData);
      setPickup(rideData.pickup);
      setDestination(rideData.destination);
    }
  }, [rideData, setRide, setPickup, setDestination]);

  // Listen for ride end event
  useEffect(() => {
    const handleRideEnded = () => {
      resetRideState();
      navigate("/home");
    };

    socket?.on("ride-ended", handleRideEnded);

    return () => {
      socket?.off("ride-ended", handleRideEnded);
    };
  }, [socket, navigate]);

  // Reset ride state on unmount or end
  const resetRideState = () => {
    setDestination("");
    setPickup("");
    setRide(null);
  };

  const handleHomeClick = () => {
    resetRideState();
    navigate("/home");
  };

  const showRideDetails = () => {
    gsap.to(rideDetailsRef.current, {
      y: 0,
      duration: 0.5,
      ease: "power3.out",
    });
  };

  const hideRideDetails = () => {
    gsap.to(rideDetailsRef.current, {
      y: "100%",
      duration: 0.5,
      ease: "power3.in",
    });
  };

  return (
    <main className="h-[100dvh] w-full flex flex-col overflow-hidden bg-slate-50 dark:bg-[#07090E] text-slate-900 dark:text-white relative font-sans">
      {/* Top Floating Glass Header */}
      <div className="fixed top-4 left-4 sm:left-6 z-50 flex items-center space-x-3">
        <div className="px-4 py-2 rounded-2xl bg-amber-400 text-black font-black text-lg shadow-lg shadow-amber-400/20 flex items-center space-x-2">
          <span className="w-2.5 h-2.5 rounded-full bg-black animate-pulse" />
          <span>Kubik</span>
        </div>
        <div className="px-3.5 py-1.5 rounded-2xl bg-white/90 dark:bg-[#0E131F]/90 backdrop-blur-xl border border-slate-200 dark:border-zinc-800 text-slate-800 dark:text-zinc-200 text-xs font-bold shadow-md">
          Live Trip in Progress
        </div>
      </div>

      {/* Map Section */}
      <section className="w-full h-full relative">
        <LiveTracking 
          coordinates={coordinates}
          pickup={ride?.pickup || ride?.pickupPoint}
          destination={ride?.destination}
        />
      </section>

      {/* Floating Control Panel Bar */}
      <div className="day-panel fixed bottom-6 left-1/2 -translate-x-1/2 w-[92%] max-w-lg lg:max-w-xl z-40 p-4 sm:p-5 bg-white/95 dark:bg-[#0E131F]/95 backdrop-blur-2xl rounded-3xl border border-slate-200 dark:border-amber-400/20 shadow-[0_20px_60px_-15px_rgba(0,0,0,0.7)] flex items-center justify-between gap-4">
        <div className="flex items-center space-x-3">
          <div className="w-10 h-10 rounded-2xl bg-[#06C167]/15 border border-[#06C167]/30 text-[#06C167] flex items-center justify-center text-lg">
            <i className="ri-[#06C167] ri-navigation-fill animate-pulse"></i>
          </div>
          <div>
            <span className="text-[10px] font-extrabold uppercase tracking-wider text-slate-400 dark:text-zinc-400 block">Distance to Destination</span>
            <span className="text-sm font-extrabold text-slate-900 dark:text-white">
              {ride?.distance || distance ? `~${ride?.distance || distance}` : "4.2 Km"} Remaining
            </span>
          </div>
        </div>

        <div className="flex items-center gap-2">
          {showHomeButton ? (
            <button
              onClick={handleHomeClick}
              className="py-3 px-5 bg-[#06C167] hover:bg-[#05a85a] rounded-2xl text-black font-extrabold text-xs sm:text-sm shadow-md transition-all active:scale-95 cursor-pointer"
            >
              Finish & Return Home
            </button>
          ) : (
            <button
              onClick={showRideDetails}
              className="py-3 px-5 bg-amber-400 hover:bg-amber-300 rounded-2xl text-black font-black text-xs sm:text-sm shadow-lg shadow-amber-400/25 transition-all btn-shimmer btn-interactive active:scale-95 cursor-pointer flex items-center space-x-1.5"
            >
              <i className="ri-bank-card-fill text-sm"></i>
              <span>Make Payment</span>
            </button>
          )}
        </div>
      </div>

      {/* Ride Details & Payment Drawer Overlay */}
      <div
        ref={rideDetailsRef}
        className="fixed inset-0 z-50 flex items-end lg:items-center justify-center p-0 lg:p-6 bg-black/60 dark:bg-black/80 backdrop-blur-md translate-y-full transition-transform duration-500"
        style={{ transform: "translateY(100%)" }}
      >
        <div className="w-full max-w-lg bg-white dark:bg-[#0E131F] border-t lg:border border-slate-200 dark:border-amber-400/20 shadow-2xl rounded-t-[2.5rem] lg:rounded-3xl p-6 sm:p-8 max-h-[90dvh] overflow-y-auto no-scrollbar relative space-y-4">
          <DragHandle className="w-12 h-1 bg-slate-300 dark:bg-zinc-700 -mt-2 mb-1 lg:hidden" />

          {/* Minimal Header */}
          <div className="flex justify-between items-center pb-2 border-b border-slate-100 dark:border-white/10">
            <div className="flex items-center space-x-2">
              <span className="w-2 h-2 rounded-full bg-amber-400 animate-pulse" />
              <h2 className="text-base font-bold text-slate-900 dark:text-white">
                Trip Details & Payment
              </h2>
            </div>
            <button
              onClick={hideRideDetails}
              className="w-7 h-7 rounded-full bg-slate-100 dark:bg-[#181820] hover:bg-slate-200 dark:hover:bg-zinc-800 text-slate-500 dark:text-zinc-400 flex items-center justify-center transition-colors cursor-pointer"
            >
              <i className="ri-close-line text-base"></i>
            </button>
          </div>

          <RideDetails userType="user" ride={ride} />

          <div className="pt-1">
            <Payment hideRideDetails={hideRideDetails} setShowHomeButton={setShowHomeButton} />
          </div>
        </div>
      </div>
    </main>
  );
};

export default Riding;
