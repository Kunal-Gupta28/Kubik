import { useTheme } from "../../context/ThemeContext";

// One figure in the ride history summary row
const SummaryStat = ({ label, valueClassName, children }) => {
  const { isDarkMode } = useTheme();

  return (
    <div className={`p-3 rounded-2xl border flex flex-col justify-center ${
      isDarkMode ? "bg-[#131726] border-zinc-800" : "bg-white border-slate-200"
    }`}>
      <span className="text-[10px] font-bold text-zinc-400 uppercase tracking-wider">{label}</span>
      <strong className={`font-mono text-lg font-black mt-0.5 ${valueClassName}`}>{children}</strong>
    </div>
  );
};

export default SummaryStat;
