import { useTheme } from '../../context/ThemeContext';
import { mutedText } from "../../lib/theme";

const SafetyCard = ({ icon: Icon, title, text }) => {
  const { isDarkMode } = useTheme();

  return (
    <div className={`border rounded-3xl p-8 space-y-4 transition-all ${
      isDarkMode
        ? 'bg-[#121212] border-zinc-800 hover:border-zinc-700'
        : 'bg-white border-slate-200 hover:border-slate-400 shadow-sm hover:shadow-md'
    }`}>
      <div className={`w-14 h-14 rounded-2xl flex items-center justify-center ${
        isDarkMode ? 'bg-zinc-900 border border-zinc-800' : 'bg-slate-100 border border-slate-200'
      }`}>
        {Icon && <Icon size={24} className="text-amber-500" />}
      </div>
      <h3 className="text-2xl font-bold">{title}</h3>
      <p className={`text-base leading-relaxed ${mutedText(isDarkMode)}`}>
        {text}
      </p>
    </div>
  );
};

export default SafetyCard;
