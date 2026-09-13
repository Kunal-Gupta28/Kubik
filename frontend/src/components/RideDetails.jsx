import { useEffect } from "react";
import { useRideContext } from "../context/RideContext";

const RideDetails = ({ userType }) => {
  const {
    pickup,
    destination,
    vehicleInfo,
    distance,
    duration,
    fare,
    setIsUserTypeIsCaptain,
  } = useRideContext();

  useEffect(() => {
    if (userType === "captain") {
      setIsUserTypeIsCaptain(true);
    }
  }, [userType, setIsUserTypeIsCaptain]);

  const isDataMissing =
    userType === "captain"
      ? !pickup || !destination
      : !vehicleInfo || !pickup || !destination;

  if (isDataMissing) {
    return (
      <div className="p-4 text-center text-slate-500 dark:text-zinc-400 text-sm">
        <p>Loading ride details...</p>
      </div>
    );
  }

  // Format duration cleanly to avoid "mins mins"
  const formattedDuration = duration
    ? `~${duration.toString().replace(/\s*mins?/gi, "")} mins`
    : "Calculating...";

  return (
    <div className="space-y-4">
      {/* Vehicle Details */}
      {userType !== "captain" && vehicleInfo && (
        <div className="flex items-center justify-between p-3.5 rounded-2xl border border-slate-200 dark:border-white/10 bg-slate-50 dark:bg-zinc-900/80 backdrop-blur-xl">
          <div className="flex items-center space-x-3.5 min-w-0">
            <div className="w-14 h-14 flex-shrink-0 flex items-center justify-center p-1 bg-white dark:bg-zinc-950/60 rounded-xl border border-slate-200/60 dark:border-white/5">
              <img
                src={vehicleInfo.image || "/fallback.png"}
                alt={vehicleInfo.vehicleType || "Vehicle"}
                className="w-full h-full object-contain"
              />
            </div>
            <div className="min-w-0">
              <div className="flex items-center space-x-2">
                <h3 className="font-extrabold text-base text-slate-900 dark:text-white">
                  {vehicleInfo.vehicleType}
                </h3>
                <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-slate-200 dark:bg-white/10 text-slate-700 dark:text-zinc-300 border border-slate-300 dark:border-white/10">
                  <i className="ri-user-fill mr-1 text-[#06C167]"></i>
                  {vehicleInfo.capacity}
                </span>
              </div>
              <p className="text-xs text-slate-500 dark:text-zinc-400 font-medium mt-0.5 leading-snug">
                {vehicleInfo.description}
              </p>
            </div>
          </div>
          <div className="text-right flex-shrink-0 pl-3">
            <p className="text-xl font-black text-[#06C167]">
              ₹{fare || "--"}
            </p>
            <p className="text-[10px] font-extrabold tracking-wider text-slate-400 dark:text-zinc-400 uppercase">
              Upfront Fare
            </p>
          </div>
        </div>
      )}

      {/* Route Cards */}
      <div className="space-y-3">
        {/* Pickup */}
        <div className="flex items-start space-x-3 p-3.5 rounded-2xl border border-slate-200 dark:border-zinc-800/60 bg-white dark:bg-zinc-900/50">
          <div className="w-9 h-9 rounded-xl bg-[#06C167]/15 border border-[#06C167]/30 flex items-center justify-center text-[#06C167] flex-shrink-0 mt-0.5">
            <i className="ri-map-pin-user-fill text-lg"></i>
          </div>
          <div className="flex-1 min-w-0">
            <p className="text-[10px] font-extrabold tracking-wider uppercase text-slate-400 dark:text-zinc-400 mb-0.5">Pickup Location</p>
            <p className="font-semibold text-xs sm:text-sm text-slate-900 dark:text-white leading-relaxed break-words">{pickup}</p>
          </div>
        </div>

        {/* Destination */}
        <div className="flex items-start space-x-3 p-3.5 rounded-2xl border border-slate-200 dark:border-zinc-800/60 bg-white dark:bg-zinc-900/50">
          <div className="w-9 h-9 rounded-xl bg-indigo-500/15 border border-indigo-500/30 flex items-center justify-center text-indigo-400 flex-shrink-0 mt-0.5">
            <i className="ri-navigation-fill text-lg"></i>
          </div>
          <div className="flex-1 min-w-0">
            <p className="text-[10px] font-extrabold tracking-wider uppercase text-slate-400 dark:text-zinc-400 mb-0.5">Destination</p>
            <p className="font-semibold text-xs sm:text-sm text-slate-900 dark:text-white leading-relaxed break-words">{destination}</p>
          </div>
        </div>
      </div>

      {/* Distance & Duration Pills */}
      <div className="p-3.5 rounded-2xl border border-slate-200 dark:border-zinc-800/60 bg-slate-50 dark:bg-zinc-950/60 flex items-center justify-between text-xs font-semibold text-slate-700 dark:text-zinc-300">
        <div className="flex items-center space-x-2">
          <i className="ri-route-line text-[#06C167] text-base"></i>
          <span>Distance: <strong className="text-slate-900 dark:text-white font-extrabold">{distance ? `~${distance}` : "Calculating..."}</strong></span>
        </div>
        <div className="flex items-center space-x-2">
          <i className="ri-time-line text-indigo-400 text-base"></i>
          <span>Duration: <strong className="text-slate-900 dark:text-white font-extrabold">{formattedDuration}</strong></span>
        </div>
      </div>

      {/* Safety Badge */}
      {userType !== "captain" && (
        <div className="flex items-center space-x-2.5 p-3 rounded-2xl bg-emerald-500/10 border border-[#06C167]/20 text-xs font-medium text-slate-700 dark:text-zinc-300">
          <i className="ri-shield-check-fill text-lg text-[#06C167] flex-shrink-0"></i>
          <span>OTP SafeRide™ Encryption & 24/7 Live GPS Protection Enabled.</span>
        </div>
      )}
    </div>
  );
};

export default RideDetails;
