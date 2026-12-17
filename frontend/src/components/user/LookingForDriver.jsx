import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { useRideContext } from "../../context/RideContext";
import RouteSummary from "../ui/RouteSummary";
import { Radio } from "lucide-react";

const SEARCH_SECONDS = 120; // the backend expires the request after the same time

const LookingForDriver = ({ onTimeout }) => {
  const { pickup, destination, vehicleInfo } = useRideContext();
  const [secondsLeft, setSecondsLeft] = useState(SEARCH_SECONDS);

  // Counts against a fixed end time, so a background tab does not slow it down
  useEffect(() => {
    const endsAt = Date.now() + SEARCH_SECONDS * 1000;
    const timer = setInterval(() => {
      const left = Math.max(0, Math.ceil((endsAt - Date.now()) / 1000));
      setSecondsLeft(left);
      if (left === 0) {
        clearInterval(timer);
        onTimeout();
      }
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  return (
    <div className="space-y-4">
      {/* Radar Pulse Visual */}
      <div className="relative flex flex-col items-center justify-center py-6 rounded-2xl bg-neutral-50/90 dark:bg-neutral-900/70 border border-neutral-200/80 dark:border-neutral-800/80 overflow-hidden">
        <div className="relative flex items-center justify-center w-20 h-20">
          {[0, 1, 2].map((ring) => (
            <motion.span
              key={ring}
              className="absolute inset-0 rounded-full border border-amber-400/60"
              initial={{ scale: 0.5, opacity: 0.8 }}
              animate={{ scale: 1.9, opacity: 0 }}
              transition={{
                duration: 2.1,
                repeat: Infinity,
                delay: ring * 0.7,
                ease: "easeOut",
              }}
            />
          ))}
          <div className="relative z-10 w-12 h-12 rounded-2xl bg-amber-400 text-neutral-950 flex items-center justify-center shadow-lg">
            <Radio size={22} className="animate-pulse" />
          </div>
        </div>
        <p className="mt-4 text-xs font-semibold uppercase tracking-wider text-neutral-500 dark:text-neutral-400">
          Broadcasting to nearby captains
        </p>
        <span className="mt-1.5 inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-bold tabular-nums bg-amber-400/15 text-amber-600 dark:text-amber-400 border border-amber-400/30">
          {Math.floor(secondsLeft / 60)}:{String(secondsLeft % 60).padStart(2, "0")} remaining
        </span>
      </div>

      {/* Indeterminate scan bar */}
      <div className="h-1 rounded-full overflow-hidden bg-neutral-200 dark:bg-neutral-800">
        <motion.div
          className="h-full w-1/3 rounded-full bg-amber-400"
          animate={{ x: ["-100%", "300%"] }}
          transition={{ duration: 1.4, repeat: Infinity, ease: "easeInOut" }}
        />
      </div>

      {vehicleInfo && (
        <div className="flex items-center gap-3 p-3.5 rounded-2xl bg-neutral-50/90 dark:bg-neutral-900/70 border border-neutral-200/80 dark:border-neutral-800/80">
          <img
            src={vehicleInfo.image}
            alt=""
            className="w-16 h-12 object-contain rounded-xl bg-neutral-200/80 dark:bg-neutral-800 p-1.5"
          />
          <div className="flex-1 min-w-0">
            <span className="block font-bold text-sm">{vehicleInfo.vehicleType}</span>
            <span className="block text-xs text-neutral-500 dark:text-neutral-400">Requested ride</span>
          </div>
          <span className="text-lg font-bold tabular-nums text-neutral-900 dark:text-amber-400">
            ₹{vehicleInfo.fare}
          </span>
        </div>
      )}

      <RouteSummary pickup={pickup} destination={destination} />
    </div>
  );
};

export default LookingForDriver;
