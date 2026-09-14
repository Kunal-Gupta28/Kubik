import React, { useState } from "react";

const CaptainDetails = ({ captain }) => {
  const [isOnline, setIsOnline] = useState(true);

  const firstName = captain?.fullname?.firstname || "Captain";
  const lastName = captain?.fullname?.lastname || "Partner";
  const vehicleType = captain?.vehicle?.vehicleType || "Premier";
  const vehiclePlate = captain?.vehicle?.plate || "KA-01-AB-1234";

  const earnings = 254.20;
  const stats = {
    onlineHours: "10.2h",
    rating: "4.8",
    trips: "14",
  };

  return (
    <div className="w-full h-full p-5 sm:p-6 bg-white/95 dark:bg-[#0d0d12]/95 backdrop-blur-2xl text-slate-900 dark:text-white flex flex-col justify-between transition-colors duration-300">
      {/* Top Profile Header Bar */}
      <div className="flex items-center justify-between">
        {/* Profile Avatar & Name */}
        <div className="flex items-center space-x-3.5">
          <div className="relative">
            {captain?.image ? (
              <img
                src={captain.image}
                alt="Profile"
                className="w-12 h-12 rounded-2xl object-cover border-2 border-[#06C167]/40 shadow-md"
              />
            ) : (
              <div className="w-12 h-12 rounded-2xl bg-[#06C167]/15 border border-[#06C167]/30 text-[#06C167] font-black text-lg flex items-center justify-center shadow-inner">
                {firstName.charAt(0).toUpperCase()}
              </div>
            )}
            <span className={`absolute -bottom-0.5 -right-0.5 w-3.5 h-3.5 rounded-full border-2 border-white dark:border-[#0d0d12] ${
              isOnline ? "bg-[#06C167]" : "bg-zinc-400"
            }`} />
          </div>

          <div>
            <div className="flex items-center space-x-2">
              <h2 className="font-bold text-base sm:text-lg tracking-tight text-slate-900 dark:text-white">
                {firstName} {lastName}
              </h2>
              <span className="px-2 py-0.5 rounded-md text-[10px] font-extrabold uppercase bg-emerald-500/10 text-[#06C167] border border-emerald-500/20">
                PRO
              </span>
            </div>
            <p className="text-xs font-semibold text-slate-500 dark:text-zinc-400 flex items-center space-x-1.5 mt-0.5">
              <i className="ri-car-fill text-[#06C167]"></i>
              <span className="uppercase">{vehicleType}</span>
              <span>•</span>
              <span className="font-mono text-zinc-400 dark:text-zinc-400">{vehiclePlate}</span>
            </p>
          </div>
        </div>

        {/* Interactive Status Switch */}
        <button
          onClick={() => setIsOnline(!isOnline)}
          className={`px-3 py-1.5 rounded-xl border text-xs font-bold transition-all flex items-center space-x-2 shadow-sm cursor-pointer ${
            isOnline
              ? "bg-[#06C167]/15 border-[#06C167]/40 text-[#06C167] hover:bg-[#06C167]/25"
              : "bg-zinc-100 dark:bg-zinc-800 border-slate-200 dark:border-zinc-700 text-slate-500 dark:text-zinc-400"
          }`}
        >
          <span className={`w-2 h-2 rounded-full ${isOnline ? "bg-[#06C167] animate-pulse" : "bg-zinc-400"}`} />
          <span>{isOnline ? "ONLINE" : "OFFLINE"}</span>
        </button>
      </div>

      {/* Modern 3-Card Dashboard Stats */}
      <div className="grid grid-cols-3 gap-3 my-auto pt-3">
        {/* Stat Card 1: Today's Earnings */}
        <div className="p-3.5 rounded-2xl bg-slate-50 dark:bg-[#14141c] border border-slate-200/80 dark:border-zinc-800/90 shadow-sm flex flex-col justify-center">
          <div className="flex items-center justify-between text-slate-500 dark:text-zinc-400 text-xs mb-1">
            <span className="font-semibold text-[11px]">Earnings</span>
            <i className="ri-wallet-3-line text-[#06C167] text-sm"></i>
          </div>
          <div className="font-black text-lg sm:text-xl text-slate-900 dark:text-white tracking-tight">
            ₹{earnings.toFixed(2)}
          </div>
          <div className="text-[10px] font-bold text-[#06C167] mt-0.5 flex items-center space-x-0.5">
            <i className="ri-[#06C167] ri-arrow-up-s-fill"></i>
            <span>Today's Total</span>
          </div>
        </div>

        {/* Stat Card 2: Online Hours */}
        <div className="p-3.5 rounded-2xl bg-slate-50 dark:bg-[#14141c] border border-slate-200/80 dark:border-zinc-800/90 shadow-sm flex flex-col justify-center">
          <div className="flex items-center justify-between text-slate-500 dark:text-zinc-400 text-xs mb-1">
            <span className="font-semibold text-[11px]">Online</span>
            <i className="ri-time-line text-indigo-400 text-sm"></i>
          </div>
          <div className="font-black text-lg sm:text-xl text-slate-900 dark:text-white tracking-tight">
            {stats.onlineHours}
          </div>
          <div className="text-[10px] font-semibold text-slate-400 dark:text-zinc-400 mt-0.5">
            Active Session
          </div>
        </div>

        {/* Stat Card 3: Rating Score */}
        <div className="p-3.5 rounded-2xl bg-slate-50 dark:bg-[#14141c] border border-slate-200/80 dark:border-zinc-800/90 shadow-sm flex flex-col justify-center">
          <div className="flex items-center justify-between text-slate-500 dark:text-zinc-400 text-xs mb-1">
            <span className="font-semibold text-[11px]">Rating</span>
            <i className="ri-star-fill text-amber-400 text-sm"></i>
          </div>
          <div className="font-black text-lg sm:text-xl text-slate-900 dark:text-white tracking-tight flex items-center space-x-1">
            <span>{stats.rating}</span>
            <span className="text-xs text-amber-400">★</span>
          </div>
          <div className="text-[10px] font-semibold text-slate-400 dark:text-zinc-400 mt-0.5">
            Top Rated
          </div>
        </div>
      </div>
    </div>
  );
};

export default CaptainDetails;

