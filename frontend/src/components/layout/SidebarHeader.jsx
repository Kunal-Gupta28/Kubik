import { useState, useRef, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { useTheme } from "../../context/ThemeContext";
import { useUserContext } from "../../context/UserContext";
import { useCaptainContext } from "../../context/CaptainContext";
import KubikLogoIcon from "../common/KubikLogoIcon";

import RideHistoryModal from "../ride/RideHistoryModal";

const SidebarHeader = ({ userType = "user" }) => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isHistoryOpen, setIsHistoryOpen] = useState(false);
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
    <>
      {/* Unified Left Sidebar Header Bar */}
      <div className="w-full px-3.5 sm:px-5 py-3 flex items-center justify-between border-b border-slate-200/80 dark:border-zinc-800/80 bg-white/95 dark:bg-[#0E131F]/95 backdrop-blur-2xl transition-colors duration-300 relative z-40 shadow-xs">
        {/* Brand Logo & Title */}
        <div 
          onClick={() => navigate("/")}
          className="flex items-center space-x-2.5 cursor-pointer group shrink-0"
        >
          <div className="p-2 rounded-xl bg-amber-400/15 border border-amber-400/30 text-amber-400 shadow-xs group-hover:scale-105 transition-transform duration-300">
            <KubikLogoIcon size={20} />
          </div>
          <div className="flex flex-col">
            <span className="font-black text-lg tracking-tight text-slate-900 dark:text-white leading-none">
              Kubik
            </span>
            <span className="text-[8px] font-extrabold text-amber-500 dark:text-amber-400 uppercase tracking-widest leading-none mt-0.5">
              Urban Mobility
            </span>
          </div>
        </div>

        {/* Right Action Bar Controls */}
        <div className="flex items-center space-x-1.5">
          {/* Quick Ride History Button */}
          <button
            onClick={() => setIsHistoryOpen(true)}
            title="View Ride History & Receipts"
            className="px-2.5 py-1.5 rounded-xl bg-slate-100 dark:bg-zinc-800/90 hover:bg-amber-400 hover:text-black dark:hover:bg-amber-400 dark:hover:text-black text-amber-500 dark:text-amber-400 font-extrabold transition-all duration-200 border border-slate-200/80 dark:border-zinc-700/80 active:scale-95 flex items-center space-x-1 text-xs shadow-xs cursor-pointer"
          >
            <i className="ri-history-line text-sm"></i>
            <span className="hidden sm:inline">History</span>
          </button>

          {/* Dark / Light Mode Button */}
          <button
            onClick={toggleTheme}
            title={isDarkMode ? "Switch to Light Mode" : "Switch to Dark Mode"}
            className="p-1.5 px-2 rounded-xl bg-slate-100 dark:bg-zinc-800/90 hover:bg-slate-200 dark:hover:bg-zinc-700 text-slate-700 dark:text-zinc-200 transition-all duration-200 border border-slate-200/80 dark:border-zinc-700/80 active:scale-95 cursor-pointer"
          >
            {isDarkMode ? (
              <i className="ri-sun-line text-base text-amber-400"></i>
            ) : (
              <i className="ri-moon-clear-line text-base text-slate-700"></i>
            )}
          </button>

          {/* Profile Avatar Button & Dropdown */}
          <div className="relative">
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="sidebar-avatar-btn flex items-center space-x-1 p-1 rounded-xl bg-slate-100 dark:bg-zinc-800/90 hover:bg-slate-200 dark:hover:bg-zinc-700 transition-all duration-200 border border-slate-200/80 dark:border-zinc-700/80 active:scale-95 cursor-pointer"
            >
              {profileImage ? (
                <img
                  src={profileImage}
                  alt="Profile"
                  className="w-7 h-7 rounded-lg object-cover border border-amber-400/50"
                />
              ) : (
                <div className="w-7 h-7 rounded-lg bg-amber-400 text-black font-black flex items-center justify-center text-xs shadow-xs">
                  {firstName.charAt(0).toUpperCase()}
                </div>
              )}
              <i className={`ri-arrow-down-s-line text-slate-500 dark:text-zinc-400 text-sm transition-transform duration-300 ${isMenuOpen ? "rotate-180" : ""}`}></i>
            </button>

            {/* Dropdown Menu */}
            {isMenuOpen && (
              <div
                ref={menuRef}
                className="absolute right-0 top-11 w-60 rounded-2xl bg-white dark:bg-[#121826] border border-slate-200 dark:border-zinc-800 shadow-2xl p-2.5 z-50 animate-in fade-in slide-in-from-top-2 duration-200"
              >
                {/* User Info Header */}
                <div className="p-2.5 rounded-xl bg-slate-50 dark:bg-zinc-800/60 mb-2 border border-slate-100 dark:border-zinc-700/50 flex items-center space-x-3">
                  {profileImage ? (
                    <img
                      src={profileImage}
                      alt="Profile"
                      className="w-9 h-9 rounded-xl object-cover border border-amber-400"
                    />
                  ) : (
                    <div className="w-9 h-9 rounded-xl bg-amber-400 text-black font-black flex items-center justify-center text-sm shadow-xs">
                      {firstName.charAt(0).toUpperCase()}
                    </div>
                  )}
                  <div className="flex flex-col min-w-0">
                    <span className="font-bold text-xs text-slate-900 dark:text-white truncate">
                      {firstName} {lastName}
                    </span>
                    <span className="text-[10px] text-slate-500 dark:text-zinc-400 truncate">
                      {email || (userType === "user" ? "Rider Account" : "Captain Driver")}
                    </span>
                  </div>
                </div>

                {/* Menu Links */}
                <div className="space-y-0.5">
                  <button
                    onClick={() => {
                      setIsMenuOpen(false);
                      setIsHistoryOpen(true);
                    }}
                    className="w-full flex items-center space-x-2 px-2.5 py-1.5 rounded-xl text-xs font-semibold text-slate-700 dark:text-zinc-200 hover:bg-slate-100 dark:hover:bg-zinc-800 transition-colors cursor-pointer"
                  >
                    <i className="ri-history-line text-amber-400 text-sm"></i>
                    <span>Ride History & Receipts</span>
                  </button>

                  <button
                    onClick={handleProfileClick}
                    className="w-full flex items-center space-x-2 px-2.5 py-1.5 rounded-xl text-xs font-semibold text-slate-700 dark:text-zinc-200 hover:bg-slate-100 dark:hover:bg-zinc-800 transition-colors cursor-pointer"
                  >
                    <i className="ri-user-3-line text-amber-400 text-sm"></i>
                    <span>Profile & Settings</span>
                  </button>

                  <button
                    onClick={toggleTheme}
                    className="w-full flex items-center justify-between px-2.5 py-1.5 rounded-xl text-xs font-semibold text-slate-700 dark:text-zinc-200 hover:bg-slate-100 dark:hover:bg-zinc-800 transition-colors cursor-pointer"
                  >
                    <div className="flex items-center space-x-2">
                      <i className={isDarkMode ? "ri-sun-line text-amber-400 text-sm" : "ri-moon-clear-line text-indigo-400 text-sm"}></i>
                      <span>Appearance</span>
                    </div>
                    <span className="text-[10px] px-2 py-0.5 rounded-full bg-slate-200 dark:bg-zinc-700 text-slate-600 dark:text-zinc-300 font-bold">
                      {isDarkMode ? "Dark" : "Light"}
                    </span>
                  </button>

                  <hr className="my-1 border-slate-100 dark:border-zinc-800" />

                  <button
                    onClick={handleLogout}
                    className="w-full flex items-center space-x-2 px-2.5 py-1.5 rounded-xl text-xs font-semibold text-rose-600 dark:text-rose-400 hover:bg-rose-50 dark:hover:bg-rose-500/10 transition-colors cursor-pointer"
                  >
                    <i className="ri-logout-box-r-line text-sm"></i>
                    <span>Log Out</span>
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Ride History Modal Component */}
      <RideHistoryModal
        isOpen={isHistoryOpen}
        onClose={() => setIsHistoryOpen(false)}
        userType={userType}
      />
    </>
  );
};

export default SidebarHeader;
