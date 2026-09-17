import React from "react";
import { useRideContext } from "../context/RideContext";

const WaitingForDriver = () => {
  const {
    ride,
    pickupMain,
    pickupDetails,
    vehicleInfo,
  } = useRideContext();

  if (!vehicleInfo || !ride) {
    return (
      <div className="w-full bg-[#111116] text-white p-6 flex items-center justify-center">
        <p className="text-zinc-500 text-sm font-medium">Loading ride details...</p>
      </div>
    );
  }

  const driverName = [
    ride?.captain?.fullname?.firstname,
    ride?.captain?.fullname?.lastname,
  ]
    .filter(Boolean)
    .join(" ") || "Alex Captain";

  const vehiclePlate = ride?.captain?.vehicle?.plate || "KA-01-KB-2026";
  const vehicleModel =
    `${ride?.captain?.vehicle?.color || "Matte"} ${ride?.captain?.vehicle?.model || "Black"}`.trim();

  const otp = ride?.otp || "837745";

  return (
    <div className="w-full bg-white dark:bg-[#111116] text-slate-900 dark:text-white p-5 sm:p-6 rounded-t-3xl sm:rounded-3xl border-t sm:border border-slate-200 dark:border-white/10 backdrop-blur-2xl shadow-2xl transition-all duration-300">
      <div className="flex flex-col space-y-4">
        {/* Minimal Header */}
        <div className="flex justify-between items-center pb-3 border-b border-slate-100 dark:border-white/10">
          <div className="flex items-center space-x-2">
            <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
            <span className="text-sm font-semibold text-slate-900 dark:text-white">
              Captain arriving soon
            </span>
          </div>
          <span className="text-xs font-mono text-emerald-500 dark:text-emerald-400 bg-emerald-500/10 px-2.5 py-1 rounded-full border border-emerald-500/20 font-medium">
            2 min away
          </span>
        </div>

        {/* Minimal Driver Card */}
        <div className="p-4 rounded-2xl bg-slate-50 dark:bg-[#181820] border border-slate-200/80 dark:border-white/5 flex items-center justify-between">
          <div className="flex items-center space-x-3.5">
            <div className="w-12 h-12 rounded-full bg-slate-200 dark:bg-zinc-800 overflow-hidden border border-slate-300 dark:border-zinc-700 flex-shrink-0">
              {ride?.captain?.image ? (
                <img
                  src={ride.captain.image}
                  alt="Captain"
                  className="w-full h-full object-cover"
                />
              ) : (
                <div className="w-full h-full flex items-center justify-center text-slate-500 dark:text-zinc-400">
                  <i className="ri-user-3-line text-xl" />
                </div>
              )}
            </div>

            <div>
              <h3 className="font-bold text-base text-slate-900 dark:text-white">{driverName}</h3>
              <div className="flex items-center space-x-1.5 mt-0.5 text-xs text-slate-500 dark:text-zinc-400">
                <span className="text-amber-400 font-semibold flex items-center gap-0.5">
                  <i className="ri-star-fill text-xs"></i> 4.98
                </span>
                <span>•</span>
                <span>Top Rated</span>
              </div>
            </div>
          </div>

          <div className="text-right">
            <span className="text-xs font-mono font-bold text-slate-800 dark:text-zinc-200 bg-slate-200/70 dark:bg-zinc-800 px-2.5 py-1 rounded-lg border border-slate-300/80 dark:border-zinc-700/60 block">
              {vehiclePlate}
            </span>
            <span className="text-[11px] text-slate-500 dark:text-zinc-400 block mt-1">{vehicleModel}</span>
          </div>
        </div>

        {/* Minimal OTP Box */}
        <div className="p-4 rounded-2xl bg-slate-50 dark:bg-[#181820] border border-slate-200/80 dark:border-white/5 text-center">
          <p className="text-[11px] font-semibold text-slate-500 dark:text-zinc-400 uppercase tracking-widest mb-1.5">
            Share OTP with captain
          </p>
          <div className="text-3xl font-mono font-bold tracking-[0.3em] text-slate-900 dark:text-white">
            {otp}
          </div>
        </div>

        {/* Minimal Action Buttons */}
        <div className="grid grid-cols-3 gap-2.5 pt-0.5">
          <button className="p-3 rounded-2xl bg-slate-50 dark:bg-[#181820] hover:bg-slate-100 dark:hover:bg-[#22222C] border border-slate-200/80 dark:border-white/5 flex flex-col items-center justify-center space-y-1 transition-all active:scale-[0.97] cursor-pointer">
            <i className="ri-shield-line text-lg text-slate-700 dark:text-zinc-300"></i>
            <span className="text-xs font-medium text-slate-700 dark:text-zinc-300">Safety</span>
          </button>

          <button className="p-3 rounded-2xl bg-slate-50 dark:bg-[#181820] hover:bg-slate-100 dark:hover:bg-[#22222C] border border-slate-200/80 dark:border-white/5 flex flex-col items-center justify-center space-y-1 transition-all active:scale-[0.97] cursor-pointer">
            <i className="ri-share-line text-lg text-slate-700 dark:text-zinc-300"></i>
            <span className="text-xs font-medium text-slate-700 dark:text-zinc-300">Share Trip</span>
          </button>

          <button className="p-3 rounded-2xl bg-slate-50 dark:bg-[#181820] hover:bg-slate-100 dark:hover:bg-[#22222C] border border-slate-200/80 dark:border-white/5 flex flex-col items-center justify-center space-y-1 transition-all active:scale-[0.97] cursor-pointer">
            <i className="ri-phone-line text-lg text-emerald-500"></i>
            <span className="text-xs font-medium text-slate-700 dark:text-zinc-300">Call</span>
          </button>
        </div>

        {/* Minimal Address Bar */}
        <div className="p-3 rounded-2xl bg-slate-50 dark:bg-[#181820] border border-slate-200/80 dark:border-white/5 flex items-center space-x-3 text-xs">
          <div className="w-7 h-7 rounded-full bg-emerald-500/10 text-emerald-500 flex items-center justify-center flex-shrink-0">
            <i className="ri-map-pin-2-fill text-sm"></i>
          </div>
          <div className="flex-1 min-w-0">
            <p className="font-semibold text-slate-900 dark:text-white truncate">{pickupMain || ride?.pickupPoint || "D-23, Najafgarh"}</p>
            <p className="text-slate-500 dark:text-zinc-400 text-[11px] truncate mt-0.5">{pickupDetails || "Street No. 4, Prem Nagar, Najafgarh"}</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default WaitingForDriver;
