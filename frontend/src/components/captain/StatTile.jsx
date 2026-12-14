import { useTheme } from "../../context/ThemeContext";

// One of the three performance figures on the captain dashboard
const StatTile = ({ label, children }) => {
  const { isDarkMode } = useTheme();

  return (
    <div className={`p-3 rounded-2xl border text-center transition-all ${
      isDarkMode ? "bg-[#111622] border-zinc-800/90 shadow-xs" : "bg-white border-slate-200 shadow-xs"
    }`}>
      <span className="text-[10px] font-bold text-zinc-400 block uppercase tracking-wider">{label}</span>
      {children}
    </div>
  );
};

export default StatTile;
