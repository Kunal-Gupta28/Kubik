import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { useRideContext } from "../../context/RideContext";
import RouteSummary from "../ui/RouteSummary";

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
      <div className="h-1 rounded-full overflow-hidden bg-neutral-200 dark:bg-neutral-800">
        <motion.div
          className="h-full w-1/3 rounded-full bg-amber-500"
          animate={{ x: ["-100%", "300%"] }}
          transition={{ duration: 1.4, repeat: Infinity, ease: "easeInOut" }}
        />
      </div>

      <p className="text-sm text-neutral-500 tabular-nums">
        Time left {Math.floor(secondsLeft / 60)}:{String(secondsLeft % 60).padStart(2, "0")}
      </p>

      {vehicleInfo && (
        <div className="flex items-center gap-3">
          <img
            src={vehicleInfo.image}
            alt=""
            className="w-16 h-12 object-contain rounded-lg bg-neutral-200 dark:bg-neutral-800 p-1"
          />
          <span className="flex-1 font-semibold">{vehicleInfo.vehicleType}</span>
          <span className="text-lg font-semibold tabular-nums">₹{vehicleInfo.fare}</span>
        </div>
      )}

      <RouteSummary pickup={pickup} destination={destination} />
    </div>
  );
};

export default LookingForDriver;
