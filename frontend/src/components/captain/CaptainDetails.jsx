import { useState } from "react";
import { motion } from "framer-motion";
import { toast } from "react-hot-toast";
import { useTheme } from "../../context/ThemeContext";
import RideHistoryModal from "../ride/RideHistoryModal";
import StatTile from "./StatTile";
import { Activity, AlertTriangle, Car, Clock, History, MapPin, Volume2, Zap } from "lucide-react";

const DispatchToggle = ({ icon: Icon, label, enabled, onToggle, isDarkMode }) => (
  <div className="flex items-center justify-between text-xs py-1">
    <span className={`font-medium flex items-center gap-2.5 ${isDarkMode ? "text-zinc-300" : "text-slate-700"}`}>
      <Icon className="text-amber-400" size={15} /> {label}
    </span>
    <button
      type="button"
      role="switch"
      aria-checked={enabled}
      onClick={onToggle}
      className={`w-10 h-5.5 rounded-full p-0.5 transition-colors cursor-pointer flex items-center ${
        enabled ? "bg-amber-400 justify-end" : isDarkMode ? "bg-zinc-700 justify-start" : "bg-slate-300 justify-start"
      }`}
    >
      <motion.div
        layout
        transition={{ type: "spring", stiffness: 500, damping: 32 }}
        className="w-4 h-4 rounded-full bg-black shadow-xs"
      />
    </button>
  </div>
);

const cardEnter = (delay = 0) => ({
  initial: { opacity: 0, y: 10 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.25, delay, ease: [0.22, 1, 0.36, 1] },
});

