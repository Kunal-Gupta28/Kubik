import { Link } from "react-router-dom";
import KubikLogoIcon from "./KubikLogoIcon";
import { useTheme } from "../context/ThemeContext";

const AuthLeftHero = () => {
  const { isDarkMode } = useTheme();

  return (
    <div className={`hidden lg:flex w-full min-h-screen p-12 lg:p-16 flex-col justify-between relative overflow-hidden transition-colors duration-300 ${
      isDarkMode 
        ? "bg-[#09090b] border-r border-zinc-800/60 text-white" 
        : "bg-zinc-900 border-r border-zinc-800 text-white"
    }`}>
      {/* Autoplay Video Loop Background */}
      <video
        autoPlay
        loop
        muted
        playsInline
        className="absolute inset-0 w-full h-full object-cover opacity-25 scale-105 pointer-events-none z-0"
      >
        <source
          src="https://assets.mixkit.co/videos/preview/mixkit-yellow-cab-driving-down-a-street-at-night-41549-large.mp4"
          type="video/mp4"
        />
        <source
          src="https://cdn.coverr.co/videos/coverr-yellow-cab-in-new-york-city-5742/1080p.mp4"
          type="video/mp4"
        />
      </video>

      {/* Dark Ambient Overlays */}
      <div className="absolute inset-0 bg-gradient-to-t from-black via-black/80 to-black/40 z-0 pointer-events-none" />
      <div className="absolute -top-24 -left-24 w-96 h-96 bg-amber-500/15 rounded-full blur-3xl pointer-events-none z-0" />
      <div className="absolute -bottom-24 -right-24 w-96 h-96 bg-yellow-500/15 rounded-full blur-3xl pointer-events-none z-0" />

      {/* Brand Header */}
      <div className="relative z-10">
        <Link to="/" className="inline-flex items-center space-x-3 group">
          <div className="p-2.5 rounded-2xl bg-amber-400 text-black font-extrabold shadow-md">
            <KubikLogoIcon size={26} />
          </div>
          <div className="flex flex-col">
            <span className="text-xl font-extrabold tracking-tight text-white leading-tight font-sans">Kubik</span>
            <span className="text-[10px] font-bold tracking-widest text-amber-400 uppercase">Taxi & City Mobility</span>
          </div>
        </Link>
      </div>

      {/* Hero Content */}
      <div className="relative z-10 my-auto max-w-md">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-400/10 text-amber-400 border border-amber-400/20 text-xs font-bold mb-4">
          <i className="ri-taxi-fill"></i> #1 City Taxi Network
        </div>

        <h1 className="text-3xl lg:text-4xl font-extrabold tracking-tight leading-snug mb-4">
          Anywhere, anytime. <br />
          <span className="text-amber-400">Reliable cab rides at your doorstep.</span>
        </h1>

        <p className="text-zinc-400 text-sm leading-relaxed mb-8">
          Instant 24/7 cab requests, upfront transparent pricing, and real-time GPS tracking with verified drivers.
        </p>

        <div className="space-y-3">
          <div className="flex items-center space-x-3 text-xs text-zinc-300 font-medium">
            <div className="w-2 h-2 rounded-full bg-amber-400"></div>
            <span>Doorstep pickup with verified OTP safety check</span>
          </div>
          <div className="flex items-center space-x-3 text-xs text-zinc-300 font-medium">
            <div className="w-2 h-2 rounded-full bg-amber-400"></div>
            <span>Fastest captain dispatch & live route tracking</span>
          </div>
          <div className="flex items-center space-x-3 text-xs text-zinc-300 font-medium">
            <div className="w-2 h-2 rounded-full bg-amber-400"></div>
            <span>Cashless digital payments, UPI & Kubik Cash</span>
          </div>
        </div>
      </div>

      {/* Footer */}
      <div className="relative z-10 text-xs text-zinc-500 font-medium">
        © {new Date().getFullYear()} Kubik Mobility Technologies Inc.
      </div>
    </div>
  );
};

export default AuthLeftHero;


