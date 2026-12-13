import { useNavigate } from "react-router-dom";
import DarkModeToggle from "../common/DarkModeToggle";
import KubikLogoIcon from "../common/KubikLogoIcon";
import AuthLeftHero from "./AuthLeftHero";
import RoleSwitcher from "./RoleSwitcher";
import AuthFooterLink from "./AuthFooterLink";
import { useTheme } from "../../context/ThemeContext";
import { subtleText } from "../../lib/theme";
import ErrorBanner from "../common/ErrorBanner";

// Shared page shell for every login / signup screen
const AuthLayout = ({ title, subtitle, role, mode, error, footer, heroProps, children }) => {
  const { isDarkMode } = useTheme();
  const navigate = useNavigate();

  return (
    <div className={`min-h-screen w-full grid grid-cols-1 lg:grid-cols-2 font-sans transition-colors duration-300 relative overflow-x-hidden ${
      isDarkMode ? "bg-[#050507] text-zinc-100" : "bg-[#F8FAFC] text-zinc-900"
    }`}>
      {/* Top Floating Bar */}
      <div className="absolute top-5 left-5 right-5 z-50 flex items-center justify-between pointer-events-none">
        <button
          onClick={() => navigate("/")}
          className={`pointer-events-auto px-3.5 py-1.5 rounded-xl border backdrop-blur-md transition-all flex items-center space-x-2 text-xs font-bold hover:scale-105 active:scale-95 shadow-sm ${
            isDarkMode
              ? "bg-zinc-900/90 border-zinc-800 text-zinc-200 hover:text-white"
              : "bg-white/90 border-slate-200 text-slate-700 hover:text-slate-900"
          }`}
        >
          <i className="ri-arrow-left-line text-sm text-amber-500"></i>
          <span>Home</span>
        </button>

        <div className="pointer-events-auto">
          <DarkModeToggle />
        </div>
      </div>

      {/* Left Hero */}
      <AuthLeftHero {...heroProps} />

      {/* Right Content Area */}
      <div className="w-full min-h-screen flex flex-col justify-center items-center p-4 sm:p-8 lg:p-12 relative z-10 overflow-y-auto">
        <div className="w-full max-w-md my-auto py-6">
          {/* Card Wrapper */}
          <div className={`w-full rounded-3xl p-6 sm:p-8 border transition-all ${
            isDarkMode
              ? "bg-[#0d0d12]/90 border-zinc-800/80 backdrop-blur-xl shadow-2xl"
              : "bg-white border-slate-200/90 shadow-[0_20px_60px_rgba(15,23,42,0.12)]"
          }`}>
            {/* Header Branding */}
            <div className="text-center mb-6">
              <div className="inline-flex justify-center p-3 rounded-2xl bg-amber-400 text-black font-extrabold shadow-md mb-3">
                <KubikLogoIcon size={28} />
              </div>
              <h1 className="text-2xl font-extrabold tracking-tight mb-1">{title}</h1>
              <p className={`text-xs ${subtleText(isDarkMode)}`}>
                {subtitle}
              </p>
            </div>

            <RoleSwitcher role={role} mode={mode} />

            {/* Error Banner */}
            {error && (
              <ErrorBanner message={error} className="mb-4 px-3.5 py-2.5 border-red-500/20 text-xs font-medium" iconClassName="ri-error-warning-line text-base shrink-0" />
            )}

            {children}

            <AuthFooterLink {...footer} />
          </div>
        </div>
      </div>
    </div>
  );
};

export default AuthLayout;
