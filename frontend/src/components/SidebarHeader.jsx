import { useState, useRef, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { useTheme } from "../context/ThemeContext";
import { useUserContext } from "../context/UserContext";
import { useCaptainContext } from "../context/CaptainContext";
import KubikLogoIcon from "./KubikLogoIcon";

const SidebarHeader = ({ userType = "user" }) => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const menuRef = useRef(null);
  const navigate = useNavigate();
  const { isDarkMode, toggleTheme } = useTheme();
  const { user } = useUserContext();
  const { captain } = useCaptainContext();

  const currentUser = userType === "user" ? user : captain;
  const profileImage = currentUser?.image;
  const firstName = currentUser?.fullname?.firstname || (userType === "user" ? "User" : "Captain");
  const lastName = currentUser?.fullname?.lastname || "";
  const email = currentUser?.email || "";

  // Close menu when clicking outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (menuRef.current && !menuRef.current.contains(event.target) && !event.target.closest('.sidebar-avatar-btn')) {
        setIsMenuOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const handleLogout = () => {
    localStorage.removeItem("token");
    navigate(userType === "user" ? "/users/login" : "/captains/login");
  };

  const handleProfileClick = () => {
    setIsMenuOpen(false);
    navigate(userType === "user" ? "/users/profile" : "/captains/profile");
  };

  return (
    <div className="w-full px-5 py-4 flex items-center justify-between border-b border-slate-200/80 dark:border-white/10 bg-white/90 dark:bg-[#0E131F]/90 backdrop-blur-xl transition-colors duration-300 relative z-40">
      {/* Brand Logo & Name */}
      <div 
        onClick={() => navigate("/")}
        className="flex items-center space-x-3 cursor-pointer group"
      >
        <div className="p-2 rounded-xl bg-[#06C167]/10 border border-[#06C167]/30 text-[#06C167] shadow-sm group-hover:scale-105 transition-transform duration-300">
          <KubikLogoIcon size={24} />
        </div>
        <div className="flex flex-col">
          <span className="font-black text-xl tracking-tight text-slate-900 dark:text-white leading-none">
            Kubik
          </span>
          <span className="text-[9px] font-bold text-[#06C167] uppercase tracking-widest leading-none mt-0.5">
            Urban Mobility
          </span>
        </div>
      </div>

      {/* Right Controls: Theme Toggle & Profile Menu */}
      <div className="flex items-center space-x-2 relative">
        {/* Dark / Light Mode Button */}
        <button
          onClick={toggleTheme}
          title={isDarkMode ? "Switch to Light Mode" : "Switch to Dark Mode"}
          className="p-2 rounded-xl bg-slate-100 dark:bg-zinc-800/80 hover:bg-slate-200 dark:hover:bg-zinc-700 text-slate-700 dark:text-zinc-200 transition-all duration-200 border border-slate-200/60 dark:border-white/10 active:scale-95"
        >
          {isDarkMode ? (
            <i className="ri-sun-line text-lg text-amber-400"></i>
          ) : (
            <i className="ri-moon-clear-line text-lg text-slate-700"></i>
          )}
        </button>

        {/* Profile Avatar Button */}
        <button
          onClick={() => setIsMenuOpen(!isMenuOpen)}
          className="sidebar-avatar-btn flex items-center space-x-2 p-1.5 rounded-xl bg-slate-100 dark:bg-zinc-800/80 hover:bg-slate-200 dark:hover:bg-zinc-700 transition-all duration-200 border border-slate-200/60 dark:border-white/10 active:scale-95"
        >
          {profileImage ? (
            <img
              src={profileImage}
              alt="Profile"
              className="w-7 h-7 rounded-lg object-cover border border-[#06C167]/50"
            />
          ) : (
            <div className="w-7 h-7 rounded-lg bg-emerald-500/20 text-[#06C167] font-bold flex items-center justify-center text-xs">
              {firstName.charAt(0).toUpperCase()}
            </div>
          )}
          <i className={`ri-arrow-down-s-line text-slate-500 dark:text-zinc-400 transition-transform duration-300 ${isMenuOpen ? "rotate-180" : ""}`}></i>
        </button>

        {/* Dropdown Menu */}
        {isMenuOpen && (
          <div
            ref={menuRef}
            className="absolute right-0 top-12 w-64 rounded-2xl bg-white dark:bg-[#121826] border border-slate-200 dark:border-white/10 shadow-2xl p-3 z-50 animate-in fade-in slide-in-from-top-2 duration-200"
          >
            {/* User Info Header */}
            <div className="p-2.5 rounded-xl bg-slate-50 dark:bg-zinc-800/50 mb-2 border border-slate-100 dark:border-white/5 flex items-center space-x-3">
              {profileImage ? (
                <img
                  src={profileImage}
                  alt="Profile"
                  className="w-10 h-10 rounded-xl object-cover border border-[#06C167]"
                />
              ) : (
                <div className="w-10 h-10 rounded-xl bg-[#06C167]/20 text-[#06C167] font-bold flex items-center justify-center text-base">
                  {firstName.charAt(0).toUpperCase()}
                </div>
              )}
              <div className="flex flex-col min-w-0">
                <span className="font-bold text-sm text-slate-900 dark:text-white truncate">
                  {firstName} {lastName}
                </span>
                <span className="text-xs text-slate-500 dark:text-zinc-400 truncate">
                  {email || (userType === "user" ? "Rider Account" : "Captain Driver")}
                </span>
              </div>
            </div>

            {/* Menu Links */}
            <div className="space-y-1">
              <button
                onClick={handleProfileClick}
                className="w-full flex items-center space-x-2.5 px-3 py-2 rounded-xl text-sm font-medium text-slate-700 dark:text-zinc-200 hover:bg-slate-100 dark:hover:bg-zinc-800 transition-colors"
              >
                <i className="ri-user-3-line text-[#06C167]"></i>
                <span>Profile & Settings</span>
              </button>

              <button
                onClick={toggleTheme}
                className="w-full flex items-center justify-between px-3 py-2 rounded-xl text-sm font-medium text-slate-700 dark:text-zinc-200 hover:bg-slate-100 dark:hover:bg-zinc-800 transition-colors"
              >
                <div className="flex items-center space-x-2.5">
                  <i className={isDarkMode ? "ri-sun-line text-amber-400" : "ri-moon-clear-line text-indigo-400"}></i>
                  <span>Appearance</span>
                </div>
                <span className="text-xs px-2 py-0.5 rounded-full bg-slate-200 dark:bg-zinc-700 text-slate-600 dark:text-zinc-300 font-semibold">
                  {isDarkMode ? "Dark" : "Light"}
                </span>
              </button>

              <hr className="my-1.5 border-slate-100 dark:border-zinc-800" />

              <button
                onClick={handleLogout}
                className="w-full flex items-center space-x-2.5 px-3 py-2 rounded-xl text-sm font-medium text-rose-600 dark:text-rose-400 hover:bg-rose-50 dark:hover:bg-rose-500/10 transition-colors"
              >
                <i className="ri-logout-box-r-line"></i>
                <span>Log Out</span>
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default SidebarHeader;
