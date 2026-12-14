import BookingInput from "../BookingInput";
import LocationSuggestions from "./LocationSuggestions";
import { useTheme } from "../../../context/ThemeContext";

const RideSearchForm = ({ search }) => {
  const { isDarkMode } = useTheme();
  const {
    pickup, setPickup,
    destination, setDestination,
    activeInput, setActiveInput,
    errorMsg, setErrorMsg,
    handleSearchPrices,
    swapLocations,
    selectSuggestion,
  } = search;
  const isSwapEnabled = Boolean(pickup.trim() || destination.trim());

  return (
    <form onSubmit={handleSearchPrices} className="space-y-4 mb-4 relative">
      {/* Inputs & Vertical Timeline Container */}
      <div className="relative space-y-3">
        {/* Floating Circular Swap Button */}
        <button
          type="button"
          onClick={swapLocations}
          disabled={!isSwapEnabled}
          title={isSwapEnabled ? "Swap pickup & destination" : "Enter pickup or destination to swap"}
          className={`w-9 h-9 rounded-full border shadow-md flex items-center justify-center transition-all absolute right-3 top-1/2 -translate-y-1/2 z-20 ${
            !isSwapEnabled
              ? 'opacity-30 cursor-not-allowed border-slate-200 dark:border-zinc-800 bg-slate-100 dark:bg-zinc-900 text-slate-400 dark:text-zinc-600'
              : isDarkMode 
                ? 'bg-zinc-800 border-zinc-700 text-amber-400 hover:bg-zinc-700 hover:scale-110 active:scale-95 cursor-pointer' 
                : 'bg-white border-slate-200 text-amber-500 hover:bg-amber-400 hover:text-black hover:scale-110 active:scale-95 cursor-pointer'
          }`}
        >
          <i className="ri-arrow-up-down-line text-sm font-bold"></i>
        </button>

        <BookingInput
          markerClassName="rounded-full bg-[#06C167] shadow-sm shadow-emerald-500/50"
          placeholder="Enter pickup location"
          value={pickup}
          onFocus={() => setActiveInput('pickup')}
          onChange={(value) => {
            setPickup(value);
            if (errorMsg) setErrorMsg('');
          }}
          onClear={() => setPickup('')}
        />

        <BookingInput
          markerClassName="rounded-sm bg-indigo-500 shadow-sm shadow-indigo-500/50"
          placeholder="Where to?"
          value={destination}
          onFocus={() => setActiveInput('destination')}
          onChange={(value) => {
            setDestination(value);
            if (errorMsg) setErrorMsg('');
          }}
          onClear={() => setDestination('')}
        />

        {/* Autocomplete Suggestions Box */}
        {activeInput && (
          <LocationSuggestions
            query={activeInput === 'pickup' ? pickup : destination}
            onSelect={selectSuggestion}
            onClose={() => setActiveInput(null)}
          />
        )}
      </div>

      {/* Instant Dispatch & Upfront Guarantee Badges */}
      <div className="flex items-center justify-between pt-1">
        <span className="text-xs flex items-center space-x-1.5 font-extrabold text-amber-500">
          <i className="ri-flashlight-fill"></i>
          <span>Instant Dispatch</span>
        </span>

        <span className="text-xs flex items-center space-x-1 font-bold text-slate-600 dark:text-zinc-300">
          <i className="ri-shield-check-fill text-[#06C167] text-sm"></i>
          <span>Guaranteed Upfront Fare</span>
        </span>
      </div>

      {/* See Prices Button */}
      <button
        type="submit"
        className="w-full py-3.5 rounded-2xl font-extrabold text-sm sm:text-base text-black bg-amber-400 hover:bg-amber-300 shadow-lg shadow-amber-400/25 hover:shadow-amber-400/40 transition-all cursor-pointer flex items-center justify-center space-x-2 btn-shimmer btn-interactive btn-icon-slide mt-2"
      >
        <span>See Prices & Rides</span>
        <i className="ri-arrow-right-line text-lg font-bold btn-icon-target"></i>
      </button>
    </form>
  );
};

export default RideSearchForm;
