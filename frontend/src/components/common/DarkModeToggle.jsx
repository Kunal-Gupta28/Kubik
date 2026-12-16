import { useEffect } from 'react';
import { Moon, Sun } from 'lucide-react';
import { useTheme } from '../../context/ThemeContext';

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
      className={`group inline-flex h-10 items-center gap-2 rounded-full border p-1.5 pr-3 transition-all duration-200 ease-out outline-none cursor-pointer select-none active:scale-[0.97] focus-visible:ring-2 focus-visible:ring-amber-400 focus-visible:ring-offset-2 ${
        isDarkMode
          ? 'bg-zinc-900 border-zinc-700 text-zinc-200 hover:bg-zinc-800 focus-visible:ring-offset-black'
          : 'bg-white border-slate-200 text-slate-700 shadow-sm hover:bg-amber-50 hover:border-amber-300 focus-visible:ring-offset-white'
      }`}
      aria-label={`Switch to ${isDarkMode ? 'light' : 'dark'} mode`}
      aria-pressed={isDarkMode}
      title={isDarkMode ? "Switch to Light Mode" : "Switch to Dark Mode"}
    >
      <div
        className={`flex h-7 w-7 items-center justify-center rounded-full transition-all duration-200 ${
          isDarkMode
            ? 'bg-amber-400 text-zinc-950 shadow-sm shadow-amber-400/20'
            : 'bg-amber-400 text-zinc-950 shadow-sm shadow-amber-400/25'
        }`}
      >
        {isDarkMode ? <Moon size={14} aria-hidden="true" /> : <Sun size={14} aria-hidden="true" />}
      </div>
      <span className="min-w-[2.5rem] text-left text-xs font-bold tracking-wide">
        {isDarkMode ? 'Dark' : 'Light'}
      </span>
    </button>
  );
};

export default DarkModeToggle;
