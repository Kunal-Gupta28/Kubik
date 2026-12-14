import { useTheme } from '../../context/ThemeContext';

// Pickup / destination field of the landing page booking card
const BookingInput = ({ markerClassName, value, onChange, onClear, ...props }) => {
  const { isDarkMode } = useTheme();

  return (
    <div className="relative">
      <div className={`absolute left-3.5 top-1/2 -translate-y-1/2 w-2.5 h-2.5 z-10 ${markerClassName}`} />
      <input
        {...props}
        type="text"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className={`w-full text-xs sm:text-sm font-semibold py-3 pl-9 pr-12 rounded-2xl border focus:outline-none transition-all ${
          isDarkMode
            ? 'bg-zinc-900 text-white placeholder-zinc-500 border-zinc-800 focus:border-amber-400'
            : 'bg-white text-slate-900 placeholder-slate-400 border-slate-200 focus:border-amber-400 shadow-sm'
        }`}
      />
      {value && (
        <button
          type="button"
          aria-label="Clear location"
          onClick={onClear}
          className="absolute right-12 top-1/2 -translate-y-1/2 text-zinc-400 hover:text-zinc-600 p-0.5 z-10"
        >
          <i className="ri-close-line text-base"></i>
        </button>
      )}
    </div>
  );
};

export default BookingInput;
