import { useState, useRef, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { useTheme } from "../../context/ThemeContext";
import { useUserContext } from "../../context/UserContext";
import { useCaptainContext } from "../../context/CaptainContext";
import KubikLogoIcon from "../common/KubikLogoIcon";
import Avatar from "../ui/Avatar";

import { logout } from "../../lib/api";
import RideHistoryModal from "../ride/RideHistoryModal";
import { History, LogOut, Moon, Sun, User } from "lucide-react";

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

  const handleLogout = async () => {
    if (!(await logout(userType))) return;
    navigate(userType === "user" ? "/users/login" : "/captains/login");
  };

  const handleProfileClick = () => {
    setIsMenuOpen(false);
    navigate(userType === "user" ? "/users/profile" : "/captains/profile");
  };

  const menuItem = "w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm cursor-pointer hover:bg-neutral-100 dark:hover:bg-neutral-800";
  const iconButton = "w-10 h-10 rounded-full flex items-center justify-center text-lg cursor-pointer hover:bg-neutral-100 dark:hover:bg-neutral-900";

  return (
    <>
      <div className="w-full px-5 py-3 flex items-center justify-between border-b border-neutral-200 dark:border-neutral-800 relative z-40">
        <button type="button" onClick={() => navigate("/")} className="flex items-center gap-2 cursor-pointer">
          <KubikLogoIcon size={28} />
          <span className="text-lg font-semibold tracking-tight">Kubik</span>
        </button>

        <div className="flex items-center gap-1">
          <button type="button" onClick={() => setIsHistoryOpen(true)} title="Ride history" className={iconButton}>
            <History size={18} />
          </button>
          <button
            type="button"
            onClick={toggleTheme}
            title={isDarkMode ? "Switch to light mode" : "Switch to dark mode"}
            className={iconButton}
          >
            {isDarkMode ? <Sun size={16} /> : <Moon size={16} />}
          </button>

          <div className="relative ml-1">
            <button
              type="button"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              aria-label="Account menu"
              className="sidebar-avatar-btn flex rounded-full cursor-pointer"
            >
              <Avatar src={profileImage} name={firstName} size="sm" />
            </button>

            {isMenuOpen && (
              <div
                ref={menuRef}
                className="kb-raised absolute right-0 top-11 w-60 rounded-xl p-2 z-50 bg-white dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-800"
              >
                <div className="px-3 py-2 mb-1 border-b border-neutral-200 dark:border-neutral-800">
                  <p className="text-sm font-semibold truncate">
                    {firstName} {lastName}
                  </p>
                  <p className="text-xs text-neutral-500 truncate">
                    {email || (userType === "user" ? "Rider account" : "Captain account")}
                  </p>
                </div>
                <button type="button" onClick={handleProfileClick} className={menuItem}>
                  <User size={18} /> Profile
                </button>
                <button type="button" onClick={handleLogout} className={`${menuItem} text-red-600 dark:text-red-400`}>
                  <LogOut size={18} /> Log out
                </button>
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
