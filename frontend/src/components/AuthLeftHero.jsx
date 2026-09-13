import { Link } from "react-router-dom";
import KubikLogoIcon from "./KubikLogoIcon";
import { useTheme } from "../context/ThemeContext";

const AuthLeftHero = () => {
  const { isDarkMode } = useTheme();

  return (
    <div className={`hidden lg:flex w-full min-h-screen p-12 lg:p-16 flex-col justify-between relative overflow-hidden border-r transition-colors duration-500 ${
      isDarkMode 
        ? "bg-gradient-to-br from-[#0B0F19] via-[#050505] to-[#06150D] border-zinc-800 text-white" 
        : "bg-gradient-to-br from-[#0F172A] via-[#1E293B] to-[#0A2E20] border-slate-200 text-white"
    }`}>
      {/* Subtle Tech Grid Overlay */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff08_1px,transparent_1px),linear-gradient(to_bottom,#ffffff08_1px,transparent_1px)] bg-[size:32px_32px] pointer-events-none" />

      {/* Ambient Radial Blur Glowing Background Accents */}
      <div className="absolute -top-32 -left-32 w-[30rem] h-[30rem] bg-[#06C167]/20 rounded-full blur-[100px] pointer-events-none" />
      <div className="absolute -bottom-32 -right-32 w-[30rem] h-[30rem] bg-indigo-600/15 rounded-full blur-[100px] pointer-events-none" />

      {/* Brand Header */}
      <div className="relative z-10">
        <Link to="/" className="inline-flex items-center space-x-3 group">
          <div className="p-2.5 rounded-2xl bg-white/10 backdrop-blur-md border border-white/20 shadow-xl group-hover:scale-105 transition-transform duration-300">
            <KubikLogoIcon size={34} />
          </div>
          <div className="flex flex-col">
            <span className="text-2xl font-black tracking-tight text-white leading-tight font-sans">Kubik</span>
            <span className="text-[10px] font-bold tracking-widest text-[#06C167] uppercase">Urban Mobility</span>
          </div>
        </Link>
      </div>

      {/* Hero Content */}
      <div className="relative z-10 my-auto py-8 max-w-xl">
        <div className="inline-flex items-center space-x-2 px-3.5 py-1.5 rounded-full text-xs font-extrabold uppercase tracking-wider mb-6 bg-[#06C167]/15 border border-[#06C167]/40 text-[#06C167] backdrop-blur-xl shadow-inner">
          <span className="w-2 h-2 rounded-full bg-[#06C167] animate-ping" />
          <span>Next-Gen Urban Transit Platform</span>
        </div>

        <h1 className="text-4xl lg:text-5xl font-black tracking-tight leading-[1.15] mb-6">
          Move fast. <br />
          <span className="bg-gradient-to-r from-[#06C167] via-emerald-300 to-teal-400 bg-clip-text text-transparent">
            Ride in total luxury.
          </span>
        </h1>

        <p className="text-slate-300 text-base leading-relaxed mb-8 font-medium">
          Experience instant 24/7 dispatch with guaranteed upfront pricing, live GPS precision, verified OTP security, and top-rated captain partners.
        </p>

        {/* Feature Grid Pills */}
        <div className="grid grid-cols-2 gap-4 mb-8">
          <div className="p-4 rounded-2xl bg-white/[0.06] border border-white/10 backdrop-blur-xl hover:bg-white/[0.09] transition-all group">
            <div className="w-10 h-10 rounded-xl bg-[#06C167]/20 flex items-center justify-center text-[#06C167] mb-3 group-hover:scale-110 transition-transform">
              <i className="ri-flashlight-line text-xl"></i>
            </div>
            <div className="font-extrabold text-sm text-white mb-0.5">Sub-3 Min ETA</div>
            <div className="text-xs text-slate-400">Fastest urban pickup network</div>
          </div>

          <div className="p-4 rounded-2xl bg-white/[0.06] border border-white/10 backdrop-blur-xl hover:bg-white/[0.09] transition-all group">
            <div className="w-10 h-10 rounded-xl bg-indigo-500/20 flex items-center justify-center text-indigo-400 mb-3 group-hover:scale-110 transition-transform">
              <i className="ri-shield-keyhole-line text-xl"></i>
            </div>
            <div className="font-extrabold text-sm text-white mb-0.5">OTP SafeRide™</div>
            <div className="text-xs text-slate-400">Verified driver trip start</div>
          </div>
        </div>

        {/* Live Fleet Stats Bar */}
        <div className="p-4 rounded-2xl bg-gradient-to-r from-white/10 to-white/5 border border-white/10 backdrop-blur-xl flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <div className="w-3 h-3 rounded-full bg-[#06C167] animate-pulse" />
            <div>
              <div className="text-xs font-bold text-slate-300">Live Active Fleet</div>
              <div className="text-sm font-black text-white">1,480+ Captains Online</div>
            </div>
          </div>
          <div className="text-right">
            <div className="text-xs font-bold text-slate-300">Satisfaction</div>
            <div className="text-sm font-black text-[#06C167] flex items-center justify-end space-x-1">
              <i className="ri-star-fill text-amber-400 text-xs"></i>
              <span>4.98 / 5.0</span>
            </div>
          </div>
        </div>
      </div>

      {/* Footer info */}
      <div className="relative z-10 pt-6 border-t border-white/10 flex items-center justify-between text-xs text-slate-400">
        <span className="flex items-center space-x-2">
          <span className="w-2 h-2 rounded-full bg-[#06C167]"></span>
          <span>Kubik Mobility Network</span>
        </span>
        <span className="text-slate-300 font-bold">🔒 256-Bit SSL Encrypted Security</span>
      </div>
    </div>
  );
};

export default AuthLeftHero;
