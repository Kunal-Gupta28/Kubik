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
    <div className="w-full text-current">
      <div className="max-w-2xl mx-auto px-6 py-6">
        {/* Header */}
        <div className="text-center mb-4">
          <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full text-xs font-bold bg-[#06C167]/15 text-[#06C167] border border-[#06C167]/30 mb-2">
            <i className="ri-shield-check-fill"></i>
            <span>Verified Upfront Pricing</span>
          </div>
          <h2 className="text-2xl font-black tracking-tight mb-1">
            Confirm Your Ride
          </h2>
          <p className="text-xs text-zinc-400 font-medium">
            Review trip route & instant dispatch options
          </p>
        </div>

        {/* Ride Details Card */}
        <div className="rounded-2xl p-4 mb-5 border border-zinc-800/80 bg-zinc-900/60 backdrop-blur-xl">
          <RideDetails userType="user" />
        </div>

        {/* Action Buttons */}
        <div className="flex items-center gap-3">
          <button
            onClick={() => {
              setConfirmRidePanel(false);
              setPanelOpen(true);
              setPickup("");
              setDestination("");
            }}
            className="flex-1 py-3.5 px-4 rounded-2xl font-bold text-xs sm:text-sm bg-zinc-100 hover:bg-zinc-200 dark:bg-zinc-800 dark:hover:bg-zinc-700 text-zinc-700 dark:text-zinc-300 transition-all border border-zinc-200 dark:border-zinc-700/60 active:scale-95 cursor-pointer btn-interactive"
          >
            Cancel
          </button>

          <button
            onClick={handleRideConfirmation}
            className="flex-1 py-3.5 px-4 rounded-2xl font-extrabold text-xs sm:text-sm text-black bg-amber-500 hover:bg-amber-400 shadow-lg shadow-amber-500/25 hover:shadow-amber-500/40 transition-all active:scale-95 cursor-pointer flex items-center justify-center space-x-2 btn-shimmer btn-interactive btn-icon-slide"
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
