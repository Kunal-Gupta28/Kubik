import axios from "axios";
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import RideDetails from "../ride/RideDetails";
import { motion } from "framer-motion";
import { SLIDE_UP_MOTION, PASSENGER_PLACEHOLDER } from "./popUpShared";
import { toast } from "react-hot-toast";
import { useRideContext } from "../../context/RideContext";
import { apiUrl } from "../../lib/api";
import DragHandle from "../common/DragHandle";
import { Loader2, X } from "lucide-react";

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
    if (isLoading || !ride?._id) return;
    setIsLoading(true);

    if (!/^\d{6}$/.test(OTP)) {
      setError("OTP must be exactly 6 digits");
      setIsLoading(false);
      return;
    }

    try {
      const response = await axios.get(
        apiUrl("/rides/start-ride"),
        {
          params: { rideId: ride._id, otp: OTP },
        }
      );

      if (response.status === 200) {
        toast.success("Ride started successfully!");
        navigate("/captains/riding", {
          state: {
            ride: response.data.ride || response.data,
            pickupMain,
            pickupDetails,
            destinationMain,
            destinationDetails,
          },
        });
      }
    } catch (error) {
      toast.error("Failed to start ride. Please try again.");
      setError(error.response?.data?.message || "Could not verify OTP. Check the code and try again.");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <motion.div
      {...SLIDE_UP_MOTION}
      className="captain-sheet w-full h-full bg-white dark:bg-[#111116] text-slate-900 dark:text-white p-5 sm:p-6 rounded-t-3xl lg:rounded-3xl border-t lg:border border-slate-200 dark:border-white/10 backdrop-blur-2xl shadow-2xl space-y-4 overflow-y-auto no-scrollbar relative"
    >
      {/* Top Drag Indicator Pill (Mobile only) */}
      <DragHandle className="w-10 h-1 bg-slate-300 dark:bg-zinc-700 -mt-1 mb-1 lg:hidden" />

      {/* Minimal Header */}
      <div className="flex justify-between items-center pb-3 border-b border-slate-100 dark:border-white/10">
        <div className="flex items-center space-x-2">
          <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
          <h2 className="text-base font-bold text-slate-900 dark:text-white">
            Pickup · Verify passenger
          </h2>
        </div>
        <button
          onClick={() => setConfirmRidePopUpPanel(false)}
          className="w-7 h-7 rounded-full bg-slate-100 dark:bg-[#181820] hover:bg-slate-200 dark:hover:bg-zinc-800 text-slate-500 dark:text-zinc-400 flex items-center justify-center transition-colors cursor-pointer"
        >
          <X size={16} />
        </button>
      </div>

      {/* Minimal Passenger Banner */}
      <div className="p-3.5 rounded-2xl bg-slate-50 dark:bg-[#181820] border border-slate-200/80 dark:border-white/5 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-11 h-11 rounded-full bg-slate-200 dark:bg-zinc-800 overflow-hidden border border-slate-300 dark:border-zinc-700 flex-shrink-0">
            <img
              src={ride?.user?.image || PASSENGER_PLACEHOLDER}
              alt="Passenger"
              className="w-full h-full object-cover"
            />
          </div>
          <div>
            <h3 className="font-bold text-sm text-slate-900 dark:text-white">
              {ride?.user?.fullname?.firstname || "Demo"} {ride?.user?.fullname?.lastname || "Rider"}
            </h3>
            <p className="text-xs text-slate-500 dark:text-zinc-400 font-medium">Ask the passenger for their 6-digit OTP</p>
          </div>
        </div>

        <div className="text-right">
          <span className="text-xl font-bold text-slate-900 dark:text-emerald-400 font-mono block">
            ₹{ride?.fare ?? "—"}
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
            <label htmlFor="captain-trip-otp" className="block text-xs font-medium text-slate-600 dark:text-zinc-400">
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
            id="captain-trip-otp"
            inputMode="numeric"
            autoComplete="one-time-code"
            aria-invalid={!!error}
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
          <motion.button
            whileTap={{ scale: 0.97 }}
            type="button"
            onClick={() => {
              setRidePopUpPanel(false);
              setConfirmRidePopUpPanel(false);
            }}
            className="flex-1 py-3 px-4 bg-slate-100 dark:bg-[#181820] hover:bg-slate-200 dark:hover:bg-[#22222C] rounded-xl text-slate-700 dark:text-zinc-300 font-semibold text-xs sm:text-sm transition-colors border border-slate-200/80 dark:border-white/5 cursor-pointer"
          >
            Back to pickup
          </motion.button>
          
          <motion.button
            whileHover={isLoading ? undefined : { y: -1 }}
            whileTap={isLoading ? undefined : { scale: 0.97 }}
            type="submit"
            disabled={isLoading}
            className="flex-1 py-3 px-4 bg-amber-400 hover:bg-amber-300 rounded-xl text-black font-bold text-xs sm:text-sm transition-colors flex items-center justify-center gap-2 disabled:opacity-50 cursor-pointer shadow-lg shadow-amber-400/20"
          >
            {isLoading ? (
              <span className="flex items-center gap-2">
                <Loader2 className="animate-spin" size={16} />
                Starting...
              </span>
            ) : (
              <span>Start Trip Now</span>
            )}
          </motion.button>
        </div>
      </form>
    </motion.div>
  );
};

export default ConfirmRidePopUpPanel;
