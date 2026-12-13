import { useTheme } from '../../context/ThemeContext';

// Pickup / destination field of the ride page booking form
const RideInput = ({ markerClassName, value, onChange, ...props }) => {
  const { isDarkMode } = useTheme();

  return (
    <div className="relative">
      <div className={`absolute left-4 top-1/2 -translate-y-1/2 w-3.5 h-3.5 ${markerClassName}`} />
      <input
        {...props}
        type="text"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className={`w-full text-base font-medium py-3.5 pl-12 pr-9 rounded-2xl border focus:outline-none transition-all ${
          isDarkMode
            ? 'bg-[#18181B] text-white border-zinc-800 focus:border-amber-400'
            : 'bg-[#F1F5F9] text-[#0F172A] border-slate-200 focus:border-amber-500'
        }`}
      />
    </div>
  );
};

export default RideInput;
