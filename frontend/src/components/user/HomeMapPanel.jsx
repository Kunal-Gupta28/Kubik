import { memo } from "react";
import PropTypes from "prop-types";
import { AnimatePresence, motion } from "framer-motion";
import { Clock, Navigation } from "lucide-react";
import LiveTracking from "../ride/LiveTracking";

// Right-side map canvas with floating GPS status and route ETA HUD
const HomeMapPanel = memo(({ pickup, destination, distance, duration, step, onLocationChange }) => (
  <div className="relative w-full h-full">
    <LiveTracking
      pickup={pickup}
      destination={destination}
      userType="user"
      onLocationChange={onLocationChange}
    />

    <div className="pointer-events-none absolute top-4 left-4 right-4 z-20 flex items-center justify-between gap-2">
      <motion.div
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.25 }}
        className="kb-raised pointer-events-auto inline-flex items-center gap-2 px-3.5 py-2 rounded-2xl bg-white/90 dark:bg-neutral-950/90 backdrop-blur-xl border border-neutral-200/80 dark:border-neutral-800/80 text-xs font-semibold text-neutral-800 dark:text-neutral-200"
      >
        <span className={`w-2 h-2 rounded-full ${destination ? "bg-amber-400 animate-pulse" : "bg-emerald-500 animate-pulse"}`} />
        <span>{destination ? "Route Preview Active" : "Live GPS Ready"}</span>
      </motion.div>

      <AnimatePresence>
        {distance && duration && step !== "search" && (
          <motion.div
            initial={{ opacity: 0, scale: 0.92, y: -8 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.92, y: -8 }}
            className="kb-raised pointer-events-auto inline-flex items-center gap-2 px-3.5 py-2 rounded-2xl bg-neutral-900/95 dark:bg-amber-400 text-white dark:text-neutral-950 text-xs font-bold tabular-nums"
          >
            <Clock size={13} />
            <span>{duration}</span>
            <span className="opacity-40">•</span>
            <Navigation size={12} />
            <span>{distance}</span>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  </div>
));

HomeMapPanel.displayName = "HomeMapPanel";

HomeMapPanel.propTypes = {
  pickup: PropTypes.string,
  destination: PropTypes.string,
  distance: PropTypes.string,
  duration: PropTypes.string,
  step: PropTypes.string.isRequired,
  onLocationChange: PropTypes.func,
};

export default HomeMapPanel;
