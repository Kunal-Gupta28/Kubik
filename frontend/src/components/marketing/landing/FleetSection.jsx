import HighlightedTitle from "../../common/HighlightedTitle";
import Eyebrow from "../Eyebrow";
import { useTheme } from "../../../context/ThemeContext";
import { vehicleCategories } from "../../../lib/rideOptions";

const FleetSection = ({ selectedVehicle, onSelect }) => {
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
        {vehicleCategories.map((v) => {
          const isSelected = selectedVehicle === v.id;
          return (
            <div
              key={v.id}
              onClick={() => {
                onSelect(v.id);
              }}
              className={`group border rounded-3xl p-7 transition-all duration-300 cursor-pointer flex flex-col justify-between hover:-translate-y-2 relative overflow-hidden ${
                isSelected
                  ? isDarkMode
                    ? 'bg-gradient-to-b from-[#16161f] to-[#121217] border-amber-400 text-white shadow-2xl shadow-amber-500/10 ring-2 ring-amber-400/40'
                    : 'bg-gradient-to-b from-white via-white to-amber-50/60 border-2 border-amber-400 text-slate-900 shadow-[0_20px_50px_-10px_rgba(245,158,11,0.22)] ring-4 ring-amber-400/20'
                  : isDarkMode
                    ? 'bg-[#0d0d12] border-zinc-800/90 text-white hover:border-amber-400/40 shadow-lg'
                    : 'bg-white/95 border-slate-200/90 text-slate-900 hover:border-amber-400/50 shadow-[0_10px_30px_-5px_rgba(15,23,42,0.06)] hover:shadow-xl'
              }`}
            >
              <div>
                <div className="flex items-center justify-between mb-6">
                  <div className={`w-14 h-14 rounded-2xl flex items-center justify-center text-2xl transition-transform duration-300 group-hover:scale-110 ${
                    isSelected
                      ? 'bg-amber-400 text-black shadow-md shadow-amber-400/30 font-black'
                      : isDarkMode
                        ? 'bg-zinc-800 text-amber-400 border border-zinc-700'
                        : 'bg-slate-100 text-slate-800 border border-slate-200'
                  }`}>
                    <i className={v.icon}></i>
                  </div>

                  <span className={`text-[11px] font-extrabold px-3 py-1 rounded-full border transition-colors ${
                    isSelected
                      ? 'bg-amber-400 text-black border-amber-400 shadow-xs'
                      : isDarkMode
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
                  <i className="ri-flashlight-fill"></i> {v.tag}
                </span>
                <span className="font-bold text-slate-600 dark:text-zinc-300 bg-slate-100 dark:bg-zinc-800/90 px-2.5 py-1 rounded-xl border border-slate-200/80 dark:border-zinc-700/80">
                  {v.time}
                </span>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
};

export default FleetSection;
