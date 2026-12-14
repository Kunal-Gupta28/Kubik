import { useTheme } from '../../context/ThemeContext';
import { subtleText } from "../../lib/theme";

const MetricCard = ({ label, badge, valueClassName = '', value, hint }) => {
  const { isDarkMode } = useTheme();

  return (
    <div className={`p-6 rounded-3xl border transition-all duration-300 ${
      isDarkMode
        ? 'bg-[#000000]/60 border-zinc-800/80 hover:border-amber-500/40 shadow-xl'
        : 'bg-white border-slate-200/80 shadow-xs hover:shadow-md'
    }`}>
      <div className="flex items-center justify-between">
        <span className={`text-xs font-extrabold uppercase tracking-wider ${subtleText(isDarkMode)}`}>
          {label}
        </span>
        {badge}
      </div>
      <div className={`text-3xl font-black mt-3 ${valueClassName}`}>{value}</div>
      <div className={`text-xs mt-2 ${isDarkMode ? 'text-zinc-500' : 'text-slate-400'}`}>{hint}</div>
    </div>
  );
};

export default MetricCard;
