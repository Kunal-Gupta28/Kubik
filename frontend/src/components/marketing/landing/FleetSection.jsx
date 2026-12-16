import HighlightedTitle from "../../common/HighlightedTitle";
import Eyebrow from "../Eyebrow";
import { useTheme } from "../../../context/ThemeContext";
import { vehiclesInOrder } from "../../../lib/vehicles";
import { Zap } from "lucide-react";

const FLEET = vehiclesInOrder("auto", "go", "premier", "moto");

// Only shows which vehicles Kubik supports; booking happens in the card above
const FleetSection = () => {
  const { isDarkMode } = useTheme();

  return (
    <section id="services" className={`w-full max-w-full px-6 md:px-12 lg:px-16 py-[10dvh] transition-colors duration-300 ${
      isDarkMode ? 'bg-[#050505]' : 'bg-[#F8FAFC]'
    }`}>
      <div className="mb-14 text-center md:text-left flex flex-col md:flex-row md:items-end justify-between gap-6">
        <div>
          <Eyebrow>Ride Fleet</Eyebrow>
          <h2 className="text-3xl sm:text-5xl font-black tracking-tight">
            <HighlightedTitle phrase="every journey">A ride for every journey</HighlightedTitle>
          </h2>
        </div>
        <p className={`text-base max-w-md ${
          isDarkMode ? 'text-zinc-400' : 'text-slate-600'
        }`}>
          Choose from economical bike taxis, comfortable hatchbacks, spacious autos, or executive sedans.
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8">
        {FLEET.map((v) => (
          <div
            key={v.id}
            className={`border rounded-3xl p-7 flex flex-col justify-between transition-all ${
              isDarkMode
                ? 'bg-[#0d0d12] border-zinc-800/90 text-white shadow-lg hover:border-zinc-700'
                : 'bg-white/95 border-slate-200/90 text-slate-900 shadow-sm hover:border-slate-400 hover:shadow-md'
            }`}
          >
            <div>
              <div className="flex items-center justify-between mb-6">
                <div className={`w-14 h-14 rounded-2xl flex items-center justify-center text-2xl border ${
                  isDarkMode
                    ? 'bg-zinc-800 text-amber-400 border-zinc-700'
                    : 'bg-slate-100 text-slate-800 border-slate-200'
                }`}>
                  <v.icon size={22} />
                </div>

                <span className={`text-[11px] font-extrabold px-3 py-1 rounded-full border ${
                  isDarkMode
                    ? 'bg-zinc-900 text-zinc-300 border-zinc-700'
                    : 'bg-slate-100 text-slate-700 border-slate-200'
                }`}>
                  {v.badge}
                </span>
              </div>

              <h3 className="text-2xl font-black tracking-tight mb-2 text-slate-900 dark:text-white">
                {v.name}
              </h3>
              <p className="text-xs font-medium leading-relaxed mb-6 text-slate-500 dark:text-zinc-400">
                {v.desc}
              </p>
            </div>

            <div className="pt-4 border-t border-slate-200/80 dark:border-zinc-800/80 flex items-center justify-between text-xs">
              <span className="font-extrabold text-amber-600 dark:text-amber-400 flex items-center gap-1">
                <Zap size={18} /> {v.tag}
              </span>
              <span className="font-bold text-slate-600 dark:text-zinc-300 bg-slate-100 dark:bg-zinc-800/90 px-2.5 py-1 rounded-xl border border-slate-200/80 dark:border-zinc-700/80">
                {v.time}
              </span>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default FleetSection;
