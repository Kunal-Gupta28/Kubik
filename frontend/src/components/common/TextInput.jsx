import { useState } from "react";
import { Eye, EyeOff } from "lucide-react";
import { useTheme } from "../../context/ThemeContext";
import { fieldClass } from "./fieldClass";

// Input with inline error; type="password" also gets a show/hide button
const TextInput = ({ error, type = "text", className = "", errorClassName = "text-[11px]", ...props }) => {
  const { isDarkMode } = useTheme();
  const [showPassword, setShowPassword] = useState(false);
  const isPassword = type === "password";

  const input = (
    <input
      {...props}
      type={isPassword && showPassword ? "text" : type}
      className={`w-full text-xs font-semibold py-2.5 ${isPassword ? "pl-3.5 pr-9" : "px-3.5"} rounded-xl border outline-none transition-all ${className} ${fieldClass(isDarkMode, error)}`}
    />
  );

  return (
    <>
      {isPassword ? (
        <div className="relative">
          {input}
          <button
            type="button"
            aria-label={showPassword ? "Hide password" : "Show password"}
            onClick={() => setShowPassword(!showPassword)}
            className="absolute right-3 top-1/2 -translate-y-1/2 text-zinc-400 hover:text-zinc-200 p-0.5"
          >
            {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
          </button>
        </div>
      ) : (
        input
      )}
      {error && <p className={`mt-1 ${errorClassName} font-medium text-red-500`}>{error}</p>}
    </>
  );
};

export default TextInput;
