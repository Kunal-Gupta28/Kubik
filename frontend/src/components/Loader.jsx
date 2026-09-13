import { createPortal } from 'react-dom';

const Loader = ({ message }) => {
  return createPortal(
    <div className="fixed inset-0 z-[9999] flex flex-col items-center justify-center h-full w-full bg-black/60 dark:bg-[#050811]/70 backdrop-blur-md transition-all">
      {/* Holographic Glowing Spinner Container */}
      <div className="relative w-20 h-20 mb-4 flex items-center justify-center">
        {/* Outer Pulsing Emerald Ring */}
        <div className="absolute inset-0 rounded-full bg-[#06C167]/20 animate-ping" />
        
        {/* Outer Rotating Gradient Arc */}
        <div className="absolute inset-0 rounded-full border-4 border-transparent border-t-[#06C167] border-r-emerald-400 animate-spin" />
        
        {/* Inner Counter-Rotating Arc */}
        <div className="absolute inset-2 rounded-full border-4 border-transparent border-b-[#06C167] border-l-teal-300 animate-[spin_1.5s_linear_infinite_reverse]" />
        
        {/* Center Glowing Logo Icon */}
        <div className="w-10 h-10 rounded-xl bg-[#06C167]/15 border border-[#06C167]/40 backdrop-blur-md flex items-center justify-center text-[#06C167] shadow-lg shadow-[#06C167]/30">
          <i className="ri-steering-2-fill text-xl animate-pulse"></i>
        </div>
      </div>

      {message && (
        <div className="px-5 py-2 rounded-full bg-black/40 dark:bg-white/5 border border-white/10 backdrop-blur-lg">
          <p className="text-center text-xs font-bold tracking-wide text-zinc-200 dark:text-zinc-100 flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-[#06C167] animate-pulse"></span>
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
    <div className="absolute inset-0 z-30 flex flex-col items-center justify-center bg-black/40 dark:bg-[#0B0F17]/50 backdrop-blur-sm">
      <div className="relative w-14 h-14 mb-2 flex items-center justify-center">
        <div className="absolute inset-0 rounded-full border-3 border-transparent border-t-[#06C167] border-r-emerald-400 animate-spin" />
        <div className="w-8 h-8 rounded-lg bg-[#06C167]/20 border border-[#06C167]/40 flex items-center justify-center text-[#06C167]">
          <i className="ri-[#06C167] ri-map-pin-2-fill text-sm animate-bounce"></i>
        </div>
      </div>
      {message && (
        <p className="text-center text-[#06C167] text-xs font-bold tracking-wide uppercase">{message}</p>
      )}
    </div>
  );
};

export default Loader;
