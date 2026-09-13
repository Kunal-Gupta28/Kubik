import { useEffect } from 'react';
import { useTheme } from '../context/ThemeContext';

const DarkModeToggle = () => {
  const { isDarkMode, toggleTheme } = useTheme();

  useEffect(() => {
    if (isDarkMode) {
      document.documentElement.classList.add('dark');
      localStorage.setItem('theme', 'dark');
    } else {
      document.documentElement.classList.remove('dark');
      localStorage.setItem('theme', 'light');
    }
  }, [isDarkMode]);

  return (
    <button
      onClick={toggleTheme}
      className={`relative inline-flex h-9 w-[70px] items-center rounded-full p-1 transition-all duration-300 focus:outline-none cursor-pointer group shadow-sm hover:scale-[1.03] active:scale-[0.97] ${
        isDarkMode
          ? 'bg-[#18181B] border border-zinc-700/80 text-zinc-400 shadow-inner'
          : 'bg-[#E2E8F0] border border-slate-300/90 text-slate-500 shadow-inner'
      }`}
      aria-label="Toggle dark mode"
      title={isDarkMode ? "Switch to Light Mode" : "Switch to Dark Mode"}
    >
      {/* Background Icons Container */}
      <div className="absolute inset-0 flex items-center justify-between px-2.5 pointer-events-none text-sm">
        <i className={`ri-sun-line transition-all duration-300 ${isDarkMode ? 'text-amber-500/40 opacity-50' : 'text-amber-500 font-bold opacity-100'}`} />
        <i className={`ri-moon-line transition-all duration-300 ${isDarkMode ? 'text-indigo-400 font-bold opacity-100' : 'text-indigo-400/40 opacity-50'}`} />
      </div>

      {/* Sliding Knob Handle */}
      <div
        className={`relative z-10 flex h-7 w-7 transform items-center justify-center rounded-full transition-transform duration-300 cubic-bezier(0.34, 1.56, 0.64, 1) shadow-md ${
          isDarkMode
            ? 'translate-x-[34px] bg-[#09090B] border border-indigo-500/40 text-indigo-400 shadow-[0_0_12px_rgba(129,140,248,0.25)]'
            : 'translate-x-0 bg-white text-amber-500 shadow-[0_2px_8px_rgba(245,158,11,0.25)]'
        }`}
      >
        <i className={`text-sm ${isDarkMode ? 'ri-moon-fill text-indigo-400' : 'ri-sun-fill text-amber-500'}`} />
      </div>
    </button>
  );
};

export default DarkModeToggle;