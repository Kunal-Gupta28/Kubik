import axios from "axios";
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import RideDetails from "../components/RideDetails";
import { motion } from "framer-motion";
import { toast } from "react-hot-toast";
import { useRideContext } from "../context/RideContext";

const ConfirmRidePopUpPanel = ({
  setRidePopUpPanel,
  setConfirmRidePopUpPanel,
}) => {
  const {
    pickupMain,
    pickupDetails,
    destinationMain,
    destinationDetails,
    ride,
  } = useRideContext();

  const [OTP, setOTP] = useState("");
  const [error, setError] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const navigate = useNavigate();

  const submitHandler = async (e) => {
    e.preventDefault();
    setIsLoading(true);

    if (!/^\d{6}$/.test(OTP)) {
      setError("OTP must be exactly 6 digits");
      setIsLoading(false);
      return;
    }

    try {
      const response = await axios.get(
        `${import.meta.env.VITE_BASE_URL}/rides/start-ride`,
        {
          params: { rideId: ride._id, otp: OTP },
          headers: { Authorization: `Bearer ${localStorage.getItem("token")}` },
        }
      );

      if (response.status === 200) {
        toast.success("Ride started successfully!");
        navigate("/captains/riding", {
          state: {
            ride,
            pickupMain,
            pickupDetails,
            destinationMain,
            destinationDetails,
          },
        });
      }
    } catch (error) {
      toast.error("Failed to start ride. Please try again.");
      setError("Invalid OTP. Please try again.");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <motion.div
      initial={{ y: "100%", opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      exit={{ y: "100%", opacity: 0 }}
      transition={{ type: "spring", damping: 25, stiffness: 120 }}
      className="w-full h-full bg-white dark:bg-[#111116] text-slate-900 dark:text-white p-5 sm:p-6 rounded-t-3xl lg:rounded-3xl border-t lg:border border-slate-200 dark:border-white/10 backdrop-blur-2xl shadow-2xl space-y-4 overflow-y-auto no-scrollbar relative"
    >
      {/* Top Drag Indicator Pill (Mobile only) */}
      <div className="w-10 h-1 rounded-full bg-slate-300 dark:bg-zinc-700 mx-auto -mt-1 mb-1 pointer-events-none lg:hidden" />

      {/* Minimal Header */}
      <div className="flex justify-between items-center pb-3 border-b border-slate-100 dark:border-white/10">
        <div className="flex items-center space-x-2">
          <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
          <h2 className="text-base font-bold text-slate-900 dark:text-white">
            Verify & Start Trip
          </h2>
        </div>
        <button
          onClick={() => setConfirmRidePopUpPanel(false)}
          className="w-7 h-7 rounded-full bg-slate-100 dark:bg-[#181820] hover:bg-slate-200 dark:hover:bg-zinc-800 text-slate-500 dark:text-zinc-400 flex items-center justify-center transition-colors cursor-pointer"
        >
          <i className="ri-close-line text-base"></i>
        </button>
      </div>

      {/* Minimal Passenger Banner */}
      <div className="p-3.5 rounded-2xl bg-slate-50 dark:bg-[#181820] border border-slate-200/80 dark:border-white/5 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-11 h-11 rounded-full bg-slate-200 dark:bg-zinc-800 overflow-hidden border border-slate-300 dark:border-zinc-700 flex-shrink-0">
            <img
              src={ride?.user?.image || "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80"}
              alt="Passenger"
              className="w-full h-full object-cover"
            />
          </div>
          <div>
            <h3 className="font-bold text-sm text-slate-900 dark:text-white">
              {ride?.user?.fullname?.firstname || "Demo"} {ride?.user?.fullname?.lastname || "Rider"}
            </h3>
            <p className="text-xs text-slate-500 dark:text-zinc-400 font-medium">Passenger Boarding</p>
          </div>
        </div>

        <div className="text-right">
          <span className="text-xl font-bold text-slate-900 dark:text-emerald-400 font-mono block">
            ₹{ride?.fare || "100"}
          </span>
          <span className="text-[10px] text-slate-400 dark:text-zinc-500 font-medium uppercase">Upfront Fare</span>
        </div>
      </div>

      {/* Route & Ride Details */}
      <RideDetails userType="captain" ride={ride} />

      {/* Minimal OTP Input Form */}
      <form onSubmit={submitHandler} className="space-y-3 pt-0.5">
        <div className="p-4 rounded-2xl bg-slate-50 dark:bg-[#181820] border border-slate-200/80 dark:border-white/5 space-y-2.5">
          <div className="flex items-center justify-between">
            <label className="block text-xs font-medium text-slate-600 dark:text-zinc-400">
              Enter 6-Digit SafeRide OTP
            </label>

            {ride?.otp && (
              <button
                type="button"
                onClick={() => setOTP(String(ride.otp))}
                className="text-[11px] font-mono text-amber-500 dark:text-amber-400 hover:underline cursor-pointer"
              >
                Auto-fill ({ride.otp})
              </button>
            )}
          </div>
          
          <input
            type="text"
            value={OTP}
            onChange={(e) => {
              const value = e.target.value;
              if (/^\d*$/.test(value) && value.length <= 6) {
                setOTP(value);
                setError("");
              }
            }}
            placeholder="000000"
            className="w-full px-4 py-3 bg-white dark:bg-[#111116] border border-slate-300 dark:border-zinc-700/80 rounded-xl text-center font-mono text-2xl font-bold text-slate-900 dark:text-white tracking-[0.4em] focus:outline-none focus:border-amber-400 transition-colors placeholder:text-zinc-600 dark:placeholder:text-zinc-600"
            maxLength="6"
          />
          {error && (
            <p className="text-xs text-rose-500 font-medium text-center">{error}</p>
          )}
        </div>

        {/* Minimal Action Buttons */}
        <div className="flex gap-2.5 pt-1">
          <button
            type="button"
            onClick={() => {
              setRidePopUpPanel(false);
              setConfirmRidePopUpPanel(false);
            }}
            className="flex-1 py-3 px-4 bg-slate-100 dark:bg-[#181820] hover:bg-slate-200 dark:hover:bg-[#22222C] rounded-xl text-slate-700 dark:text-zinc-300 font-semibold text-xs sm:text-sm transition-all border border-slate-200/80 dark:border-white/5 active:scale-[0.98] cursor-pointer"
          >
            Cancel
          </button>
          
          <button
            type="submit"
            disabled={isLoading}
            className="flex-1 py-3 px-4 bg-amber-400 hover:bg-amber-300 rounded-xl text-black font-bold text-xs sm:text-sm transition-all flex items-center justify-center gap-2 disabled:opacity-50 active:scale-[0.98] cursor-pointer"
          >
            {isLoading ? (
              <span className="flex items-center gap-2">
                <i className="ri-loader-4-line animate-spin text-base"></i>
                Starting...
              </span>
            ) : (
              <span>Start Trip Now</span>
            )}
          </button>
        </div>
      </form>
    </motion.div>
  );
};

export default ConfirmRidePopUpPanel;
