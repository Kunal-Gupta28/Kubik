import { useEffect } from "react";
import { useRideContext } from "../../context/RideContext";
import { ShieldCheck } from "lucide-react";

const RideDetails = ({ userType, ride }) => {
  const {
    pickup: contextPickup,
    destination: contextDestination,
    vehicleInfo: contextVehicleInfo,
    distance: contextDistance,
    duration: contextDuration,
    fare: contextFare,
    setIsUserTypeIsCaptain,
  } = useRideContext();

  useEffect(() => {
    if (userType === "captain") {
      setIsUserTypeIsCaptain(true);
    }
  }, [userType, setIsUserTypeIsCaptain]);

  const activePickup = ride?.pickup || ride?.pickupPoint || contextPickup;
  const activeDestination = ride?.destination || contextDestination;
  const activeFare = ride?.fare || contextVehicleInfo?.fare || contextFare;
  const activeDistance = ride?.distance || contextDistance;
  const activeDuration = ride?.duration || contextDuration;
  const activeVehicle = contextVehicleInfo || (ride?.captain?.vehicle ? {
    vehicleType: ride.captain.vehicle.vehicleType || "KUberGo",
    capacity: 4,
    description: "Affordable, compact rides",
    fare: activeFare,
    image: "/car.png"
  } : null);

  const isDataMissing = !activePickup || !activeDestination;

  if (isDataMissing) {
    return (
      <div className="p-3 text-center text-slate-500 dark:text-zinc-500 text-xs font-medium">
        <p>Loading route details...</p>
      </div>
    );
  }

  // Format duration cleanly
  const formattedDuration = activeDuration
    ? `~${activeDuration.toString().replace(/\s*mins?/gi, "")} mins`
    : "Calculating...";

  return (
    <div className="space-y-3">
      {/* Vehicle Details (Rider view) */}
      {userType !== "captain" && activeVehicle && (
        <div className="flex items-center justify-between p-3.5 rounded-2xl bg-slate-50 dark:bg-[#181820] border border-slate-200/80 dark:border-white/5">
          <div className="flex items-center space-x-3 min-w-0">
            <div className="w-11 h-11 flex-shrink-0 flex items-center justify-center p-1 bg-white dark:bg-zinc-900 rounded-xl border border-slate-200 dark:border-zinc-700/60">
              <img
                src={activeVehicle.image || "https://pngimg.com/uploads/uber/uber_PNG19.png"}
                alt={activeVehicle.vehicleType || "Vehicle"}
                className="w-full h-full object-contain"
                onError={(e) => {
                  e.target.onerror = null;
                  e.target.src = "https://pngimg.com/uploads/uber/uber_PNG19.png";
                }}
              />
            </div>
            <div className="min-w-0">
              <div className="flex items-center space-x-2">
                <h3 className="font-bold text-sm text-slate-900 dark:text-white">
                  {activeVehicle.vehicleType}
                </h3>
                <span className="px-1.5 py-0.5 rounded text-[10px] font-semibold bg-slate-200 dark:bg-zinc-800 text-slate-600 dark:text-zinc-400">
                  {activeVehicle.capacity || 4} seats
                </span>
              </div>
              <p className="text-[11px] text-slate-500 dark:text-zinc-400 font-medium truncate mt-0.5">
                {activeVehicle.description || "Everyday reliable rides"}
              </p>
            </div>
          </div>
          <div className="text-right flex-shrink-0 pl-3">
            <p className="text-lg font-mono font-bold text-slate-900 dark:text-amber-400">
              ₹{activeFare || "--"}
            </p>
            <p className="text-[10px] text-slate-400 dark:text-zinc-500 font-medium uppercase">
              Upfront Fare
            </p>
          </div>
        </div>
      )}

      {/* Minimal Vertical Timeline Route Box */}
      <div className="p-3.5 rounded-2xl bg-slate-50 dark:bg-[#181820] border border-slate-200/80 dark:border-white/5 space-y-3">
        {/* Pickup */}
        <div className="flex items-start space-x-3">
          <div className="w-2.5 h-2.5 rounded-full bg-emerald-500 shrink-0 mt-1 shadow-xs" />
          <div className="flex-1 min-w-0">
            <p className="text-[10px] font-semibold uppercase tracking-wider text-slate-400 dark:text-zinc-500">Pickup</p>
            <p className="font-medium text-xs text-slate-900 dark:text-white leading-snug break-words">{activePickup}</p>
          </div>
        </div>

        {/* Divider line */}
        <div className="ml-1 border-l border-dashed border-slate-300 dark:border-zinc-700 h-3" />

        {/* Destination */}
        <div className="flex items-start space-x-3">
          <div className="w-2.5 h-2.5 rounded-full bg-indigo-500 shrink-0 mt-1 shadow-xs" />
          <div className="flex-1 min-w-0">
            <p className="text-[10px] font-semibold uppercase tracking-wider text-slate-400 dark:text-zinc-500">Destination</p>
            <p className="font-medium text-xs text-slate-900 dark:text-white leading-snug break-words">{activeDestination}</p>
          </div>
        </div>

        {/* Minimal Metric Footer */}
        <div className="pt-2.5 border-t border-slate-200/60 dark:border-zinc-800/80 flex items-center justify-between text-xs text-slate-500 dark:text-zinc-400 font-medium">
          <span>Distance: <strong className="text-slate-900 dark:text-zinc-200 font-semibold">{activeDistance ? `~${activeDistance}` : "Calculating..."}</strong></span>
          <span>Duration: <strong className="text-slate-900 dark:text-zinc-200 font-semibold">{formattedDuration}</strong></span>
        </div>
      </div>

      {/* Minimal Safety Indicator */}
      {userType !== "captain" && (
        <div className="flex items-center space-x-2 px-3 py-2 rounded-xl bg-slate-50 dark:bg-[#181820] border border-slate-200/80 dark:border-white/5 text-[11px] text-slate-500 dark:text-zinc-400 font-medium">
          <ShieldCheck className="text-emerald-500 flex-shrink-0" size={14} />
          <span>SafeRide™ OTP encryption & 24/7 GPS protection enabled.</span>
        </div>
      )}
    </div>
  );
};

export default RideDetails;
