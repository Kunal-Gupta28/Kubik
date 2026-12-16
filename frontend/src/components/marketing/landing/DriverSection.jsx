import { Link } from "react-router-dom";
import HighlightedTitle from "../../common/HighlightedTitle";
import { useTheme } from "../../../context/ThemeContext";
import { Check, IndianRupee } from "lucide-react";

const EARNING_PERKS = [
  ['Instant Cashout', 'Direct bank transfers whenever you request.'],
  ['Flexible Hours', 'Turn trip requests on or off freely.'],
  ['Fair Commissions', 'Maximum driver earnings retained per trip.'],
];

const DriverSection = () => {
  const { isDarkMode } = useTheme();

  return (
    <section id="drive-section" className={`w-full max-w-full py-[10dvh] px-6 md:px-12 lg:px-16 border-y transition-colors duration-300 ${
      isDarkMode ? 'bg-[#0E0F12] border-zinc-800' : 'bg-[#F1F5F9] border-slate-200'
    }`}>
      <div className="w-full max-w-full flex flex-col md:flex-row items-center justify-between gap-12">
        <div className="flex-1 max-w-2xl">
          <span className="text-xs font-bold text-amber-500 uppercase tracking-widest mb-3 block">Captain Opportunity</span>
          <h2 className="text-3xl sm:text-6xl font-black tracking-tight mb-6 leading-tight">
            <HighlightedTitle phrase="what you need">Drive when you want, make what you need</HighlightedTitle>
          </h2>
          <p className={`text-lg mb-10 leading-relaxed ${
            isDarkMode ? 'text-zinc-400' : 'text-slate-600'
          }`}>
            Earn on your terms with daily payouts, low commissions, and dedicated captain support.
          </p>

          <div className="flex flex-col sm:flex-row gap-4">
            <Link
              to="/captains/register"
              className={`px-10 py-5 rounded-2xl font-extrabold text-lg text-center transition-all hover:scale-105 active:scale-95 shadow-xl ${
                isDarkMode ? 'bg-white text-black hover:bg-zinc-200' : 'bg-[#0F172A] text-white hover:bg-slate-800 shadow-slate-900/10'
              }`}
            >
              Get started as driver
            </Link>
            <Link
              to="/captains/login"
              className={`px-10 py-5 rounded-2xl font-bold text-lg text-center border transition-all hover:scale-105 active:scale-95 ${
                isDarkMode 
                  ? 'bg-zinc-900 border-zinc-800 text-zinc-200 hover:bg-zinc-800' 
                  : 'bg-white border-slate-300 text-slate-800 hover:bg-slate-100 shadow-sm'
              }`}
            >
              Sign in to drive
            </Link>
          </div>
        </div>

        <div className={`w-full md:w-[540px] border rounded-3xl p-10 shadow-2xl transition-colors duration-300 ${
          isDarkMode 
            ? 'bg-[#050505] border-zinc-800 text-white' 
            : 'bg-white border-slate-200 text-[#0F172A] shadow-[0_20px_50px_rgba(15,23,42,0.06)]'
        }`}>
          <h3 className="text-2xl font-bold mb-6 flex items-center space-x-3">
            <IndianRupee className="text-amber-500" size={30} />
            <span>Driver Earnings Guarantee</span>
          </h3>
          <ul className={`space-y-5 text-base ${
            isDarkMode ? 'text-zinc-400' : 'text-slate-600'
          }`}>
            {EARNING_PERKS.map(([title, text]) => (
              <li key={title} className="flex items-start space-x-3">
                <Check className="text-amber-500 font-extrabold" size={20} />
                <span><strong className={isDarkMode ? 'text-white' : 'text-[#0F172A]'}>{title}:</strong> {text}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
};

export default DriverSection;
