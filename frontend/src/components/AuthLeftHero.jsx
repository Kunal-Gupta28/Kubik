import { useState, useContext } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import axios from "axios";
import KubikLogoIcon from "./KubikLogoIcon";
import { useTheme } from "../context/ThemeContext";
import { useUserContext } from "../context/UserContext";
import { CaptainDataContext } from "../context/CaptainContext";

const AuthLeftHero = ({ role, onDemoLogin, onFillDemo }) => {
  const { isDarkMode } = useTheme();
  const location = useLocation();
  const navigate = useNavigate();

  const { setUser } = useUserContext();
  const { setCaptain } = useContext(CaptainDataContext);

  const [demoLoading, setDemoLoading] = useState(false);

  // Auto detect role if not explicitly passed
  const isCaptain = role === "captain" || location.pathname.includes("captain");

  const handleInstantDemoLogin = async () => {
    if (onDemoLogin) {
      onDemoLogin();
      return;
    }

    setDemoLoading(true);

    try {
      if (isCaptain) {
        const response = await axios.post(
          `${import.meta.env.VITE_BASE_URL}/captains/login`,
          { email: "demo.captain@kubik.com", password: "password123" }
        );
        if (response.status === 200) {
          setCaptain(response.data.captain);
          localStorage.setItem("token", response.data.token);
          navigate("/captains/home");
        }
      } else {
        const response = await axios.post(
          `${import.meta.env.VITE_BASE_URL}/users/login`,
          { email: "demo.rider@kubik.com", password: "password123" }
        );
        if (response.status === 200) {
          setUser(response.data.user);
          localStorage.setItem("token", response.data.token);
          navigate("/home");
        }
      }
    } catch (error) {
      console.error("Demo login failed from left hero:", error);
    } finally {
      setDemoLoading(false);
    }
  };

  return (
    <div className={`hidden lg:flex w-full min-h-screen p-10 lg:p-14 flex-col justify-between relative overflow-hidden transition-colors duration-300 ${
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
            <span className="text-[10px] font-bold tracking-widest text-amber-400 uppercase">
              {isCaptain ? "Captain Partner Portal" : "Taxi & City Mobility"}
            </span>
          </div>
        </Link>
      </div>

      {/* Hero Content - Dynamic based on Role */}
      <div className="relative z-10 my-auto max-w-md animate-in fade-in duration-300">
        {isCaptain ? (
          /* Captain / Driver Content */
          <>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-400/15 text-amber-400 border border-amber-400/30 text-xs font-bold mb-4">
              <i className="ri-steering-2-line"></i> #1 Captain Partner Network
            </div>

            <h1 className="text-3xl lg:text-4xl font-extrabold tracking-tight leading-snug mb-3">
              Drive on your terms. <br />
              <span className="text-amber-400">Earn more with daily instant payouts.</span>
            </h1>

            <p className="text-zinc-400 text-xs leading-relaxed mb-6">
              Join thousands of top-rated Captains. Turn your vehicle into a high-earning business with guaranteed instant ride dispatches and 0% hidden commissions.
            </p>

            <div className="space-y-2.5 mb-8">
              <div className="flex items-center space-x-3 text-xs text-zinc-300 font-medium">
                <div className="w-2 h-2 rounded-full bg-amber-400 shrink-0"></div>
                <span>Daily instant bank payouts with transparent fare breakup</span>
              </div>
              <div className="flex items-center space-x-3 text-xs text-zinc-300 font-medium">
                <div className="w-2 h-2 rounded-full bg-amber-400 shrink-0"></div>
                <span>High-demand surge zones & maximum daily ride dispatches</span>
              </div>
              <div className="flex items-center space-x-3 text-xs text-zinc-300 font-medium">
                <div className="w-2 h-2 rounded-full bg-amber-400 shrink-0"></div>
                <span>24/7 Captain SOS Emergency Support & In-app Navigation</span>
              </div>
            </div>
          </>
        ) : (
          /* User / Rider Content */
          <>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-400/15 text-amber-400 border border-amber-400/30 text-xs font-bold mb-4">
              <i className="ri-taxi-fill"></i> #1 City Taxi Network
            </div>

            <h1 className="text-3xl lg:text-4xl font-extrabold tracking-tight leading-snug mb-3">
              Anywhere, anytime. <br />
              <span className="text-amber-400">Reliable cab rides at your doorstep.</span>
            </h1>

            <p className="text-zinc-400 text-xs leading-relaxed mb-6">
              Experience seamless urban mobility. Instant 24/7 cab requests, upfront transparent pricing, and real-time GPS tracking with verified drivers.
            </p>

            <div className="space-y-2.5 mb-8">
              <div className="flex items-center space-x-3 text-xs text-zinc-300 font-medium">
                <div className="w-2 h-2 rounded-full bg-amber-400 shrink-0"></div>
                <span>Doorstep pickup with verified OTP safety check</span>
              </div>
              <div className="flex items-center space-x-3 text-xs text-zinc-300 font-medium">
                <div className="w-2 h-2 rounded-full bg-amber-400 shrink-0"></div>
                <span>Fastest captain dispatch & live route tracking</span>
              </div>
              <div className="flex items-center space-x-3 text-xs text-zinc-300 font-medium">
                <div className="w-2 h-2 rounded-full bg-amber-400 shrink-0"></div>
                <span>Cashless digital payments, UPI & Kubik Wallet</span>
              </div>
            </div>
          </>
        )}

        {/* Minimal Ultra-Sleek Recruiter Demo Access Strip */}
        <div className="p-3 rounded-2xl bg-zinc-950/80 border border-amber-400/30 backdrop-blur-xl flex items-center justify-between gap-3 shadow-xl hover:border-amber-400/50 transition-all group">
          <div className="flex items-center space-x-3 min-w-0">
            <div className="w-8 h-8 rounded-xl bg-amber-400/10 border border-amber-400/20 text-amber-400 flex items-center justify-center shrink-0">
              <i className="ri-flashlight-fill text-sm"></i>
            </div>
            <div className="min-w-0">
              <div className="flex items-center space-x-2">
                <span className="text-[11px] font-bold text-zinc-200">Recruiter Demo</span>
                <span className="text-[9px] font-mono px-1.5 py-0.2 rounded bg-zinc-900 text-amber-400 border border-amber-400/20">
                  {isCaptain ? "Captain" : "Rider"}
                </span>
              </div>
              <p className="text-[10px] text-zinc-400 font-mono truncate">
                {isCaptain ? "demo.captain@kubik.com" : "demo.rider@kubik.com"} <span className="text-zinc-600">•</span> password123
              </p>
            </div>
          </div>

          <div className="flex items-center gap-1.5 shrink-0">
            {onFillDemo && (
              <button
                type="button"
                onClick={onFillDemo}
                title="Auto-fill form inputs"
                className="px-2.5 py-1.5 rounded-xl text-[11px] font-semibold text-zinc-400 hover:text-white hover:bg-zinc-800/80 transition-all border border-transparent hover:border-zinc-700 cursor-pointer"
              >
                Auto-Fill
              </button>
            )}
            <button
              type="button"
              onClick={handleInstantDemoLogin}
              disabled={demoLoading}
              className="px-3 py-1.5 rounded-xl text-xs font-extrabold bg-amber-400 hover:bg-amber-300 text-black transition-all flex items-center space-x-1 cursor-pointer shadow-md shadow-amber-400/15 active:scale-95"
            >
              <span>{demoLoading ? "..." : "Demo Login"}</span>
              {!demoLoading && <i className="ri-arrow-right-line text-xs font-bold"></i>}
            </button>
          </div>
        </div>
      </div>

      {/* Footer */}
      <div className="relative z-10 text-xs text-zinc-500 font-medium pt-4">
        © {new Date().getFullYear()} Kubik Mobility Technologies Inc.
      </div>
    </div>
  );
};

export default AuthLeftHero;
