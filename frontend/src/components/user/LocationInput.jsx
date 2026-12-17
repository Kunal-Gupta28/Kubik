import { X } from "lucide-react";

// Pickup / destination field of the rider booking form; children render on the right
const LocationInput = ({ markerClassName, onClear, value, children, ...props }) => (
  <div className="day-location flex items-center gap-3 h-12 px-4 rounded-2xl bg-neutral-100/90 dark:bg-neutral-900/90 border border-neutral-200/70 dark:border-neutral-800/80 focus-within:border-neutral-900 dark:focus-within:border-amber-400/70 focus-within:bg-white dark:focus-within:bg-neutral-900 transition-all duration-200 relative z-10">
    <span className={`w-2.5 h-2.5 shrink-0 ${markerClassName}`} />
    <input
      {...props}
      value={value}
      type="text"
      className="flex-1 min-w-0 bg-transparent outline-none text-sm font-medium placeholder:text-neutral-400 dark:placeholder:text-neutral-500"
    />
    {onClear && value && (
      <button
        type="button"
        onClick={onClear}
        aria-label="Clear location"
        className="w-6 h-6 rounded-full flex items-center justify-center text-neutral-400 hover:text-neutral-700 dark:hover:text-neutral-200 hover:bg-neutral-200/70 dark:hover:bg-neutral-800 transition-colors cursor-pointer"
      >
        <X size={13} />
      </button>
    )}
    {children}
  </div>
);

export default LocationInput;
