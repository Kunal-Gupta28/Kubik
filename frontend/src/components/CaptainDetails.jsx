import React, { useState } from "react";
import { toast } from "react-hot-toast";
import { useTheme } from "../context/ThemeContext";
import RideHistoryModal from "./RideHistoryModal";

const CaptainDetails = ({ captain }) => {
  const { isDarkMode } = useTheme();
  const [isOnline, setIsOnline] = useState(true);
  const [isHistoryOpen, setIsHistoryOpen] = useState(false);
  const [autoAccept, setAutoAccept] = useState(true);
  const [audioPrompt, setAudioPrompt] = useState(true);
  const [surgePriority, setSurgePriority] = useState(true);

  const firstName = captain?.fullname?.firstname || "Alex";
  const lastName = captain?.fullname?.lastname || "Captain";
  const vehicleType = captain?.vehicle?.vehicleType || "KUberGo";
  const vehiclePlate = captain?.vehicle?.plate || "KA-01-KB-2026";

  const earnings = 254.20;
  const dailyGoal = 500.00;
  const goalPercent = Math.min(100, Math.round((earnings / dailyGoal) * 100));

  const stats = {
    onlineHours: "10.2h",
    rating: "4.8",
    trips: "14",
  };

  const surgeZones = [
    { name: "Indiranagar 100ft Rd", surge: "+₹120", distance: "1.2 km", demand: "Very High" },
    { name: "Koramangala 5th Block", surge: "+₹150", distance: "2.8 km", demand: "High" },
    { name: "MG Road Metro Hub", surge: "+₹80", distance: "3.4 km", demand: "Moderate" },
  ];

  const handleCashout = () => {
    toast.success("₹254.20 transferred to your linked UPI VPA!");
  };

  const handleSOS = () => {
    toast.error("🚨 SOS Emergency Alert Sent to Kubik Safety Command!");
  };

  return (
    <div className={`w-full h-full p-4 sm:p-5 transition-colors duration-300 flex flex-col justify-between overflow-y-auto ${
      isDarkMode ? "bg-[#090A0C]/95 text-white" : "bg-slate-50/95 text-slate-900"
    }`}>
      <div className="space-y-4">
        {/* 1. Top Profile Header Bar */}
        <div className={`p-3.5 rounded-2xl border transition-all ${
          isDarkMode ? "bg-[#111622]/90 border-zinc-800/90 shadow-md" : "bg-white border-slate-200 shadow-sm"
        }`}>
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <div className="relative">
                {captain?.image ? (
                  <img
                    src={captain.image}
                    alt="Profile"
                    className="w-12 h-12 rounded-xl object-cover border-2 border-amber-400/60 shadow-md"
                  />
                ) : (
                  <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-amber-400 to-amber-500 text-black font-black text-lg flex items-center justify-center shadow-md">
                    {firstName.charAt(0).toUpperCase()}
                  </div>
                )}
                <span className={`absolute -bottom-0.5 -right-0.5 w-3.5 h-3.5 rounded-full border-2 ${
                  isDarkMode ? "border-[#111622]" : "border-white"
                } ${isOnline ? "bg-emerald-400 shadow-xs shadow-emerald-400/50" : "bg-zinc-500"}`} />
              </div>

              <div>
                <div className="flex items-center space-x-2">
                  <h2 className={`font-bold text-base tracking-tight ${
                    isDarkMode ? "text-white" : "text-slate-900"
                  }`}>
                    {firstName} {lastName}
                  </h2>
                  <span className="px-2 py-0.5 rounded-md text-[9px] font-extrabold uppercase bg-amber-400/15 text-amber-400 border border-amber-400/30">
                    PRO
                  </span>
                </div>
                <p className={`text-xs font-semibold flex items-center space-x-1.5 mt-0.5 ${
                  isDarkMode ? "text-zinc-400" : "text-slate-500"
                }`}>
                  <i className="ri-car-fill text-amber-400"></i>
                  <span className="uppercase">{vehicleType}</span>
                  <span>•</span>
                  <span className="font-mono text-amber-400/90">{vehiclePlate}</span>
                </p>
              </div>
            </div>

            {/* Interactive Online Status Button */}
            <button
              onClick={() => setIsOnline(!isOnline)}
              className={`px-3 py-1.5 rounded-xl border text-xs font-extrabold transition-all flex items-center space-x-1.5 shadow-sm cursor-pointer active:scale-95 ${
                isOnline
                  ? "bg-emerald-500/15 border-emerald-500/40 text-emerald-400 hover:bg-emerald-500/25"
                  : isDarkMode
                  ? "bg-zinc-800 border-zinc-700 text-zinc-400 hover:bg-zinc-700"
                  : "bg-slate-100 border-slate-200 text-slate-500 hover:bg-slate-200"
              }`}
            >
              <span className={`w-2 h-2 rounded-full ${isOnline ? "bg-emerald-400 animate-pulse" : "bg-zinc-400"}`} />
              <span>{isOnline ? "ONLINE" : "OFFLINE"}</span>
            </button>
          </div>
        </div>

        {/* 2. Daily Earnings & Goal Progress Card */}
        <div className={`p-4 rounded-2xl border transition-all ${
          isDarkMode 
            ? "bg-gradient-to-br from-[#161B26] via-[#111622] to-[#0D111A] border-amber-400/20 shadow-lg shadow-black/40" 
            : "bg-gradient-to-br from-white via-slate-50 to-amber-50/30 border-slate-200 shadow-md"
        }`}>
          <div className="flex items-center justify-between mb-2">
            <span className={`text-xs font-bold uppercase tracking-wider ${isDarkMode ? "text-zinc-400" : "text-slate-500"}`}>
              Daily Payout Goal (₹{dailyGoal})
            </span>
            <span className="text-xs font-black text-amber-400 font-mono tracking-tight">{goalPercent}% Achieved</span>
          </div>

          <div className="w-full bg-zinc-800/80 rounded-full h-2.5 mb-3.5 overflow-hidden p-0.5 border border-zinc-700/50">
            <div
              className="bg-gradient-to-r from-amber-500 via-amber-400 to-yellow-300 h-1.5 rounded-full transition-all duration-500 shadow-xs shadow-amber-400/50"
              style={{ width: `${goalPercent}%` }}
            />
          </div>

          <div className="flex items-center justify-between">
            <div>
              <span className="text-[10px] text-zinc-400 uppercase font-extrabold tracking-wider block">Today's Balance</span>
              <span className={`text-2xl font-black font-mono tracking-tight ${isDarkMode ? "text-white" : "text-slate-900"}`}>
                ₹{earnings.toFixed(2)}
              </span>
            </div>
            <button
              onClick={handleCashout}
              className="px-3.5 py-2 rounded-xl bg-gradient-to-r from-amber-400 to-amber-500 hover:from-amber-300 hover:to-amber-400 text-black text-xs font-black transition-all shadow-md shadow-amber-400/20 cursor-pointer active:scale-95 flex items-center space-x-1.5"
            >
              <i className="ri-bank-card-line text-sm"></i>
              <span>Instant Payout</span>
            </button>
          </div>
        </div>

        {/* 3. 3-Stat Performance Summary Grid */}
        <div className="grid grid-cols-3 gap-2">
          <div className={`p-3 rounded-2xl border text-center transition-all ${
            isDarkMode ? "bg-[#111622] border-zinc-800/90 shadow-xs" : "bg-white border-slate-200 shadow-xs"
          }`}>
            <span className="text-[10px] font-bold text-zinc-400 block uppercase tracking-wider">Trips</span>
            <span className={`text-lg font-black font-mono ${isDarkMode ? "text-white" : "text-slate-900"}`}>
              {stats.trips}
            </span>
          </div>

          <div className={`p-3 rounded-2xl border text-center transition-all ${
            isDarkMode ? "bg-[#111622] border-zinc-800/90 shadow-xs" : "bg-white border-slate-200 shadow-xs"
          }`}>
            <span className="text-[10px] font-bold text-zinc-400 block uppercase tracking-wider">Online</span>
            <span className={`text-lg font-black font-mono ${isDarkMode ? "text-white" : "text-slate-900"}`}>
              {stats.onlineHours}
            </span>
          </div>

          <div className={`p-3 rounded-2xl border text-center transition-all ${
            isDarkMode ? "bg-[#111622] border-zinc-800/90 shadow-xs" : "bg-white border-slate-200 shadow-xs"
          }`}>
            <span className="text-[10px] font-bold text-zinc-400 block uppercase tracking-wider">Rating</span>
            <span className="text-lg font-black font-mono text-amber-400 flex items-center justify-center gap-0.5">
              {stats.rating} <i className="ri-star-fill text-xs"></i>
            </span>
          </div>
        </div>

        {/* 4. Live High-Demand Surge Zones */}
        <div>
          <div className="flex items-center justify-between mb-2">
            <span className="text-xs font-extrabold uppercase tracking-wider text-amber-400 flex items-center gap-1.5">
              <i className="ri-fire-fill text-sm"></i> High Surge Zones Nearby
            </span>
            <span className="text-[10px] text-zinc-400 font-bold">Live Demand</span>
          </div>

          <div className="space-y-1.5">
            {surgeZones.map((zone, idx) => (
              <div
                key={idx}
                className={`p-2.5 rounded-xl border flex items-center justify-between text-xs transition-all ${
                  isDarkMode
                    ? "bg-[#111622]/90 border-zinc-800/90 hover:border-amber-400/40"
                    : "bg-white border-slate-200 hover:border-amber-400/40"
                }`}
              >
                <div>
                  <div className={`font-bold ${isDarkMode ? "text-zinc-200" : "text-slate-800"}`}>
                    {zone.name}
                  </div>
                  <div className="text-[10px] text-zinc-400 font-medium">
                    {zone.distance} away • <span className="text-amber-400 font-bold">{zone.demand}</span>
                  </div>
                </div>
                <span className="px-2 py-1 rounded-lg bg-amber-400/15 border border-amber-400/30 text-amber-400 font-extrabold font-mono text-xs">
                  {zone.surge}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* 5. Driver Dispatch Preferences Toggles */}
        <div className={`p-3.5 rounded-2xl border space-y-2.5 transition-all ${
          isDarkMode ? "bg-[#111622] border-zinc-800/90" : "bg-white border-slate-200 shadow-xs"
        }`}>
          <span className="text-[10px] font-extrabold uppercase tracking-wider text-zinc-400 block mb-0.5">
            Dispatch Preferences
          </span>

          <div className="flex items-center justify-between text-xs">
            <span className={`font-semibold flex items-center gap-1.5 ${isDarkMode ? "text-zinc-300" : "text-slate-700"}`}>
              <i className="ri-flashlight-line text-amber-400"></i> Auto-Accept Trips
            </span>
            <button
              onClick={() => setAutoAccept(!autoAccept)}
              className={`w-9 h-5 rounded-full p-0.5 transition-all cursor-pointer ${
                autoAccept ? "bg-amber-400" : "bg-zinc-700"
              }`}
            >
              <div className={`w-4 h-4 rounded-full bg-black transition-transform ${
                autoAccept ? "translate-x-4" : "translate-x-0"
              }`} />
            </button>
          </div>

          <div className="flex items-center justify-between text-xs">
            <span className={`font-semibold flex items-center gap-1.5 ${isDarkMode ? "text-zinc-300" : "text-slate-700"}`}>
              <i className="ri-volume-up-line text-amber-400"></i> Audio Voice Prompts
            </span>
            <button
              onClick={() => setAudioPrompt(!audioPrompt)}
              className={`w-9 h-5 rounded-full p-0.5 transition-all cursor-pointer ${
                audioPrompt ? "bg-amber-400" : "bg-zinc-700"
              }`}
            >
              <div className={`w-4 h-4 rounded-full bg-black transition-transform ${
                audioPrompt ? "translate-x-4" : "translate-x-0"
              }`} />
            </button>
          </div>

          <div className="flex items-center justify-between text-xs">
            <span className={`font-semibold flex items-center gap-1.5 ${isDarkMode ? "text-zinc-300" : "text-slate-700"}`}>
              <i className="ri-pulse-line text-amber-400"></i> Surge Priority Matching
            </span>
            <button
              onClick={() => setSurgePriority(!surgePriority)}
              className={`w-9 h-5 rounded-full p-0.5 transition-all cursor-pointer ${
                surgePriority ? "bg-amber-400" : "bg-zinc-700"
              }`}
            >
              <div className={`w-4 h-4 rounded-full bg-black transition-transform ${
                surgePriority ? "translate-x-4" : "translate-x-0"
              }`} />
            </button>
          </div>
        </div>

        {/* 6. Trip History & Safety SOS Button */}
        <div className="pt-1 flex items-center gap-2">
          <button
            onClick={() => setIsHistoryOpen(true)}
            className={`flex-1 p-2.5 rounded-xl border text-xs flex items-center justify-center gap-1.5 font-extrabold transition-all cursor-pointer ${
              isDarkMode ? "bg-[#111622] border-zinc-800 text-amber-400 hover:border-amber-400/40" : "bg-white border-slate-200 text-amber-600 hover:bg-slate-100"
            }`}
          >
            <i className="ri-history-line text-sm"></i>
            <span>View Trip History</span>
          </button>

          <button
            onClick={handleSOS}
            className="px-4 py-2.5 rounded-xl bg-rose-500/15 hover:bg-rose-500/25 border border-rose-500/30 text-rose-500 font-extrabold text-xs transition-all flex items-center space-x-1 cursor-pointer active:scale-95 shrink-0"
          >
            <i className="ri-alarm-warning-line text-sm"></i>
            <span>SOS</span>
          </button>
        </div>
      </div>

      <RideHistoryModal
        isOpen={isHistoryOpen}
        onClose={() => setIsHistoryOpen(false)}
        userType="captain"
      />
    </div>
  );
};

export default CaptainDetails;