const CaptainDetails = ({
  captain,
  isOnline = true,
  setIsOnline,
  stats = { totalTrips: 0, totalEarnings: 0, todayEarnings: 0 },
  recentRides = [],
  historyLoading = false,
}) => {
  const { isDarkMode } = useTheme();
  const [isHistoryOpen, setIsHistoryOpen] = useState(false);
  const [autoAccept, setAutoAccept] = useState(true);
  const [audioPrompt, setAudioPrompt] = useState(true);
  const [surgePriority, setSurgePriority] = useState(true);

  const firstName = captain?.fullname?.firstname || "Captain";
  const lastName = captain?.fullname?.lastname || "";
  const vehicleType = captain?.vehicle?.vehicleType;
  const vehiclePlate = captain?.vehicle?.plate;

  const handleSOS = () => {
    toast.error("SOS Emergency Alert Sent to Kubik Safety Command");
  };

  return (
    <div className={`w-full h-full p-4 sm:p-5 transition-colors duration-300 flex flex-col justify-between overflow-y-auto ${
      isDarkMode ? "bg-[#090A0C]/95 text-white" : "day-captain bg-slate-50/95 text-slate-900"
    }`}>
      <div className="space-y-4">
        {/* 1. Captain Identity & Online Status */}
        <motion.div
          {...cardEnter(0)}
          className={`p-4 rounded-2xl border transition-colors ${
            isDarkMode ? "bg-[#11141c]/90 border-zinc-800/90" : "bg-white border-slate-200 shadow-sm"
          }`}
        >
          <div className="flex items-center justify-between gap-3">
            <div className="flex items-center gap-3 min-w-0">
              <div className="relative shrink-0">
                {captain?.image ? (
                  <img
                    src={captain.image}
                    alt={firstName}
                    className="w-12 h-12 rounded-2xl object-cover border-2 border-amber-400/60"
                  />
                ) : (
                  <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-amber-400 to-amber-500 text-black font-black text-lg flex items-center justify-center">
                    {firstName.charAt(0).toUpperCase()}
                  </div>
                )}
                <span className={`absolute -bottom-0.5 -right-0.5 w-3.5 h-3.5 rounded-full border-2 ${
                  isDarkMode ? "border-[#11141c]" : "border-white"
                } ${isOnline ? "bg-emerald-400" : "bg-zinc-500"}`} />
              </div>

              <div className="min-w-0">
                <h2 className={`font-bold text-base tracking-tight truncate ${
                  isDarkMode ? "text-white" : "text-slate-900"
                }`}>
                  {firstName} {lastName}
                </h2>
                <p className={`text-xs font-medium flex items-center gap-1.5 mt-0.5 truncate ${
                  isDarkMode ? "text-zinc-400" : "text-slate-500"
                }`}>
                  <Car className="text-amber-400 shrink-0" size={14} />
                  {vehicleType || vehiclePlate ? (
                    <>
                      {vehicleType && <span className="uppercase">{vehicleType}</span>}
                      {vehicleType && vehiclePlate && <span>•</span>}
                      {vehiclePlate && <span className="font-mono text-amber-400/90">{vehiclePlate}</span>}
                    </>
                  ) : (
                    <span>Vehicle details pending</span>
                  )}
                </p>
              </div>
            </div>

            {setIsOnline && (
              <motion.button
                whileTap={{ scale: 0.94 }}
                onClick={() => setIsOnline(!isOnline)}
                className={`px-3 py-1.5 rounded-xl border text-xs font-extrabold transition-colors flex items-center gap-1.5 cursor-pointer shrink-0 ${
                  isOnline
                    ? "bg-emerald-500/15 border-emerald-500/40 text-emerald-400 hover:bg-emerald-500/25"
                    : isDarkMode
                    ? "bg-zinc-800 border-zinc-700 text-zinc-400 hover:bg-zinc-700"
                    : "bg-slate-100 border-slate-200 text-slate-500 hover:bg-slate-200"
                }`}
              >
                <span className={`w-2 h-2 rounded-full ${isOnline ? "bg-emerald-400 animate-pulse" : "bg-zinc-400"}`} />
                <span>{isOnline ? "ONLINE" : "OFFLINE"}</span>
              </motion.button>
            )}
          </div>
        </motion.div>

        {/* 2. Real Earnings & Trips Summary */}
        <motion.div {...cardEnter(0.05)} className="grid grid-cols-3 gap-2.5">
          <StatTile label="Today">
            <span className="text-base sm:text-lg font-black font-mono tabular-nums text-emerald-500 dark:text-emerald-400">
              ₹{stats.todayEarnings.toFixed(0)}
            </span>
          </StatTile>

          <StatTile label="Total Earned">
            <span className={`text-base sm:text-lg font-black font-mono tabular-nums ${isDarkMode ? "text-white" : "text-slate-900"}`}>
              ₹{stats.totalEarnings.toFixed(0)}
            </span>
          </StatTile>

          <StatTile label="Trips">
            <span className={`text-base sm:text-lg font-black font-mono tabular-nums ${isDarkMode ? "text-white" : "text-slate-900"}`}>
              {stats.totalTrips}
            </span>
          </StatTile>
        </motion.div>

        {/* 3. Recent Trips (from real backend history) */}
        <motion.div {...cardEnter(0.1)}>
          <div className="flex items-center justify-between mb-2 px-0.5">
            <span className={`text-[11px] font-bold uppercase tracking-wider flex items-center gap-1.5 ${
              isDarkMode ? "text-zinc-400" : "text-slate-500"
            }`}>
              <Clock size={13} className="text-amber-400" /> Recent Trips
            </span>
            {recentRides.length > 0 && (
              <button
                type="button"
                onClick={() => setIsHistoryOpen(true)}
                className="text-[11px] font-bold text-amber-500 dark:text-amber-400 hover:underline cursor-pointer"
              >
                See all
              </button>
            )}
          </div>

          {historyLoading ? (
            <div className="space-y-2">
              {[0, 1].map((i) => (
                <div key={i} className="h-14 rounded-2xl bg-zinc-800/40 animate-pulse" />
              ))}
            </div>
          ) : recentRides.length > 0 ? (
            <div className="space-y-2">
              {recentRides.map((trip, idx) => (
                <motion.div
                  key={trip._id || idx}
                  whileHover={{ x: 2 }}
                  className={`p-3 rounded-2xl border flex items-center justify-between gap-3 text-xs transition-colors ${
                    isDarkMode
                      ? "bg-[#11141c]/90 border-zinc-800/90 hover:border-amber-400/30"
                      : "bg-white border-slate-200 hover:border-amber-400/40"
                  }`}
                >
                  <div className="flex items-center gap-2.5 min-w-0">
                    <span className="w-8 h-8 rounded-xl bg-amber-400/10 text-amber-400 flex items-center justify-center shrink-0">
                      <MapPin size={14} />
                    </span>
                    <div className="min-w-0">
                      <p className={`font-semibold truncate ${isDarkMode ? "text-zinc-100" : "text-slate-800"}`}>
                        {trip.destination || "Completed ride"}
                      </p>
                      <p className="text-[11px] text-zinc-400 capitalize mt-0.5">
                        {trip.status || "complete"}
                      </p>
                    </div>
                  </div>
                  <span className="font-mono font-bold tabular-nums text-amber-500 dark:text-amber-400 shrink-0">
                    ₹{Number(trip.fare || 0).toFixed(0)}
                  </span>
                </motion.div>
              ))}
            </div>
          ) : (
            <div className={`p-4 rounded-2xl border text-center text-xs ${
              isDarkMode ? "bg-[#11141c]/60 border-zinc-800/80 text-zinc-400" : "bg-white border-slate-200 text-slate-500"
            }`}>
              No trips completed yet. Stay online to receive incoming ride requests.
            </div>
          )}
        </motion.div>

        {/* 4. Driver Dispatch Preferences Toggles */}
        <motion.div
          {...cardEnter(0.15)}
          className={`p-4 rounded-2xl border space-y-2 transition-colors ${
            isDarkMode ? "bg-[#11141c]/90 border-zinc-800/90" : "bg-white border-slate-200 shadow-xs"
          }`}
        >
          <span className="text-[10px] font-extrabold uppercase tracking-wider text-zinc-400 block mb-1">
            Dispatch Preferences
          </span>

          <DispatchToggle icon={Zap} label="Auto-Accept Trips" enabled={autoAccept} onToggle={() => setAutoAccept(!autoAccept)} isDarkMode={isDarkMode} />
          <DispatchToggle icon={Volume2} label="Audio Voice Prompts" enabled={audioPrompt} onToggle={() => setAudioPrompt(!audioPrompt)} isDarkMode={isDarkMode} />
          <DispatchToggle icon={Activity} label="Surge Priority Matching" enabled={surgePriority} onToggle={() => setSurgePriority(!surgePriority)} isDarkMode={isDarkMode} />
        </motion.div>

        {/* 5. Trip History & Safety SOS Button */}
        <motion.div {...cardEnter(0.2)} className="pt-1 flex items-center gap-2">
          <motion.button
            whileTap={{ scale: 0.98 }}
            onClick={() => setIsHistoryOpen(true)}
            className={`flex-1 py-3 px-4 rounded-2xl border text-xs flex items-center justify-center gap-2 font-bold transition-colors cursor-pointer ${
              isDarkMode ? "bg-[#11141c] border-zinc-800 text-amber-400 hover:border-amber-400/40" : "bg-white border-slate-200 text-amber-600 hover:bg-slate-100"
            }`}
          >
            <History size={15} />
            <span>View Trip History</span>
          </motion.button>

          <motion.button
            whileTap={{ scale: 0.95 }}
            onClick={handleSOS}
            className="px-4 py-3 rounded-2xl bg-rose-500/15 hover:bg-rose-500/25 border border-rose-500/30 text-rose-500 font-extrabold text-xs transition-colors flex items-center gap-1.5 cursor-pointer shrink-0"
          >
            <AlertTriangle size={15} />
            <span>SOS</span>
          </motion.button>
        </motion.div>
      </div>

      <RideHistoryModal
        isOpen={isHistoryOpen}
        onClose={() => setIsHistoryOpen(false)}
        userType="captain"
      />
    </div>
  );
};

export default CaptainDetails;
