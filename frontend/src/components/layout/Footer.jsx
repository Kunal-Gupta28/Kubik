import { Link } from 'react-router-dom';
import KubikLogoIcon from '../common/KubikLogoIcon';
import { useTheme } from '../../context/ThemeContext';
import { vehiclesInOrder } from '../../lib/vehicles';
import { ArrowRight, ArrowUp } from "lucide-react";

const FLEET = vehiclesInOrder("moto", "auto", "go", "premier");

const EXPLORE = [
  ["/categories", "Categories"],
  ["/drive", "Drive"],
  ["/safety", "Safety"],
  ["/architecture", "Architecture"],
];

const LEGAL = [
  ["/privacy", "Privacy"],
  ["/terms", "Terms"],
  ["/accessibility", "Accessibility"],
];

const linkClass = "inline-block hover:text-white hover:translate-x-1 transition-all";

const Column = ({ title, className = "", children }) => (
  <div className={className}>
    <h2 className="text-xs font-bold uppercase tracking-widest text-white mb-4">{title}</h2>
    <ul className="space-y-3 text-sm font-medium text-slate-400">{children}</ul>
  </div>
);

const Footer = () => {
  const { isDarkMode } = useTheme();

  return (
    <footer className={`w-full max-w-full py-14 px-6 md:px-12 lg:px-16 border-t mt-auto transition-colors duration-300 ${
      isDarkMode ? 'bg-[#000000] text-white border-zinc-800' : 'day-footer bg-[#0F172A] text-white border-slate-900'
    }`}>
      <div className="w-full max-w-full flex flex-col gap-10">
        <div className="grid grid-cols-2 lg:grid-cols-[1.6fr_1fr_1fr_1fr] gap-10 pb-10 border-b border-slate-800/80">
          <div className="col-span-2 lg:col-span-1 space-y-5">
            <Link to="/" className="inline-flex items-center space-x-3">
              <KubikLogoIcon size={34} />
              <span className="text-2xl font-black text-white tracking-tight">Kubik</span>
            </Link>
            <p className="text-sm text-slate-400 max-w-xs leading-relaxed">
              Book a bike, auto or cab across the city. See the fare first, then ride with a captain you can identify.
            </p>
            <Link
              to="/home"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-amber-400 hover:bg-amber-300 text-black font-bold text-sm transition-colors"
            >
              Book a ride <ArrowRight size={18} />
            </Link>
          </div>

          <Column title="Explore">
            {EXPLORE.map(([path, label]) => (
              <li key={path}>
                <Link to={path} className={`${linkClass} ${path === "/architecture" ? "text-emerald-400 font-bold" : ""}`}>{label}</Link>
              </li>
            ))}
          </Column>

          <Column title="Our rides" className="col-span-2 order-last lg:col-span-1 lg:order-none">
            {FLEET.map((vehicle) => (
              <li key={vehicle.id}>
                <Link to="/categories" className={`${linkClass} flex items-center gap-2`}>
                  <vehicle.icon size={16} />
                  <span className="whitespace-nowrap">{vehicle.name}</span>
                  <span className="text-xs opacity-70 whitespace-nowrap">from ₹{vehicle.baseFare}</span>
                </Link>
              </li>
            ))}
          </Column>

          <Column title="Legal">
            {LEGAL.map(([path, label]) => (
              <li key={path}>
                <Link to={path} className={linkClass}>{label}</Link>
              </li>
            ))}
          </Column>
        </div>

        <div className="flex flex-col sm:flex-row items-center justify-between text-xs sm:text-sm text-slate-400 gap-4">
          <p>© {new Date().getFullYear()} Kubik Technologies Inc. All rights reserved.</p>
          <button
            type="button"
            onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
            className="inline-flex items-center gap-1 hover:text-white transition-colors cursor-pointer"
          >
            Back to top <ArrowUp size={18} />
          </button>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
