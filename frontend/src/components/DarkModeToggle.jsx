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
      className={`group relative inline-flex h-9 w-[68px] items-center rounded-full p-1 transition-all duration-300 ease-out outline-none cursor-pointer select-none active:scale-95 shadow-sm ${
        isDarkMode
          ? 'bg-[#141417] border border-zinc-800 text-zinc-400 shadow-inner hover:border-zinc-700'
          : 'bg-amber-100/90 border border-amber-300/80 text-amber-700 shadow-inner hover:bg-amber-100'
      }`}
      aria-label="Toggle theme"
      title={isDarkMode ? "Switch to Light Mode" : "Switch to Dark Mode"}
    >
      {/* Background Icons Overlay */}
      <div className="absolute inset-0 flex items-center justify-between px-2.5 pointer-events-none text-xs font-bold">
        <i className={`ri-sun-fill transition-all duration-300 ${
          isDarkMode ? 'text-zinc-600 opacity-40 scale-75' : 'text-amber-500 opacity-0 scale-50'
        }`} />
        <i className={`ri-moon-fill transition-all duration-300 ${
          isDarkMode ? 'text-amber-400 opacity-0 scale-50' : 'text-zinc-400 opacity-40 scale-75'
        }`} />
      </div>

      {/* Sliding Spring Knob */}
      <div
        className={`relative z-10 flex h-7 w-7 transform items-center justify-center rounded-full transition-all duration-300 ease-[cubic-bezier(0.34,1.56,0.64,1)] ${
          isDarkMode
            ? 'translate-x-[30px] bg-zinc-900 border border-amber-400/40 text-amber-400 shadow-[0_0_12px_rgba(251,191,36,0.25)] group-hover:border-amber-400'
            : 'translate-x-0 bg-amber-400 text-black shadow-md shadow-amber-400/30 group-hover:bg-amber-300'
        }`}
      >
        <i className={`text-sm font-bold transition-transform duration-300 ${
          isDarkMode ? 'ri-moon-clear-fill text-amber-400 rotate-0' : 'ri-sun-line text-black rotate-90'
        }`} />
      </div>
    </button>
  );
};

export default DarkModeToggle;