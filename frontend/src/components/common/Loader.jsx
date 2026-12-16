import { createPortal } from 'react-dom';
import KubikLogoIcon from './KubikLogoIcon';
import { MapPin } from "lucide-react";

const Loader = ({ message }) => {
  return createPortal(
    <div className="day-loader fixed inset-0 z-[9999] flex flex-col items-center justify-center h-full w-full bg-black/60 dark:bg-[#090A0C]/80 backdrop-blur-md transition-all">
      {/* Sleek Minimal Taxi Amber Spinner Container */}
      <div className="relative w-20 h-20 mb-4 flex items-center justify-center">
        {/* Outer Pulsing Amber Ring */}
        <div className="absolute inset-0 rounded-full bg-amber-500/15 animate-ping" />
        
        {/* Outer Rotating Gradient Arc */}
        <div className="absolute inset-0 rounded-full border-3 border-transparent border-t-amber-500 border-r-amber-400 animate-spin" />
        
        {/* Inner Counter-Rotating Arc */}
        <div className="absolute inset-2 rounded-full border-3 border-transparent border-b-yellow-400 border-l-amber-500 animate-[spin_1.5s_linear_infinite_reverse]" />
        
        {/* Center Glowing Brand Icon */}
        <div className="w-10 h-10 rounded-2xl bg-amber-500/15 border border-amber-500/40 backdrop-blur-md flex items-center justify-center text-amber-400 shadow-lg shadow-amber-500/20">
          <KubikLogoIcon size={20} />
        </div>
      </div>

      {message && (
        <div className="px-5 py-2 rounded-full bg-black/60 dark:bg-zinc-900/90 border border-amber-500/30 backdrop-blur-xl shadow-lg">
          <p className="text-center text-xs font-bold tracking-wide text-zinc-100 flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-amber-400 animate-pulse"></span>
            {message}
          </p>
        </div>
      )}
    </div>,
    document.body
  );
};

export const MapLoader = ({ message }) => {
  return (
    <div className="day-loader absolute inset-0 z-30 flex flex-col items-center justify-center bg-black/50 dark:bg-[#090A0C]/70 backdrop-blur-md">
      <div className="relative w-14 h-14 mb-2 flex items-center justify-center">
        <div className="absolute inset-0 rounded-full border-3 border-transparent border-t-amber-500 border-r-amber-400 animate-spin" />
        <div className="w-8 h-8 rounded-xl bg-amber-500/15 border border-amber-500/40 flex items-center justify-center text-amber-400 shadow-md">
          <MapPin className="animate-bounce" size={14} />
        </div>
      </div>
      {message && (
        <p className="text-center text-amber-400 text-xs font-extrabold tracking-wider uppercase mt-1">{message}</p>
      )}
    </div>
  );
};

export default Loader;

