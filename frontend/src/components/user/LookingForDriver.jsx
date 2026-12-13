import { useLayoutEffect, useRef } from "react";
import gsap from "gsap";
import { useRideContext } from "../../context/RideContext";

const LookingForDriver = ({ setVehicleFound, setConfirmRidePanel }) => {
  const { vehicleInfo } = useRideContext();
  const containerRef = useRef(null);
  const progressBarRef = useRef(null);

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      if (containerRef.current) {
        gsap.from(containerRef.current, {
          opacity: 0,
          y: 20,
          duration: 0.5,
          ease: "power3.out",
        });
      }

      if (progressBarRef.current) {
        gsap.to(progressBarRef.current, {
          width: "100%",
          duration: 4,
          repeat: -1,
          ease: "power1.inOut",
        });
      }
    }, containerRef);

    return () => ctx.revert();
  }, []);

  if (!vehicleInfo) {
    return (
      <div className="h-[50vh] w-full bg-[#0d0d12] text-white flex items-center justify-center p-6">
        <p className="text-zinc-400 text-sm font-semibold">Loading ride details...</p>
      </div>
    );
  }

  return (
    <div ref={containerRef} className="w-full bg-white dark:bg-[#0E131F] text-slate-900 dark:text-white p-6 sm:p-8 rounded-t-[2.5rem] sm:rounded-3xl border-t sm:border border-slate-200 dark:border-amber-400/20 backdrop-blur-2xl shadow-2xl">
      <div className="h-full flex flex-col items-center justify-center text-center max-w-md mx-auto">
        
        {/* Holographic Radar Pulse Scanner */}
        <div className="relative w-44 h-44 mb-6 flex items-center justify-center">
          {/* Outer Pulsing Wave 1 */}
          <div className="absolute w-44 h-44 rounded-full bg-amber-500/15 animate-[ping_2.5s_cubic-bezier(0,0,0.2,1)_infinite] pointer-events-none" />
          {/* Outer Pulsing Wave 2 */}
          <div className="absolute w-36 h-36 rounded-full bg-amber-500/20 animate-[ping_2s_cubic-bezier(0,0,0.2,1)_infinite_0.5s] pointer-events-none" />
          
          {/* Rotating Radar Sweep Line */}
          <div className="absolute inset-2 rounded-full border border-amber-500/30 bg-gradient-to-tr from-amber-500/15 via-transparent to-transparent animate-spin duration-3000 pointer-events-none" />

          {/* Center Glowing Card with Vehicle */}
          <div className="relative z-10 w-28 h-28 p-3 rounded-3xl bg-zinc-950/90 border border-amber-500/50 backdrop-blur-2xl shadow-2xl shadow-amber-500/25 flex flex-col items-center justify-center group hover:scale-105 transition-transform">
            <img
              src={vehicleInfo.image || "/images/UberSelect-White.webp"}
              alt={vehicleInfo.vehicleType || "Vehicle"}
              className="w-full h-16 object-contain drop-shadow-[0_10px_10px_rgba(245,158,11,0.3)] animate-pulse"
            />
            <span className="text-[10px] font-black text-amber-400 uppercase tracking-wider mt-1">
              {vehicleInfo.vehicleType}
            </span>
          </div>
        </div>

        {/* Status Header */}
        <div className="mb-5 space-y-1.5">
          <div className="inline-flex items-center space-x-2 px-3.5 py-1 rounded-full text-xs font-bold bg-amber-500/15 text-amber-400 border border-amber-500/30">
            <span className="w-2 h-2 rounded-full bg-amber-400 animate-ping" />
            <span className="uppercase tracking-widest text-[10px]">Dispatching Request</span>
          </div>
          <h2 className="text-2xl font-black tracking-tight text-white">
            Searching Nearby Captains
          </h2>
          <p className="text-xs text-zinc-400 font-medium max-w-xs mx-auto">
            Connecting with top-rated driver partners in your area...
          </p>
        </div>

        {/* Shimmer Speed Progress Bar */}
        <div className="w-full max-w-xs h-1.5 rounded-full bg-zinc-800 overflow-hidden mb-6 relative">
          <div
            ref={progressBarRef}
            className="h-full bg-gradient-to-r from-amber-500 to-amber-300 rounded-full w-0"
          />
        </div>

        {/* Cancel Button */}
        <button
          onClick={() => {
            setVehicleFound(false);
            setConfirmRidePanel(true);
          }}
          className="w-full max-w-xs py-3.5 px-6 rounded-2xl font-bold text-xs bg-zinc-800/90 hover:bg-zinc-700 text-zinc-300 transition-all border border-zinc-700/60 active:scale-95 cursor-pointer shadow-md btn-interactive"
        >
          Cancel Dispatch Request
        </button>
      </div>
    </div>
  );
};

export default LookingForDriver;
