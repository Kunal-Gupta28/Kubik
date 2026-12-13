import { useTheme } from '../../context/ThemeContext';
import { subtleText } from "../../lib/theme";

const IntentRow = ({ emoji, label, labelClassName, description, count }) => {
  const { isDarkMode } = useTheme();

  return (
    <div className={`p-4 rounded-2xl border transition-all ${
      isDarkMode ? 'bg-zinc-900/50 border-zinc-800' : 'bg-slate-50 border-slate-200'
    }`}>
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-3">
          <span className="text-2xl">{emoji}</span>
          <div>
            <div className={`text-sm font-extrabold ${labelClassName}`}>{label}</div>
            <div className={`text-xs ${subtleText(isDarkMode)}`}>{description}</div>
          </div>
        </div>
        <span className="text-xl font-black">{count}</span>
      </div>
    </div>
  );
};

export default IntentRow;
