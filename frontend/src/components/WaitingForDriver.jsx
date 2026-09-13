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
      <div className="w-full bg-white dark:bg-gray-900 text-black dark:text-white flex items-center justify-center">
        <p className="text-gray-500 dark:text-gray-400">Loading ride details...</p>
      </div>
    );
  }

  const driverName = [
    ride?.captain?.fullname?.firstname,
    ride?.captain?.fullname?.lastname,
  ]
    .filter(Boolean)
    .join(" ") || "Your Driver";

  const vehiclePlate = ride?.captain?.vehicle?.plate || "Plate Number";
  const vehicleModel =
    `${ride?.captain?.vehicle?.color || ""} ${ride?.captain?.vehicle?.model || ""}`.trim() ||
    "Vehicle Info";

  const otp = ride?.otp || "----";

  return (
    <div className="w-full text-current p-6">
      <div className="flex flex-col">
        {/* Header */}
        <div className="flex justify-between items-center pb-4 border-b border-zinc-800">
          <div className="flex items-center space-x-2">
            <span className="w-2.5 h-2.5 rounded-full bg-[#06C167] animate-pulse" />
            <span className="text-sm font-extrabold text-white">
              Driver Arriving Soon
            </span>
          </div>
          <div className="px-3 py-1 rounded-xl bg-[#06C167]/15 border border-[#06C167]/30 text-[#06C167] text-xs font-black">
            2 MINS ETA
          </div>
        </div>

        {/* Driver and Vehicle Info */}
        <div className="py-4">
          <div className="flex items-center justify-between">
            {/* Driver and Vehicle Images */}
            <div className="flex items-center space-x-3">
              <div className="relative w-14 h-14 rounded-2xl bg-zinc-800 border-2 border-[#06C167] overflow-hidden shadow-lg flex-shrink-0">
                {ride?.captain?.image ? (
                  <img
                    src={ride.captain.image}
                    alt="Captain"
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <div className="w-full h-full flex items-center justify-center text-[#06C167]">
                    <i className="ri-user-3-fill text-2xl" />
                  </div>
                )}
              </div>
              <div>
                <h3 className="font-extrabold text-base text-white">{driverName}</h3>
                <p className="text-xs font-bold text-[#06C167] flex items-center">
                  <i className="ri-star-fill text-amber-400 mr-1"></i>
                  <span>4.98 ★ Top Captain</span>
                </p>
              </div>
            </div>

            {/* Vehicle Info */}
            <div className="text-right">
              <h2 className="text-base font-black tracking-tight text-white uppercase bg-zinc-800/80 px-2.5 py-1 rounded-xl border border-zinc-700">{vehiclePlate}</h2>
              <p className="text-xs text-zinc-400 font-medium mt-1">{vehicleModel}</p>
            </div>
          </div>

          {/* OTP SafeRide Pill */}
          <div className="my-4 p-4 text-center rounded-2xl border border-emerald-500/30 bg-gradient-to-r from-emerald-500/10 via-zinc-900 to-emerald-500/10 backdrop-blur-xl">
            <p className="text-[10px] font-extrabold text-zinc-400 uppercase tracking-widest mb-0.5">Share SafeRide™ OTP with Captain</p>
            <div className="text-3xl font-black tracking-widest text-[#06C167]">
              {otp}
            </div>
          </div>

          {/* Quick Actions Bar */}
          <div className="grid grid-cols-3 gap-3">
            <button className="p-3 rounded-2xl bg-zinc-900/60 hover:bg-zinc-800 border border-zinc-800/80 flex flex-col items-center justify-center space-y-1 transition-all group active:scale-95 cursor-pointer">
              <div className="w-9 h-9 rounded-xl bg-blue-500/15 text-blue-400 flex items-center justify-center group-hover:scale-110 transition-transform">
                <i className="ri-shield-check-fill text-lg"></i>
              </div>
              <span className="text-[11px] font-bold text-zinc-300">Safety Center</span>
            </button>

            <button className="p-3 rounded-2xl bg-zinc-900/60 hover:bg-zinc-800 border border-zinc-800/80 flex flex-col items-center justify-center space-y-1 transition-all group active:scale-95 cursor-pointer">
              <div className="w-9 h-9 rounded-xl bg-indigo-500/15 text-indigo-400 flex items-center justify-center group-hover:scale-110 transition-transform">
                <i className="ri-[#06C167] text-lg text-indigo-400"></i>
              </div>
              <span className="text-[11px] font-bold text-zinc-300">Share Status</span>
            </button>

            <button className="p-3 rounded-2xl bg-zinc-900/60 hover:bg-zinc-800 border border-zinc-800/80 flex flex-col items-center justify-center space-y-1 transition-all group active:scale-95 cursor-pointer">
              <div className="w-9 h-9 rounded-xl bg-[#06C167]/15 text-[#06C167] flex items-center justify-center group-hover:scale-110 transition-transform">
                <i className="ri-phone-fill text-lg"></i>
              </div>
              <span className="text-[11px] font-bold text-zinc-300">Call Captain</span>
            </button>
          </div>
        </div>

        {/* Pick-up Address */}
        <div className="pt-3 border-t border-zinc-800 flex items-center space-x-3 text-xs">
          <div className="w-8 h-8 rounded-xl bg-[#06C167]/15 text-[#06C167] flex items-center justify-center flex-shrink-0">
            <i className="ri-map-pin-user-fill text-base"></i>
          </div>
          <div className="flex-1 min-w-0">
            <p className="font-bold text-white line-clamp-1">{pickupMain || ride?.pickupPoint}</p>
            <p className="text-zinc-400 line-clamp-1">{pickupDetails || "Meet driver at curb"}</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default WaitingForDriver;
