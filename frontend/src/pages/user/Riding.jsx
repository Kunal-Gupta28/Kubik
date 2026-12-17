import { useLocation, useNavigate } from "react-router-dom";
import { useContext, useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { SocketContext } from "../../context/socketContext";
import { useRideContext } from "../../context/RideContext";
import LiveTracking from "../../components/ride/LiveTracking";
import RideDetails from "../../components/ride/RideDetails";
import Payment from "../../components/user/Payment";
import DragHandle from "../../components/common/DragHandle";
import { CreditCard, Navigation, ShieldCheck, X } from "lucide-react";

const Riding = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const { socket } = useContext(SocketContext);
  const { setPickup, setDestination, setRide, ride, distance } = useRideContext();

  const [showHomeButton, setShowHomeButton] = useState(false);
  const [showDetails, setShowDetails] = useState(false);

  const state = location.state || {};
  const rideData = state.ride || null;
  const coordinates = state.coordinates || JSON.parse(localStorage.getItem("coordinates"));

  useEffect(() => {
    if (rideData) {
      setRide(rideData);
      setPickup(rideData.pickup);
      setDestination(rideData.destination);
    }
  }, [rideData, setRide, setPickup, setDestination]);

  useEffect(() => {
    const handleRideEnded = () => {
      resetRideState();
      navigate("/home");
    };
    socket?.on("ride-ended", handleRideEnded);
    return () => { socket?.off("ride-ended", handleRideEnded); };
  }, [socket, navigate]);

  // Continuously emit rider's location to backend so captain's map stays in sync
  useEffect(() => {
    if (!socket || !ride?._id) return;
    if (!navigator.geolocation) return;
    const watchId = navigator.geolocation.watchPosition(
      ({ coords }) => {
        socket.emit("update-location-user", {
          userId: ride.user,
          ltd: coords.latitude,
          lng: coords.longitude,
        });
      },
      (err) => console.warn("Rider location error:", err.message),
      { enableHighAccuracy: true, maximumAge: 5000, timeout: 10000 }
    );
    return () => navigator.geolocation.clearWatch(watchId);
  }, [socket, ride?._id, ride?.user]);

  const resetRideState = () => {
    setDestination("");
    setPickup("");
    setRide(null);
  };

  const handleHomeClick = () => {
    resetRideState();
    navigate("/home");
  };

  return (
    <main className="h-[100dvh] w-full flex flex-col overflow-hidden bg-slate-50 dark:bg-[#07090E] text-slate-900 dark:text-white relative font-sans">
      {/* Top Floating Glass Header */}
      <motion.div
        initial={{ opacity: 0, y: -14 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ type: "spring", stiffness: 320, damping: 28 }}
        className="fixed top-4 left-4 right-4 sm:left-6 sm:right-auto z-40 flex items-center justify-between sm:justify-start gap-2.5 pointer-events-none"
      >
        <div className="pointer-events-auto px-4 py-2 rounded-2xl bg-amber-400 text-black font-black text-base sm:text-lg shadow-lg shadow-amber-400/20 flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-black animate-pulse" />
          <span>Kubik</span>
        </div>
        <div className="pointer-events-auto px-3.5 py-2 rounded-2xl bg-white/90 dark:bg-[#0E131F]/90 backdrop-blur-xl border border-slate-200/80 dark:border-white/10 text-slate-800 dark:text-zinc-200 text-xs font-bold shadow-md flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
          <span>Live Trip in Progress</span>
          <ShieldCheck size={14} className="text-emerald-500 hidden sm:inline" />
        </div>
      </motion.div>

      {/* Map Section */}
      <section className="w-full h-full relative">
        <LiveTracking
          coordinates={coordinates}
          pickup={ride?.pickup || ride?.pickupPoint}
          destination={ride?.destination}
        />
      </section>

      {/* Floating Control Panel Bar */}
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ type: "spring", stiffness: 300, damping: 28, delay: 0.1 }}
        className="day-panel fixed bottom-5 left-1/2 -translate-x-1/2 w-[92%] max-w-lg lg:max-w-xl z-40 p-4 sm:p-5 bg-white/95 dark:bg-[#0E131F]/95 backdrop-blur-2xl rounded-3xl border border-slate-200/80 dark:border-white/10 shadow-[0_20px_60px_-15px_rgba(0,0,0,0.55)] flex items-center justify-between gap-4"
      >
        <div className="flex items-center gap-3 min-w-0">
          <div className="w-11 h-11 shrink-0 rounded-2xl bg-[#06C167]/15 border border-[#06C167]/30 text-[#06C167] flex items-center justify-center">
            <Navigation className="animate-pulse" size={18} />
          </div>
          <div className="min-w-0">
            <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400 dark:text-zinc-400 block">
              Distance to Destination
            </span>
            <span className="text-sm sm:text-base font-extrabold tabular-nums text-slate-900 dark:text-white truncate block">
              {ride?.distance || distance ? `~${ride?.distance || distance}` : "4.2 Km"} Remaining
            </span>
          </div>
        </div>

        <div className="flex items-center gap-2 shrink-0">
          {showHomeButton ? (
            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.97 }}
              onClick={handleHomeClick}
              className="py-3 px-5 bg-[#06C167] hover:bg-[#05a85a] rounded-2xl text-black font-extrabold text-xs sm:text-sm shadow-md transition-colors cursor-pointer"
            >
              Finish & Return Home
            </motion.button>
          ) : (
            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.97 }}
              onClick={() => setShowDetails(true)}
              className="py-3 px-5 bg-amber-400 hover:bg-amber-300 rounded-2xl text-black font-black text-xs sm:text-sm shadow-lg shadow-amber-400/25 transition-colors btn-shimmer btn-interactive cursor-pointer flex items-center gap-1.5"
            >
              <CreditCard size={15} />
              <span>Make Payment</span>
            </motion.button>
          )}
        </div>
      </motion.div>

      {/* Ride Details & Payment Drawer — Framer Motion AnimatePresence */}
      <AnimatePresence>
        {showDetails && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.22 }}
            onClick={() => setShowDetails(false)}
            className="fixed inset-0 z-50 flex items-end lg:items-center justify-center p-0 lg:p-6 bg-black/60 dark:bg-black/80 backdrop-blur-md"
          >
            <motion.div
              initial={{ y: "100%", opacity: 0.8 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: "100%", opacity: 0 }}
              transition={{ type: "spring", stiffness: 320, damping: 32 }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-lg bg-white dark:bg-[#0E131F] border-t lg:border border-slate-200 dark:border-white/10 shadow-2xl rounded-t-[2.25rem] lg:rounded-3xl p-6 sm:p-8 max-h-[90dvh] overflow-y-auto no-scrollbar relative space-y-4"
            >
              <DragHandle className="w-12 h-1 bg-slate-300 dark:bg-zinc-700 -mt-2 mb-1 lg:hidden" />

              <div className="flex justify-between items-center pb-3 border-b border-slate-100 dark:border-white/10">
                <div className="flex items-center gap-2.5">
                  <span className="w-2.5 h-2.5 rounded-full bg-amber-400 animate-pulse" />
                  <h2 className="text-base font-bold text-slate-900 dark:text-white">Trip Details & Payment</h2>
                </div>
                <motion.button
                  whileHover={{ scale: 1.08 }}
                  whileTap={{ scale: 0.92 }}
                  onClick={() => setShowDetails(false)}
                  aria-label="Close payment drawer"
                  className="w-8 h-8 rounded-full bg-slate-100 dark:bg-[#181820] hover:bg-slate-200 dark:hover:bg-zinc-800 text-slate-500 dark:text-zinc-400 flex items-center justify-center transition-colors cursor-pointer"
                >
                  <X size={16} />
                </motion.button>
              </div>

              <RideDetails userType="user" ride={ride} />

              <div className="pt-1">
                <Payment hideRideDetails={() => setShowDetails(false)} setShowHomeButton={setShowHomeButton} />
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </main>
  );
};

export default Riding;
