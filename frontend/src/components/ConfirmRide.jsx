import axios from "axios";
import RideDetails from "./RideDetails";
import { useRideContext } from "../context/RideContext";

const ConfirmRide = ({ setVehicleFound, setConfirmRidePanel, setPanelOpen }) => {
  const {
    pickup,
    destination,
    setPickup,
    setDestination,
    fare,
    distance,
    duration,
  } = useRideContext();

  const handleRideConfirmation = async () => {
    setConfirmRidePanel(false);
    setVehicleFound(true);

    try {
      await axios.post(
        `${import.meta.env.VITE_BASE_URL}/rides/create`,
        {
          pickupPoint: pickup,
          destination,
          fare,
          distance,
          duration,
        },
        {
          headers: {
            Authorization: `Bearer ${localStorage.getItem("token")}`,
          },
        }
      );
    } catch (error) {
      console.error("Error creating ride:", error);
    }
  };

  return (
    <div className="w-full bg-white dark:bg-[#0E131F] text-slate-900 dark:text-white p-5 sm:p-6 rounded-t-[2.5rem] sm:rounded-3xl border-t sm:border border-slate-200 dark:border-amber-400/20 backdrop-blur-2xl shadow-2xl">
      <div className="max-w-2xl mx-auto space-y-5">
        {/* Top Drag Indicator Pill */}
        <div className="w-12 h-1 rounded-full bg-slate-300 dark:bg-zinc-700 mx-auto -mt-1 mb-2 pointer-events-none sm:hidden" />

        {/* Header */}
        <div className="text-center space-y-1.5">
          <div className="inline-flex items-center space-x-2 px-3.5 py-1 rounded-full text-[11px] font-extrabold bg-[#06C167]/15 text-[#06C167] border border-[#06C167]/30 shadow-xs">
            <i className="ri-shield-check-fill text-xs"></i>
            <span className="uppercase tracking-wider">Verified Upfront Pricing</span>
          </div>
          <h2 className="text-2xl font-black tracking-tight text-slate-900 dark:text-white">
            Confirm Your Ride
          </h2>
          <p className="text-xs text-slate-500 dark:text-zinc-400 font-medium">
            Review trip details before dispatching captain
          </p>
        </div>

        {/* Ride Details Card */}
        <div className="rounded-2xl p-4 border border-slate-200/90 dark:border-zinc-800/90 bg-slate-50/80 dark:bg-zinc-900/60 backdrop-blur-xl shadow-inner">
          <RideDetails userType="user" />
        </div>

        {/* Action Buttons */}
        <div className="flex items-center gap-3 pt-1">
          <button
            onClick={() => {
              setConfirmRidePanel(false);
              setPanelOpen(true);
              setPickup("");
              setDestination("");
            }}
            className="flex-1 py-3.5 px-4 rounded-2xl font-bold text-xs sm:text-sm bg-slate-100 dark:bg-zinc-800 hover:bg-slate-200 dark:hover:bg-zinc-700 text-slate-700 dark:text-zinc-300 transition-all border border-slate-200 dark:border-zinc-700/60 active:scale-95 cursor-pointer btn-interactive"
          >
            Cancel
          </button>

          <button
            onClick={handleRideConfirmation}
            className="flex-1 py-3.5 px-4 rounded-2xl font-extrabold text-xs sm:text-sm text-black bg-amber-400 hover:bg-amber-300 shadow-lg shadow-amber-400/25 hover:shadow-amber-400/40 transition-all active:scale-95 cursor-pointer flex items-center justify-center space-x-2 btn-shimmer btn-interactive btn-icon-slide"
          >
            <span>Confirm & Dispatch</span>
            <i className="ri-arrow-right-line text-base btn-icon-target"></i>
          </button>
        </div>
      </div>
    </div>
  );
};

export default ConfirmRide;
