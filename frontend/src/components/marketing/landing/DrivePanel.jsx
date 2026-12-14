import { Link } from "react-router-dom";
import HighlightedTitle from "../../common/HighlightedTitle";
import Eyebrow from "../Eyebrow";
import { useTheme } from "../../../context/ThemeContext";

const DrivePanel = () => {
  const { isDarkMode } = useTheme();

  return (
    <div>
      <Eyebrow>Captain Partner</Eyebrow>
      <h1 className="text-2xl sm:text-3xl font-black tracking-tight mb-3 leading-tight">
        <HighlightedTitle phrase="your schedule">Drive & earn on your schedule</HighlightedTitle>
      </h1>
      <p className={`text-sm mb-5 leading-relaxed ${
        isDarkMode ? 'text-zinc-400' : 'text-slate-600'
      }`}>
        Make daily income with industry-low commission rates, instant cashouts, and 24/7 dedicated support.
      </p>

      <div className="space-y-2.5 mb-4">
        <Link
          to="/captains/register"
          className={`w-full py-3.5 rounded-xl font-extrabold text-sm sm:text-base text-center block transition-all active:scale-[0.98] ${
            isDarkMode 
              ? 'bg-white text-black hover:bg-zinc-200' 
              : 'bg-[#0F172A] text-white hover:bg-slate-800 shadow-slate-900/10'
          }`}
        >
          Register as Captain
        </Link>
        <Link
          to="/captains/login"
          className={`w-full py-3 rounded-xl font-bold text-xs sm:text-sm text-center border transition-all block ${
            isDarkMode 
              ? 'bg-[#1F1F1F] text-white hover:bg-zinc-800 border-zinc-800' 
              : 'bg-[#F1F5F9] text-[#0F172A] hover:bg-slate-200 border-slate-300'
          }`}
        >
          Captain Sign In
        </Link>
      </div>
    </div>
  );
};

export default DrivePanel;
