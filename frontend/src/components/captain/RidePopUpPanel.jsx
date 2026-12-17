import { useRideContext } from "../../context/RideContext";
import RideDetails from "../ride/RideDetails";
import { motion } from "framer-motion";
import { SLIDE_UP_MOTION, PASSENGER_PLACEHOLDER } from "./popUpShared";
import DragHandle from "../common/DragHandle";
import { Check, MapPin, X } from "lucide-react";

const RidePopUpPanel = ({
  setRidePopUpPanel,
  setConfirmRidePopUpPanel,
  confirmRide,
  accepting,
}) => {
  const { ride } = useRideContext();

  if (!ride) return null;

  return (
    <motion.div
      {...SLIDE_UP_MOTION}
      className="captain-sheet w-full bg-white dark:bg-[#0E131F] text-slate-900 dark:text-white p-5 sm:p-6 rounded-t-[2.5rem] lg:rounded-3xl border-t lg:border border-slate-200 dark:border-amber-400/20 backdrop-blur-2xl shadow-2xl space-y-4 relative"
    >
      {/* Top Drag Indicator Pill (Mobile only) */}
      <DragHandle className="w-12 h-1 bg-slate-300 dark:bg-zinc-700 -mt-1 mb-2 lg:hidden" />

      {/* Header */}
      <div className="flex justify-between items-center pb-3 border-b border-slate-100 dark:border-white/10">
        <div className="flex items-center space-x-2.5">
          <span className="w-2.5 h-2.5 rounded-full bg-amber-400 animate-ping" />
          <h2 className="text-xl font-black tracking-tight text-slate-900 dark:text-white">
            Incoming Ride Request
          </h2>
        </div>
        <button
          disabled={accepting}
          onClick={() => setRidePopUpPanel(false)}
          className="w-8 h-8 rounded-full bg-slate-100 dark:bg-zinc-800 hover:bg-slate-200 dark:hover:bg-zinc-700 text-slate-500 dark:text-zinc-400 hover:text-slate-900 dark:hover:text-white flex items-center justify-center transition-colors cursor-pointer"
        >
          <X size={18} />
        </button>
      </div>

      {/* User Info & Fare Header Card */}
      <div className="p-4 rounded-2xl bg-slate-50 dark:bg-zinc-900/80 border border-slate-200/80 dark:border-zinc-800/90 flex items-center justify-between shadow-xs">
        <div className="flex items-center gap-3.5">
          <div className="relative">
            <div className="w-12 h-12 rounded-2xl bg-slate-200 dark:bg-zinc-800 overflow-hidden border border-slate-300 dark:border-zinc-700 shadow-inner">
              <img
                src={ride?.user?.image || PASSENGER_PLACEHOLDER}
                alt="Passenger"
                className="w-full h-full object-cover"
              />
            </div>
            <div className="absolute -bottom-0.5 -right-0.5 w-3.5 h-3.5 rounded-full bg-[#06C167] border-2 border-white dark:border-[#0E131F]"></div>
          </div>
          <div>
            <h3 className="font-black text-sm text-slate-900 dark:text-white tracking-tight">
              {ride?.user?.fullname?.firstname || "Rider"} {ride?.user?.fullname?.lastname || ""}
            </h3>
            <p className="text-xs text-amber-500 dark:text-amber-400 font-extrabold flex items-center gap-1 mt-0.5">
              <MapPin size={12} />
              <span>Nearby • Pickup requested</span>
            </p>
          </div>
        </div>

        <div className="text-right pl-2">
          <span className="text-2xl font-black text-slate-900 dark:text-amber-400 font-mono tracking-tight block drop-shadow-[0_2px_4px_rgba(245,158,11,0.2)]">
            ₹{ride?.fare ?? "—"}
          </span>
          <span className="text-[9px] font-extrabold uppercase tracking-wider text-slate-400 dark:text-zinc-400">
            Trip fare
          </span>
        </div>
      </div>

      {/* Ride Details Component */}
      <div className="rounded-2xl p-4 border border-slate-200/80 dark:border-zinc-800/80 bg-slate-50/50 dark:bg-zinc-900/40">
        <RideDetails userType="captain" />
      </div>

      {/* Action Buttons */}
      <div className="flex gap-3 pt-1">
        <motion.button
          whileTap={{ scale: 0.97 }}
          disabled={accepting}
          onClick={() => setRidePopUpPanel(false)}
          className="flex-1 py-3.5 px-4 bg-slate-100 dark:bg-zinc-800 hover:bg-slate-200 dark:hover:bg-zinc-700 rounded-2xl text-slate-700 dark:text-zinc-300 font-bold text-xs sm:text-sm transition-colors flex items-center justify-center gap-2 border border-slate-200 dark:border-zinc-700/60 cursor-pointer"
        >
          <X size={16} />
          <span>Decline</span>
        </motion.button>

        <motion.button
          whileHover={accepting ? undefined : { y: -1 }}
          whileTap={accepting ? undefined : { scale: 0.97 }}
          disabled={accepting}
          onClick={confirmRide}
          className="flex-1 py-3.5 px-4 bg-amber-400 hover:bg-amber-300 rounded-2xl text-black font-black text-xs sm:text-sm transition-colors flex items-center justify-center gap-2 btn-shimmer btn-interactive shadow-lg shadow-amber-400/25 cursor-pointer"
        >
          <Check className="font-extrabold" size={16} />
          <span>{accepting ? "Accepting…" : "Accept & go to pickup"}</span>
        </motion.button>
      </div>
    </motion.div>
  );
};

export default RidePopUpPanel;
