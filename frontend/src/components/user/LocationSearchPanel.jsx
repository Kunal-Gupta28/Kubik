import { useEffect, useState } from "react";
import { useRideContext } from "../../context/RideContext";
import Loader from "../common/Loader";

const LocationSearchPanel = ({
  suggestion = [],
  isPickupSelected,
  handleUseMyLocation,
  setSuggestion,
}) => {
  const { setPickup, setDestination } = useRideContext();
  const [recentSearches, setRecentSearches] = useState([]);
  const [isLocating, setIsLocating] = useState(false);

  useEffect(() => {
    const saved = localStorage.getItem("recentSearches");
    if (saved) {
      setRecentSearches(JSON.parse(saved));
    }
  }, []);

  const handleSelect = (value) => {
    if (isPickupSelected) {
      setPickup(value);
    } else {
      setDestination(value);
    }

    const updated = [value, ...recentSearches.filter((item) => item !== value)].slice(0, 5);
    setRecentSearches(updated);
    localStorage.setItem("recentSearches", JSON.stringify(updated));
    setSuggestion([]);
  };

  const handleUseMyLocationClick = async () => {
    try {
      setIsLocating(true);
      await handleUseMyLocation();
      setSuggestion([]);
    } catch (error) {
      console.error("Error getting location:", error);
    } finally {
      setIsLocating(false);
    }
  };

  return (
    <div className="w-full text-current transition-colors">
      {isLocating && (
        <Loader message="Getting your location..." />
      )}

      {/* Suggestions */}
      {suggestion.length > 0 && (
        <div className="px-6 py-2">
          <h3 className="text-xs font-bold uppercase tracking-wider text-zinc-400 mb-2">
            Suggested Places
          </h3>
          <div className="space-y-2 max-h-60 overflow-y-auto no-scrollbar">
            {suggestion.map((element, index) => (
              <div
                key={index}
                onClick={() => handleSelect(element.label || element)}
                role="button"
                tabIndex="0"
                className="flex items-center gap-3 p-3 rounded-2xl border border-zinc-800/60 bg-zinc-900/40 hover:bg-zinc-800/80 transition-all cursor-pointer group active:scale-[0.98] btn-interactive"
              >
                <div className="w-10 h-10 rounded-xl bg-amber-500/15 border border-amber-500/30 flex items-center justify-center text-amber-500 group-hover:scale-110 transition-transform">
                  <i className="ri-map-pin-2-fill text-lg"></i>
                </div>
                <h4 className="font-semibold text-sm text-zinc-100 group-hover:text-white line-clamp-1">
                  {element.label || element}
                </h4>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Recent Searches */}
      {recentSearches.length > 0 && suggestion.length === 0 && (
        <div className="px-6 py-2">
          <h3 className="text-xs font-bold uppercase tracking-wider text-zinc-400 mb-2">
            Recent Searches
          </h3>
          <div className="space-y-2 max-h-60 overflow-y-auto no-scrollbar">
            {recentSearches.map((item, index) => (
              <div
                key={index}
                onClick={() => handleSelect(item)}
                role="button"
                tabIndex="0"
                className="flex items-center gap-3 p-3 rounded-2xl border border-zinc-800/60 bg-zinc-900/40 hover:bg-zinc-800/80 transition-all cursor-pointer group active:scale-[0.98] btn-interactive"
              >
                <div className="w-10 h-10 rounded-xl bg-amber-500/15 border border-amber-500/30 flex items-center justify-center text-amber-500 group-hover:scale-110 transition-transform">
                  <i className="ri-history-line text-lg"></i>
                </div>
                <h4 className="font-semibold text-sm text-zinc-100 group-hover:text-white line-clamp-1">
                  {item}
                </h4>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default LocationSearchPanel;
