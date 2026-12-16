import { useTheme } from '../../context/ThemeContext';
import { mutedText } from "../../lib/theme";

const FeatureCard = ({ icon: Icon, title, desc }) => {
  const { isDarkMode } = useTheme();

  return (
    <div
      className={`p-8 rounded-3xl border transition-all ${
        isDarkMode ? 'bg-[#090A0C] border-zinc-800/80 hover:border-amber-500/30' : 'bg-white border-slate-200 shadow-sm hover:shadow-md'
      }`}
    >
      <div className="w-12 h-12 rounded-2xl bg-amber-500/15 text-amber-500 flex items-center justify-center mb-6 border border-amber-500/30">
        {Icon && <Icon size={22} />}
      </div>
      <h3 className="text-2xl font-bold mb-2">{title}</h3>
      <p className={`text-sm leading-relaxed ${mutedText(isDarkMode)}`}>
        {desc}
      </p>
    </div>
  );
};

export default FeatureCard;
