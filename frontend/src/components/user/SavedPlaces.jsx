import { useTheme } from "../../context/ThemeContext";

const PLACES = [
  { name: "Home", area: "Connaught Place", icon: "ri-home-4-fill", address: "Connaught Place, New Delhi" },
  { name: "Work", area: "Cyber City", icon: "ri-briefcase-fill", address: "Cyber City, DLF Phase 2, Gurugram" },
  { name: "Airport", area: "T3 Terminal", icon: "ri-plane-fill", address: "IGI Airport Terminal 3, New Delhi" },
  { name: "Shopping", area: "Select CITYWALK", icon: "ri-shopping-bag-3-fill", address: "Select CITYWALK, Saket, New Delhi" },
];

// One-click destination shortcuts
const SavedPlaces = ({ onSelect }) => {
  const { isDarkMode } = useTheme();

  return (
    <div className="grid grid-cols-2 gap-2">
      {PLACES.map((place) => (
        <button
          key={place.name}
          type="button"
          onClick={() => onSelect(place.address)}
          className={`p-2.5 rounded-xl border text-left text-xs transition-all flex items-center space-x-2.5 cursor-pointer active:scale-95 ${
            isDarkMode
              ? "bg-[#14141b] border-zinc-800 hover:border-amber-400/50 text-zinc-200"
              : "bg-slate-50 border-slate-200 hover:border-amber-400/50 text-slate-800"
          }`}
        >
          <div className="w-7 h-7 rounded-lg bg-amber-400/15 text-amber-400 flex items-center justify-center shrink-0 font-bold">
            <i className={place.icon}></i>
          </div>
          <div className="truncate">
            <span className="font-bold block leading-tight">{place.name}</span>
            <span className="text-[10px] text-zinc-400 truncate block">{place.area}</span>
          </div>
        </button>
      ))}
    </div>
  );
};

export default SavedPlaces;
