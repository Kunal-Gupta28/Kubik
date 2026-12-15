import { Link } from "react-router-dom";
import HighlightedTitle from "../../common/HighlightedTitle";
import Eyebrow from "../Eyebrow";
import { useTheme } from "../../../context/ThemeContext";
import { mutedText } from "../../../lib/theme";

const POINTS = [
  { icon: "ri-price-tag-3-line", text: "See the fare before you book" },
  { icon: "ri-map-pin-user-line", text: "Follow your captain live on the map" },
  { icon: "ri-lock-password-line", text: "Trip starts only after your OTP" },
];

// Left side of the landing page hero
const HeroIntro = () => {
  const { isDarkMode } = useTheme();

  return (
    <div className="w-full lg:w-[420px] xl:w-[440px] shrink-0">
      <Eyebrow>Bike · Auto · Car</Eyebrow>
      <h1 className="text-4xl sm:text-5xl xl:text-6xl font-black tracking-tight leading-[1.05] mb-5 [text-wrap:balance]">
        <HighlightedTitle phrase="your way">Get there, your way</HighlightedTitle>
      </h1>
      <p className={`text-base leading-relaxed mb-8 ${mutedText(isDarkMode)}`}>
        Pick the ride that suits you, know what it costs, and a nearby captain takes you there.
      </p>

      <div className="flex flex-col sm:flex-row gap-3 mb-8">
        <Link
          to="/home" // signed out riders are sent to login first
          className="flex-1 py-3.5 rounded-2xl font-extrabold text-center text-black bg-amber-400 hover:bg-amber-300 transition-all active:scale-[0.98]"
        >
          Book a ride
        </Link>
        <Link
          to="/captains/register"
          className={`flex-1 py-3.5 rounded-2xl font-bold text-center border transition-all active:scale-[0.98] ${
            isDarkMode
              ? "bg-zinc-900 border-zinc-800 text-white hover:bg-zinc-800"
              : "bg-white border-slate-300 text-slate-900 hover:bg-slate-100"
          }`}
        >
          Drive with Kubik
        </Link>
      </div>

      <ul className={`space-y-3 pt-6 border-t text-sm font-semibold ${isDarkMode ? "border-zinc-800" : "border-slate-200"}`}>
        {POINTS.map(({ icon, text }) => (
          <li key={text} className="flex items-center gap-3">
            <i className={`${icon} text-amber-500 text-lg`}></i>
            <span>{text}</span>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default HeroIntro;
