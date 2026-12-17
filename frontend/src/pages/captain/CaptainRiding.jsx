import { useLocation, useNavigate } from "react-router-dom";
import { useContext, useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import LiveTracking from "../../components/ride/LiveTracking";
import DragHandle from "../../components/common/DragHandle";
import axios from "axios";
import { SocketContext } from "../../context/socketContext";
import { useRideContext } from "../../context/RideContext";
import { toast } from "react-hot-toast";
import { apiUrl } from "../../lib/api";
import { CircleCheckBig, FlagTriangleRight, Navigation } from "lucide-react";

const SLIDE = {
  initial: { y: "100%", opacity: 0.8 },
  animate: { y: 0, opacity: 1 },
  exit:    { y: "100%", opacity: 0 },
  transition: { type: "spring", stiffness: 320, damping: 32 },
};

const CaptainRiding = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const { socket } = useContext(SocketContext);
  const { ride: contextRide, setRide, distance } = useRideContext();

  const state = location.state || {};
  const rideData = state.ride || contextRide || null;
  const ride = rideData;
  const coordinates = state.coordinates || JSON.parse(localStorage.getItem("coordinates"));

  useEffect(() => {
    if (state.ride) setRide(state.ride);
  }, [state.ride, setRide]);

  const [finishRidePanel, setFinishRidePanel] = useState(false);
  const [finishing, setFinishing] = useState(false);

  useEffect(() => {
    const handlePaymentSuccess = (data) => {
      toast.success(data.message || "Payment Successful");
    };
    socket?.on("PAYMENT_SUCCESS", handlePaymentSuccess);
    return () => { socket?.off("PAYMENT_SUCCESS", handlePaymentSuccess); };
  }, [socket]);

  const handleFinishRide = async () => {
    if (finishing || !ride?._id) return;
    setFinishing(true);
    try {
      const response = await axios.post(apiUrl("/rides/end-ride"), { rideId: ride?._id });
      if (response.data.success) {
        setRide(null);
        toast.success("Trip completed. You are ready for your next ride.");
        navigate("/captains/home", { replace: true });
      } else {
        toast.error(response.data.message || "Failed to finish ride");
      }
    } catch {
      toast.error("Something went wrong while finishing the ride.");
    } finally {
      setFinishing(false);
    }
  };

  return (
    <main className="h-[100dvh] w-full flex flex-col overflow-hidden bg-slate-50 dark:bg-[#050507] text-slate-900 dark:text-white relative font-sans">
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
        <div className="pointer-events-auto px-3.5 py-2 rounded-2xl bg-white/90 dark:bg-[#111116]/90 backdrop-blur-xl border border-slate-200/80 dark:border-white/10 text-slate-800 dark:text-zinc-200 text-xs font-bold shadow-md flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
          <span>Captain Navigation Mode</span>
        </div>
      </motion.div>

      {/* Map Section */}
      <section className="flex-1 w-full h-full relative">
        <LiveTracking
          userType="captain"
          coordinates={coordinates}
          pickup={ride?.pickup || ride?.pickupPoint}
          destination={ride?.destination}
        />

        {/* Floating Control Panel Bar */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ type: "spring", stiffness: 300, damping: 28, delay: 0.1 }}
          className="day-panel fixed bottom-5 left-1/2 -translate-x-1/2 w-[92%] max-w-lg lg:max-w-xl z-40 p-4 sm:p-5 bg-white/95 dark:bg-[#111116]/95 backdrop-blur-2xl rounded-3xl border border-slate-200/80 dark:border-white/10 shadow-[0_20px_60px_-15px_rgba(0,0,0,0.55)] flex items-center justify-between gap-4"
        >
          <div className="flex items-center gap-3 min-w-0">
            <div className="w-11 h-11 shrink-0 rounded-2xl bg-emerald-500/15 border border-emerald-500/30 text-emerald-400 flex items-center justify-center">
              <Navigation className="animate-pulse" size={18} />
            </div>
            <div className="min-w-0">
              <span className="text-[10px] font-semibold uppercase tracking-wider text-slate-400 dark:text-zinc-500 block">
                Distance to Destination
              </span>
              <span className="text-sm sm:text-base font-bold tabular-nums text-slate-900 dark:text-white truncate block">
                {ride?.distance || distance ? `~${ride?.distance || distance}` : "Distance unavailable"} Remaining
              </span>
            </div>
          </div>

          <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.97 }}
            onClick={() => setFinishRidePanel(true)}
            className="shrink-0 py-3 px-5 bg-[#06C167] hover:bg-[#05a85a] text-black font-black text-xs sm:text-sm rounded-2xl shadow-lg shadow-emerald-500/20 transition-colors flex items-center justify-center gap-2 cursor-pointer"
          >
            <FlagTriangleRight size={16} />
            <span>Complete Ride</span>
          </motion.button>
        </motion.div>
      </section>

      {/* Finish Ride Panel — Framer Motion AnimatePresence */}
      <AnimatePresence>
        {finishRidePanel && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.22 }}
            onClick={() => setFinishRidePanel(false)}
            className="fixed inset-0 z-50 flex items-end lg:items-center justify-center p-0 lg:p-6 bg-black/60 dark:bg-black/80 backdrop-blur-md"
          >
            <motion.section
              {...SLIDE}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-md bg-white dark:bg-[#111116] border-t lg:border border-slate-200/80 dark:border-white/10 rounded-t-[2.25rem] lg:rounded-3xl p-6 sm:p-8 shadow-2xl"
            >
              <DragHandle className="w-12 h-1 bg-slate-300 dark:bg-zinc-700 -mt-2 mb-4 lg:hidden" />
              <div className="text-center">
                <motion.div
                  initial={{ scale: 0.85, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  transition={{ delay: 0.08, type: "spring", stiffness: 360, damping: 24 }}
                  className="w-14 h-14 mx-auto mb-4 rounded-2xl bg-emerald-500/15 border border-emerald-500/30 text-emerald-500 dark:text-emerald-400 flex items-center justify-center"
                >
                  <CircleCheckBig size={28} />
                </motion.div>
                <h2 className="text-lg font-bold text-slate-900 dark:text-white mb-1">Confirm End of Ride</h2>
                <p className="text-xs text-slate-500 dark:text-zinc-400 mb-6">
                  Has the passenger arrived safely at their destination?
                </p>

                <div className="grid grid-cols-2 gap-3">
                  <motion.button
                    whileTap={{ scale: 0.97 }}
                    onClick={() => setFinishRidePanel(false)}
                    className="py-3 px-4 rounded-xl border border-slate-200 dark:border-white/10 text-slate-700 dark:text-zinc-300 font-semibold text-xs hover:bg-slate-100 dark:hover:bg-zinc-800 transition-colors cursor-pointer"
                  >
                    Cancel
                  </motion.button>
                  <motion.button
                    whileHover={finishing || !ride?._id ? undefined : { y: -1 }}
                    whileTap={finishing || !ride?._id ? undefined : { scale: 0.97 }}
                    disabled={finishing || !ride?._id}
                    onClick={handleFinishRide}
                    className="py-3 px-4 rounded-xl bg-[#06C167] hover:bg-[#05a85a] text-black font-extrabold text-xs shadow-lg shadow-emerald-500/20 transition-colors disabled:opacity-50 cursor-pointer"
                  >
                    {finishing ? "Completing…" : "Confirm Drop-off"}
                  </motion.button>
                </div>
              </div>
            </motion.section>
          </motion.div>
        )}
      </AnimatePresence>
    </main>
  );
};

export default CaptainRiding;
