import { Link } from "react-router-dom";
import { useTheme } from "../../context/ThemeContext";

const AuthFooterLink = ({ text, to, label }) => {
  const { isDarkMode } = useTheme();

  return (
    <div className={`pt-5 mt-5 border-t text-center text-xs ${
      isDarkMode ? "border-zinc-800/80 text-zinc-400" : "border-slate-200 text-slate-500"
    }`}>
      <span>{text} </span>
      <Link to={to} className="font-extrabold text-amber-500 hover:underline">
        {label}
      </Link>
    </div>
  );
};

export default AuthFooterLink;
