import { memo } from "react";
import { useNavigate } from "react-router-dom";
import { useTheme } from "../../context/ThemeContext";
import { Car, SteeringWheel } from "lucide-react";

const ROLES = [
  { key: "rider", label: "User / Rider", Icon: Car, base: "/users" },
  { key: "captain", label: "Captain Partner", Icon: SteeringWheel, base: "/captains" },
];

// mode is the route suffix: "login" or "register"
const RoleSwitcher = ({ role, mode }) => {
  const { isDarkMode } = useTheme();
  const navigate = useNavigate();

  return (
    <div className={`grid grid-cols-2 gap-1 p-1 rounded-2xl border mb-6 text-xs font-semibold ${
      isDarkMode ? "bg-[#14141b] border-zinc-800/90" : "bg-slate-100 border-slate-200"
    }`}>
      {ROLES.map(({ key, label, Icon, base }) => {
        const active = key === role;
        return (
          <button
            key={key}
            type="button"
            onClick={active ? undefined : () => navigate(`${base}/${mode}`)}
            className={`py-2 rounded-xl transition-all cursor-pointer flex items-center justify-center gap-1 ${
              active
                ? "bg-amber-400 text-black font-extrabold shadow-sm"
                : isDarkMode
                ? "text-zinc-400 hover:text-zinc-200"
                : "text-slate-500 hover:text-slate-900"
            }`}
          >
            <Icon size={12} /> {label}
          </button>
        );
      })}
    </div>
  );
};

export default memo(RoleSwitcher);
