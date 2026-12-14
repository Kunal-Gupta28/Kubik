import { useTheme } from "../../../context/ThemeContext";
import { vehicleCategories } from "../../../lib/rideOptions";

const FareResult = ({ search, onBook }) => {
  const { isDarkMode } = useTheme();
  const { pickup, destination, selectedVehicle, setSelectedVehicle, setIsCalculated } = search;

  return (
    <div className="space-y-3.5 animate-in fade-in duration-300 mb-4">
      {/* Route Header */}
      <div className={`px-4 py-3 rounded-2xl border flex items-center justify-between text-xs ${
        isDarkMode ? 'bg-zinc-900 border-zinc-800' : 'bg-slate-50 border-slate-200 shadow-sm'
      }`}>
        <div className="flex items-center space-x-2 truncate mr-2">
          <span className="w-2 h-2 rounded-full bg-[#06C167] shrink-0" />
          <span className="font-bold truncate max-w-[95px] sm:max-w-[125px]">{pickup}</span>
          <i className="ri-arrow-right-line text-slate-400 text-xs"></i>
          <span className="w-2 h-2 rounded-xs bg-indigo-500 shrink-0" />
          <span className="font-bold truncate max-w-[95px] sm:max-w-[125px]">{destination}</span>
        </div>
        <span className="text-[11px] font-extrabold text-amber-500 shrink-0">~14.2 km · 28m</span>
      </div>

      {/* 2x2 Grid of Vehicle Options */}
      <div className="grid grid-cols-2 gap-2.5">
        {vehicleCategories.map((v) => (
          <div
            key={v.id}
            onClick={() => setSelectedVehicle(v.id)}
            className={`p-3 rounded-2xl border flex items-center justify-between cursor-pointer transition-all ${
              selectedVehicle === v.id
                ? (isDarkMode ? 'bg-zinc-800 border-amber-400 ring-1 ring-amber-400' : 'bg-white border-amber-400 ring-2 ring-amber-400/40 shadow-md')
                : (isDarkMode ? 'bg-zinc-900 border-zinc-800 hover:border-zinc-700' : 'bg-slate-50 border-slate-200 hover:border-slate-300')
            }`}
          >
            <div className="flex items-center space-x-2 truncate">
              <i className={`${v.icon} text-lg ${selectedVehicle === v.id ? 'text-amber-500' : 'text-slate-400'}`}></i>
              <div className="truncate">
                <div className="font-bold text-xs truncate">{v.name}</div>
                <div className="text-[10px] text-slate-400">{v.time}</div>
              </div>
            </div>
            <span className="text-xs font-black text-[#06C167] ml-1 shrink-0">{v.price}</span>
          </div>
        ))}
      </div>

      {/* Compact Actions */}
      <div className="flex items-center space-x-2.5 pt-0.5">
        <button
          type="button"
          onClick={() => setIsCalculated(false)}
          className={`px-3.5 py-3 rounded-2xl font-bold text-xs border transition-all ${
            isDarkMode 
              ? 'bg-zinc-800 border-zinc-700 text-zinc-300 hover:bg-zinc-700' 
              : 'bg-slate-100 border-slate-200 text-slate-700 hover:bg-slate-200'
          }`}
        >
          Edit Route
        </button>
        <button
          type="button"
          onClick={() => onBook()}
          className="flex-1 py-3 rounded-2xl font-extrabold text-xs sm:text-sm text-black bg-amber-400 hover:bg-amber-300 shadow-md shadow-amber-400/20 transition-all active:scale-[0.98] text-center"
        >
          Book {vehicleCategories.find(v => v.id === selectedVehicle)?.name || 'Ride'} →
        </button>
      </div>
    </div>
  );
};

export default FareResult;
