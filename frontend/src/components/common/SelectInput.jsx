import { useTheme } from "../../context/ThemeContext";
import { fieldClass } from "./fieldClass";

// options: [value, label] pairs. showError={false} keeps only the red border.
const SelectInput = ({ error, showError = true, placeholder, options, 'aria-label': ariaLabel, ...props }) => {
  const { isDarkMode } = useTheme();

  return (
    <>
      <select
        {...props}
        aria-label={ariaLabel}
        className={`w-full text-xs font-semibold py-2.5 px-3 rounded-xl border outline-none select-custom transition-all cursor-pointer ${fieldClass(isDarkMode, error)}`}
      >
        <option value="" disabled>{placeholder}</option>
        {options.map(([value, label]) => (
          <option key={value} value={value}>{label}</option>
        ))}
      </select>
      {showError && error && <p className="mt-1 text-[10px] font-medium text-red-500">{error}</p>}
    </>
  );
};

export default SelectInput;
