import { useTheme } from "../../../context/ThemeContext";
import { filterSuggestions } from "../../../lib/rideOptions";

const LocationSuggestions = ({ query, onSelect, onClose }) => {
  const { isDarkMode } = useTheme();

  return (
    <div className={`absolute top-full left-0 right-0 z-50 border rounded-2xl p-2 shadow-2xl space-y-1 mt-1 transition-all ${
      isDarkMode 
        ? 'bg-[#16161a]/95 border-zinc-700 text-white backdrop-blur-xl' 
        : 'bg-white/95 border-slate-200 text-slate-800 backdrop-blur-xl shadow-xl'
    }`}>
      <div className="text-[10px] font-bold uppercase tracking-wider px-2.5 py-1 text-slate-400 flex items-center justify-between border-b border-slate-100 dark:border-zinc-800 mb-1">
        <span>Suggested Locations</span>
        <button
          type="button"
          onClick={onClose}
          className="text-[11px] hover:underline text-slate-400 font-semibold"
        >
          Close ✕
        </button>
      </div>
      {filterSuggestions(query)
        .map((loc, idx) => (
          <button
            key={idx}
            type="button"
            onClick={() => onSelect(loc)}
            className={`w-full text-left px-3 py-2 rounded-xl text-xs font-medium flex items-center space-x-2.5 transition-colors ${
              isDarkMode ? 'hover:bg-zinc-800 text-zinc-200' : 'hover:bg-slate-100 text-slate-700'
            }`}
          >
            <i className="ri-map-pin-2-fill text-amber-500 text-xs shrink-0"></i>
            <span className="truncate">{loc}</span>
          </button>
        ))}
    </div>
  );
};

export default LocationSuggestions;
