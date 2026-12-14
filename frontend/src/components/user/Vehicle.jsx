import axios from "axios";
import { useState, useEffect, useCallback } from "react";
import { useRideContext } from "../../context/RideContext";
import { apiUrl } from "../../lib/api";
import Button from "../ui/Button";
import ErrorBanner from "../common/ErrorBanner";

const VEHICLES = [
  { vehicleType: "KUberGo", image: "/images/UberSelect-White.webp", capacity: 4, description: "Affordable compact rides" },
  { vehicleType: "MOTO", image: "/images/UberMoto.webp", capacity: 1, description: "Quick motorcycle rides" },
  { vehicleType: "Premier", image: "/images/UberComfort-Premium.webp", capacity: 4, description: "Comfortable sedans" },
  { vehicleType: "KUberAuto", image: "/images/UberAuto.webp", capacity: 3, description: "Doorstep auto rides" },
];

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
      onSelect({ ...VEHICLES[0], fare: byType[VEHICLES[0].vehicleType] });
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
          iconClassName="ri-error-warning-line"
        />
        <Button variant="secondary" onClick={loadFares}>Try again</Button>
      </div>
    );
  }

  if (!fares) {
    return (
      <div className="space-y-2" aria-label="Loading fares">
        {VEHICLES.map((v) => (
          <div key={v.vehicleType} className="h-[76px] rounded-xl bg-neutral-100 dark:bg-neutral-900 animate-pulse" />
        ))}
      </div>
    );
  }

  return (
    <div className="space-y-2">
      {trip && (
        <p className="text-sm text-neutral-500">
          {trip.distance} · about {trip.duration}
        </p>
      )}
      {VEHICLES.map((vehicle) => (
        <button
          key={vehicle.vehicleType}
          type="button"
          aria-pressed={selected === vehicle.vehicleType}
          onClick={() => onSelect({ ...vehicle, fare: fares[vehicle.vehicleType] })}
          className={`w-full flex items-center gap-3 p-3 rounded-xl border-2 text-left cursor-pointer ${
            selected === vehicle.vehicleType
              ? "border-neutral-900 dark:border-white"
              : "border-transparent hover:bg-neutral-100 dark:hover:bg-neutral-900"
          }`}
        >
          <img
            src={vehicle.image}
            alt=""
            className="w-16 h-12 object-contain rounded-lg bg-neutral-200 dark:bg-neutral-800 p-1"
          />
          <span className="flex-1 min-w-0">
            <span className="block text-base font-semibold">
              {vehicle.vehicleType}
              <span className="ml-2 text-xs font-normal text-neutral-500">
                <i className="ri-user-line" /> {vehicle.capacity}
              </span>
            </span>
            <span className="block text-xs text-neutral-500 truncate">{vehicle.description}</span>
          </span>
          <span className="text-lg font-semibold tabular-nums">₹{fares[vehicle.vehicleType] ?? "--"}</span>
        </button>
      ))}
    </div>
  );
};

export default Vehicle;
