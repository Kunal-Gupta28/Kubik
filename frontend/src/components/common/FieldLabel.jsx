import { useTheme } from "../../context/ThemeContext";
import { subtleText } from "../../lib/theme";

// compact is the smaller variant used inside dense form grids
const FieldLabel = ({ compact = false, children, ...props }) => {
  const { isDarkMode } = useTheme();
  const size = compact ? "mb-1 text-[11px] font-semibold" : "mb-1.5 text-[11px] font-bold uppercase tracking-wider";

  return (
    <label {...props} className={`block ${size} ${subtleText(isDarkMode)}`}>
      {children}
    </label>
  );
};

export default FieldLabel;
