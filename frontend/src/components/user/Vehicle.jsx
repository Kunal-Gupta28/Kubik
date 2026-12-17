import axios from "axios";
import { useState, useEffect, useCallback } from "react";
import { motion } from "framer-motion";
import { useRideContext } from "../../context/RideContext";
import { apiUrl } from "../../lib/api";
import Button from "../ui/Button";
import ErrorBanner from "../common/ErrorBanner";
import { vehiclesInOrder } from "../../lib/vehicles";
import { Clock, User } from "lucide-react";

const OPTIONS = vehiclesInOrder("go", "moto", "premier", "auto");

// Vehicle list with live fares; reports the selected vehicle and its fare
const Vehicle = ({ selected, onSelect }) => {
  const { pickup, destination, setDistance, setDuration } = useRideContext();
  const [fares, setFares] = useState(null);
  const [trip, setTrip] = useState(null);
  const [failed, setFailed] = useState(false);

  const loadFares = useCallback(async () => {
    setFailed(false);
    try {
      const { data } = await axios.get(apiUrl("/rides/get-fare"), {
        params: { pickup, destination },
      });
      const byType = Object.fromEntries(data.fares.map((f) => [f.vehicleType, f.fare]));
      setFares(byType);
      setTrip(data.distanceTime);
      setDistance(data.distanceTime.distance);
      setDuration(data.distanceTime.duration);
      onSelect({ ...OPTIONS[0], fare: byType[OPTIONS[0].vehicleType] });
    } catch (error) {
      console.error("Error fetching fares:", error);
      setFailed(true);
    }
  }, [pickup, destination]);

  useEffect(() => {
    loadFares();
  }, [loadFares]);

  if (failed) {
    return (
      <div className="space-y-3">
        <ErrorBanner
          message="Could not get fares for this trip."
          className="px-4 py-3 border-red-500/30 text-sm"
        />
        <Button variant="secondary" onClick={loadFares}>Try again</Button>
      </div>
    );
  }

  if (!fares) {
    return (
      <div className="space-y-2.5" aria-label="Loading fares">
        {OPTIONS.map((v) => (
          <div key={v.vehicleType} className="h-[78px] rounded-2xl bg-neutral-100 dark:bg-neutral-900 animate-pulse" />
        ))}
      </div>
    );
  }

  return (
    <div className="space-y-2.5">
      {trip && (
        <div className="flex items-center gap-2 px-1 text-xs font-medium text-neutral-500 dark:text-neutral-400">
          <Clock size={13} className="text-amber-500" />
          <span className="tabular-nums">{trip.distance}</span>
          <span>•</span>
          <span>about {trip.duration}</span>
        </div>
      )}
      <div className="space-y-2">
        {OPTIONS.map((vehicle, idx) => {
          const isSelected = selected === vehicle.vehicleType;
          return (
            <motion.button
              key={vehicle.vehicleType}
              type="button"
              aria-pressed={isSelected}
              onClick={() => onSelect({ ...vehicle, fare: fares[vehicle.vehicleType] })}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.22, delay: idx * 0.05 }}
              whileHover={{ y: -1 }}
              whileTap={{ scale: 0.99 }}
              className={`relative w-full flex items-center gap-3.5 p-3.5 rounded-2xl text-left cursor-pointer transition-colors ${
                isSelected
                  ? "bg-amber-400/10 dark:bg-amber-400/10"
                  : "bg-neutral-50/70 dark:bg-neutral-900/50 hover:bg-neutral-100 dark:hover:bg-neutral-900"
              }`}
            >
              {isSelected && (
                <motion.span
                  layoutId="selected-vehicle-ring"
                  transition={{ type: "spring", stiffness: 420, damping: 32 }}
                  className="absolute inset-0 rounded-2xl border-2 border-neutral-900 dark:border-amber-400 pointer-events-none"
                />
              )}
              <img
                src={vehicle.image}
                alt=""
                className="w-16 h-12 object-contain rounded-xl bg-neutral-200/80 dark:bg-neutral-800/90 p-1.5 shrink-0"
              />
              <span className="flex-1 min-w-0">
                <span className="flex items-center gap-2">
                  <span className="text-base font-bold tracking-tight text-neutral-900 dark:text-white">
                    {vehicle.vehicleType}
                  </span>
                  <span className="inline-flex items-center gap-1 px-1.5 py-0.5 rounded-md text-[11px] font-medium bg-neutral-200/70 dark:bg-neutral-800 text-neutral-600 dark:text-neutral-300 tabular-nums">
                    <User size={11} /> {vehicle.seats}
                  </span>
                </span>
                <span className="block text-xs text-neutral-500 dark:text-neutral-400 truncate mt-0.5">
                  {vehicle.shortDesc}
                </span>
              </span>
              <span className="text-lg font-bold tabular-nums text-neutral-900 dark:text-amber-400">
                ₹{fares[vehicle.vehicleType] ?? "--"}
              </span>
            </motion.button>
          );
        })}
      </div>
    </div>
  );
};

export default Vehicle;
