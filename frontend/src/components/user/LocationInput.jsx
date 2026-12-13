import { useTheme } from "../../context/ThemeContext";

// Icon-prefixed input of the rider "Find a trip" form; children render on the right
const LocationInput = ({ icon, iconClassName, className, children, ...props }) => {
  const { isDarkMode } = useTheme();

  return (
    <div className="relative flex items-center">
      <div className={`absolute left-4 z-10 w-8 h-8 rounded-xl border flex items-center justify-center ${iconClassName}`}>
        <i className={`${icon} text-base`}></i>
      </div>
      <input
        {...props}
        type="text"
        className={`w-full pl-14 ${className} py-3.5 text-sm font-medium rounded-2xl border transition-all duration-300 outline-none truncate ${
          isDarkMode
            ? "bg-[#14141b] border-zinc-800 text-white placeholder-zinc-500 focus:border-amber-400 focus:ring-2 focus:ring-amber-500/20"
            : "bg-slate-50 border-slate-200 text-slate-900 placeholder-slate-400 focus:border-amber-400 focus:ring-2 focus:ring-amber-500/20"
        }`}
      />
      {children}
    </div>
  );
};

export default LocationInput;
