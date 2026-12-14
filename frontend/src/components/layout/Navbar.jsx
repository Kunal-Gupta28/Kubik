import { useState, useRef, useEffect } from "react";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { useTheme } from "../../context/ThemeContext";
import { useNavigate } from "react-router-dom";
import { useUserContext } from "../../context/UserContext";
import { useCaptainContext } from "../../context/CaptainContext";
import { logout } from "../../lib/api";
import KubikLogoIcon from "../common/KubikLogoIcon";

const NavBar = ({userType}) => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const menuRef = useRef(null);
  const menuTl = useRef(null);
  const navigate = useNavigate();
  const { isDarkMode, toggleTheme } = useTheme();
  const { user } = useUserContext();
  const { captain } = useCaptainContext();
  const profileImage = userType === "user" ? user?.image : captain?.image;
  useGSAP(() => {
    menuTl.current = gsap.timeline({ paused: true })
      .fromTo(
        menuRef.current,
        {
          opacity: 0,
          scale: 0.95,
          y: -10,
          pointerEvents: "none",
        },
        {
          opacity: 1,
          scale: 1,
          y: 0,
          pointerEvents: "auto",
          duration: 0.3,
          ease: "power2.out",
        }
      );
  }, []);

  useEffect(() => {
    if (menuTl.current) {
      isMenuOpen ? menuTl.current.play() : menuTl.current.reverse();
    }
  }, [isMenuOpen]);

  // Close menu when clicking outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (menuRef.current && !menuRef.current.contains(event.target) && 
          !event.target.closest('button')) {
        setIsMenuOpen(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleLogout = async () => {
    if (!(await logout(userType))) return;
    navigate(userType==="user" ? "/users/login" : "/captains/login");
  };

  const handleProfileClick = () => {
    setIsMenuOpen(false);
    navigate(userType==="user" ? "/users/profile" : "/captains/profile");
  };

  return (
    <nav className="w-full px-6 py-3.5 flex justify-between items-center z-50 fixed top-0 backdrop-blur-2xl bg-white/80 dark:bg-[#0c0c0e]/90 border-b border-gray-200/50 dark:border-zinc-800/80 shadow-lg transition-colors duration-300">
      <div className="flex items-center space-x-3 cursor-pointer" onClick={() => navigate("/")}>
        <div className="p-2 rounded-xl bg-amber-400 text-black font-extrabold shadow-sm">
          <KubikLogoIcon size={24} />
        </div>
        <div className="flex flex-col">
          <span className="font-black text-xl tracking-tight text-gray-900 dark:text-white leading-none">Kubik</span>
          <span className="text-[9px] font-extrabold text-amber-500 uppercase tracking-widest leading-none mt-0.5">Taxi Mobility</span>
        </div>
      </div>
      
      <div className="relative">
        <button
          onClick={() => setIsMenuOpen(!isMenuOpen)}
          className="p-2.5 rounded-2xl bg-gray-100 dark:bg-white/10 hover:bg-gray-200 dark:hover:bg-white/15 transition-all duration-200 active:scale-95 cursor-pointer border border-transparent dark:border-white/10"
          aria-label="Toggle menu"
        >
          <i className={`ri-${isMenuOpen ? 'close' : 'menu-4'}-line text-xl font-bold text-gray-900 dark:text-white`}></i>
        </button>

        <div
          ref={menuRef}
          className={`absolute right-0 mt-3 w-72 origin-top-right rounded-2xl shadow-2xl backdrop-blur-2xl border bg-white/95 dark:bg-[#16161a]/95 border-gray-200 dark:border-zinc-800 z-50 transform transition-all duration-200 ${
            isMenuOpen ? 'opacity-100 scale-100' : 'opacity-0 scale-95 pointer-events-none'
          }`}
        >
          <div className="p-4 border-b border-gray-200 dark:border-zinc-800/80">
            <button
              onClick={handleProfileClick}
              className="w-full flex items-center gap-3 p-2 hover:bg-gray-100 dark:hover:bg-zinc-800/60 rounded-xl transition-all duration-200 text-left group"
            >
              <div className="w-12 h-12 rounded-2xl bg-amber-400/10 flex items-center justify-center overflow-hidden ring-2 ring-amber-400/40 group-hover:scale-105 transition-transform">
                {(profileImage) ? (
                  <img
                    src={profileImage}
                    className="w-full h-full object-cover"
                    alt="Profile"
                  />
                ) : (
                  <i className="ri-user-3-fill text-xl text-amber-500"></i>
                )}
              </div>
              <div className="flex flex-col items-start min-w-0 flex-1">
                <span className="font-extrabold text-sm text-gray-900 dark:text-white truncate w-full">
                  {user?.fullname?.firstname + " " + (user?.fullname?.lastname || "") || 
                   captain?.fullname?.firstname + " " + (captain?.fullname?.lastname || "") || "Account"}
                </span>
                <span className="text-xs font-semibold text-amber-500 flex items-center space-x-1 mt-0.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-amber-400 animate-pulse" />
                  <span>{user ? 'Verified Rider' : 'Captain Partner'}</span>
                </span>
              </div>
            </button>
          </div>

          <div className="p-2 space-y-1">
            <button
              onClick={() => {
                setIsMenuOpen(false);
                navigate('/architecture');
              }}
              className="w-full flex items-center gap-3 px-4 py-2.5 text-xs font-bold text-gray-700 dark:text-zinc-300 hover:bg-gray-100 dark:hover:bg-zinc-800/60 rounded-xl transition-all duration-200"
            >
              <i className="ri-code-s-slash-line text-lg text-amber-500"></i>
              <span>Tech Architecture</span>
            </button>

            <button
              onClick={() => {
                toggleTheme();
                setIsMenuOpen(false);
              }}
              className="w-full flex items-center gap-3 px-4 py-2.5 text-xs font-bold text-gray-700 dark:text-zinc-300 hover:bg-gray-100 dark:hover:bg-zinc-800/60 rounded-xl transition-all duration-200"
            >
              <i className={`ri-${isDarkMode ? 'sun' : 'moon'}-fill text-lg text-amber-400`}></i>
              <span>{isDarkMode ? 'Light Mode' : 'Dark Mode'}</span>
            </button>

            <button
              onClick={() => {
                setIsMenuOpen(false);
                handleLogout();
              }}
              className="w-full flex items-center gap-3 px-4 py-2.5 text-xs font-bold text-red-500 hover:bg-red-500/10 rounded-xl transition-all duration-200"
            >
              <i className="ri-logout-box-r-line text-lg"></i>
              <span>Sign Out</span>
            </button>
          </div>
        </div>
      </div>
    </nav>

  );
};

export default NavBar;
