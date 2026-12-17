import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { useTheme } from "../../context/ThemeContext";
import { ArrowLeft, Camera, LogOut, Mail, Moon, Sun } from "lucide-react";

// Card shell shared by the rider and captain profile pages
const ProfileLayout = ({
  bannerGradient,
  backLabel,
  backTo,
  image,
  initials,
  uploadId,
  onImageUpload,
  name,
  badge,
  email,
  onLogout,
  stats,
  children,
}) => {
  const { isDarkMode, toggleTheme } = useTheme();
  const navigate = useNavigate();

  return (
    <div className="day-profile min-h-screen bg-gray-100 dark:bg-[#0c0c0e] text-gray-900 dark:text-gray-100 transition-colors duration-300 py-6 sm:py-10 px-4 sm:px-6">
      <div className="max-w-3xl mx-auto">
        {/* Main Card */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
          className="bg-white dark:bg-[#16161a] day-panel rounded-3xl shadow-xl border border-gray-200/80 dark:border-zinc-800/80 overflow-hidden"
        >
          {/* Header Banner */}
          <div className={`day-banner relative h-44 sm:h-48 bg-gradient-to-r ${bannerGradient} dark:from-zinc-900 dark:via-zinc-900 dark:to-zinc-950 p-6 flex items-start justify-between border-b border-amber-500/20 dark:border-zinc-800`}>
            <div className="absolute inset-0 opacity-10 dark:opacity-20 pointer-events-none bg-[radial-gradient(#000_1px,transparent_1px)] dark:bg-[radial-gradient(#fff_1px,transparent_1px)] [background-size:16px_16px]"></div>

            <motion.button
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.96 }}
              onClick={() => navigate(backTo)}
              className="relative z-10 flex items-center gap-2 px-4 py-2 rounded-2xl bg-black/80 hover:bg-black text-white text-xs sm:text-sm font-semibold transition-colors shadow-md cursor-pointer"
            >
              <ArrowLeft size={16} />
              <span>{backLabel}</span>
            </motion.button>

            <div className="relative z-10 flex items-center gap-3">
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.94 }}
                onClick={toggleTheme}
                className="p-2.5 rounded-2xl bg-black/80 hover:bg-black text-white transition-colors shadow-md cursor-pointer"
                aria-label="Toggle theme"
              >
                {isDarkMode ? (
                  <Sun className="text-amber-400" size={18} />
                ) : (
                  <Moon className="text-yellow-300" size={18} />
                )}
              </motion.button>
            </div>
          </div>

          <div className="relative px-6 sm:px-8 pb-8">
            <div className="flex flex-col sm:flex-row items-center sm:items-end justify-between gap-4 -mt-16 sm:-mt-16 mb-8 text-center sm:text-left">
              {/* Avatar */}
              <motion.div
                initial={{ scale: 0.88, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ type: "spring", stiffness: 320, damping: 24, delay: 0.08 }}
                className="relative group"
              >
                <div className="w-28 h-28 sm:w-32 sm:h-32 rounded-3xl border-4 border-white dark:border-[#16161a] bg-zinc-900 shadow-xl overflow-hidden flex items-center justify-center ring-4 ring-amber-400/30">
                  {image ? (
                    <img src={image} alt="Profile" className="w-full h-full object-cover" />
                  ) : (
                    <div className="w-full h-full bg-amber-400 text-black font-extrabold text-3xl sm:text-4xl flex items-center justify-center">
                      {initials}
                    </div>
                  )}
                </div>

                <motion.button
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.92 }}
                  onClick={() => document.getElementById(uploadId).click()}
                  className="absolute -bottom-1 -right-1 w-8 h-8 flex items-center justify-center rounded-full bg-amber-400 hover:bg-amber-300 text-black font-bold shadow-md border-2 border-white dark:border-[#16161a] cursor-pointer"
                  title="Upload Photo"
                >
                  <Camera size={14} />
                </motion.button>
                <input
                  type="file"
                  id={uploadId}
                  className="hidden"
                  accept="image/*"
                  onChange={onImageUpload}
                />
              </motion.div>

              {/* Name, badge and email */}
              <div className="flex-1">
                <div className="flex items-center justify-center sm:justify-start gap-2.5 flex-wrap">
                  <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight">{name}</h1>
                  {badge}
                </div>
                <p className="text-sm text-gray-500 dark:text-gray-400 mt-1 flex items-center justify-center sm:justify-start gap-1.5">
                  <Mail className="text-amber-500" size={16} />
                  {email}
                </p>
              </div>

              <motion.button
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.96 }}
                onClick={onLogout}
                className="flex items-center gap-2 px-4 py-2 rounded-2xl bg-red-500/10 hover:bg-red-500/20 text-red-600 dark:text-red-400 border border-red-500/20 text-xs font-bold transition-colors cursor-pointer"
              >
                <LogOut size={16} />
                Sign Out
              </motion.button>
            </div>

            {/* Quick metrics */}
            <div className="grid grid-cols-3 gap-3 mb-8">{stats}</div>

            {/* Detail cards */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">{children}</div>
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default ProfileLayout;
