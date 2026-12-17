import { useState, useRef, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";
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

  const menuItem = "w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium cursor-pointer hover:bg-neutral-100 dark:hover:bg-neutral-800/80 transition-colors";
  const iconButton = "w-9 h-9 rounded-xl flex items-center justify-center text-neutral-600 dark:text-neutral-300 cursor-pointer hover:bg-neutral-100 dark:hover:bg-neutral-900 transition-colors";

  return (
    <>
      <div className="w-full px-5 py-3.5 flex items-center justify-between border-b border-neutral-200/80 dark:border-neutral-800/80 bg-white/80 dark:bg-neutral-950/80 backdrop-blur-xl relative z-40">
        <motion.button
          type="button"
          onClick={() => navigate("/")}
          whileTap={{ scale: 0.97 }}
          className="flex items-center gap-2.5 cursor-pointer"
        >
          <KubikLogoIcon size={28} />
          <span className="text-lg font-bold tracking-tight">Kubik</span>
        </motion.button>

        <div className="flex items-center gap-1.5">
          <motion.button
            type="button"
            onClick={() => setIsHistoryOpen(true)}
            title="Ride history"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.94 }}
            className={iconButton}
          >
            <History size={17} />
          </motion.button>
          <motion.button
            type="button"
            onClick={toggleTheme}
            title={isDarkMode ? "Switch to light mode" : "Switch to dark mode"}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.94 }}
            className={iconButton}
          >
            <AnimatePresence mode="wait" initial={false}>
              <motion.span
                key={isDarkMode ? "sun" : "moon"}
                initial={{ opacity: 0, rotate: -45, scale: 0.7 }}
                animate={{ opacity: 1, rotate: 0, scale: 1 }}
                exit={{ opacity: 0, rotate: 45, scale: 0.7 }}
                transition={{ duration: 0.18 }}
                className="flex items-center justify-center"
              >
                {isDarkMode ? <Sun size={16} className="text-amber-400" /> : <Moon size={16} />}
              </motion.span>
            </AnimatePresence>
          </motion.button>

          <div className="relative ml-1">
            <motion.button
              type="button"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              aria-label="Account menu"
              whileHover={{ scale: 1.04 }}
              whileTap={{ scale: 0.95 }}
              className="sidebar-avatar-btn flex rounded-full cursor-pointer ring-2 ring-transparent hover:ring-amber-400/50 transition-all"
            >
              <Avatar src={profileImage} name={firstName} size="sm" />
            </motion.button>

            <AnimatePresence>
              {isMenuOpen && (
                <motion.div
                  ref={menuRef}
                  initial={{ opacity: 0, y: -8, scale: 0.95 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: -6, scale: 0.96 }}
                  transition={{ type: "spring", stiffness: 420, damping: 28 }}
                  className="kb-raised absolute right-0 top-12 w-60 rounded-2xl p-2 z-50 bg-white/95 dark:bg-neutral-900/95 backdrop-blur-xl border border-neutral-200/80 dark:border-neutral-800 shadow-2xl"
                >
                  <div className="px-3 py-2.5 mb-1 border-b border-neutral-200/80 dark:border-neutral-800">
                    <p className="text-sm font-semibold truncate">
                      {firstName} {lastName}
                    </p>
                    <p className="text-xs text-neutral-500 dark:text-neutral-400 truncate mt-0.5">
                      {email || (userType === "user" ? "Rider account" : "Captain account")}
                    </p>
                  </div>
                  <button type="button" onClick={handleProfileClick} className={menuItem}>
                    <User size={16} /> Profile
                  </button>
                  <button type="button" onClick={handleLogout} className={`${menuItem} text-red-600 dark:text-red-400`}>
                    <LogOut size={16} /> Log out
                  </button>
                </motion.div>
              )}
            </AnimatePresence>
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
