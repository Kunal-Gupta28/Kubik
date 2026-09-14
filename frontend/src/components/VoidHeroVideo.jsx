import React, { useState } from "react";

const VoidHeroVideo = ({ isDarkMode }) => {
  const [currentImg, setCurrentImg] = useState("/images/kubik.webp");

  return (
    <div
      className={`relative w-full h-[58dvh] rounded-3xl overflow-hidden border shadow-2xl group transition-all duration-500 ${
        isDarkMode
          ? "bg-[#0A0A0C] border-zinc-800/80 shadow-amber-500/10"
          : "bg-zinc-950 border-slate-200 shadow-[0_25px_60px_rgba(15,23,42,0.15)]"
      }`}
    >
      {/* Primary Hero Image Showcase */}
      <img
        src={currentImg}
        onError={() => setCurrentImg("/cat_cab_pickup.jpg")}
        alt="Kubik Urban Mobility"
        className="absolute inset-0 w-full h-full object-cover transition-transform duration-1000 group-hover:scale-105"
      />

      {/* Premium Glassmorphism Ambient Overlays */}
      <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent z-10 pointer-events-none" />
      <div className="absolute inset-0 bg-gradient-to-r from-black/60 via-black/20 to-transparent z-10 pointer-events-none" />

      {/* Image Showcase Badge / Switcher Top Right */}
      <div className="absolute top-5 right-5 z-20 flex items-center space-x-2">
        <button
          onClick={() => setCurrentImg(currentImg === "/images/kubik.webp" ? "/cat_cab_pickup.jpg" : "/images/kubik.webp")}
          className="px-3.5 py-1.5 rounded-full bg-black/60 hover:bg-black/90 text-amber-400 text-xs font-extrabold backdrop-blur-xl border border-amber-500/30 transition-all active:scale-95 flex items-center space-x-1.5 shadow-lg btn-interactive cursor-pointer"
          title="Toggle Hero Image"
        >
          <span className="w-2 h-2 rounded-full bg-amber-400 animate-pulse" />
          <i className="ri-[#0F172A] ri-image-fill"></i>
          <span>{currentImg === "/images/kubik.webp" ? "CITY HERO" : "KITTY CAB"}</span>
        </button>
      </div>

      {/* Foreground Hero Information */}
      <div className="absolute inset-0 flex flex-col justify-end p-8 md:p-12 text-white z-20 pointer-events-none">
        <div className="flex items-center space-x-3 mb-3 pointer-events-auto">
          <span className="px-3.5 py-1 rounded-full bg-amber-500/20 border border-amber-500/40 text-amber-400 text-xs font-bold uppercase tracking-wider backdrop-blur-md flex items-center gap-1.5 shadow-sm">
            <span className="w-1.5 h-1.5 rounded-full bg-amber-400 animate-ping" />
            ⚡ Live GPS Precision
          </span>
          <span className="text-xs text-zinc-200 font-semibold tracking-wide">
            Over 50,000+ City Rides
          </span>
        </div>

        <h3 className="text-3xl sm:text-4xl font-extrabold leading-tight max-w-xl text-white tracking-tight drop-shadow-md">
          Redefining urban transit with <span className="text-amber-400">speed & safety</span>.
        </h3>
      </div>
    </div>
  );
};

export default VoidHeroVideo;
