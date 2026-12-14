import { Link } from 'react-router-dom';
import KubikLogoIcon from '../common/KubikLogoIcon';
import { useTheme } from '../../context/ThemeContext';

const Footer = () => {
  const { isDarkMode } = useTheme();

  return (
    <footer className={`w-full max-w-full py-14 px-6 md:px-12 lg:px-16 border-t mt-auto transition-colors duration-300 ${
      isDarkMode ? 'bg-[#000000] text-white border-zinc-800' : 'day-footer bg-[#0F172A] text-white border-slate-900'
    }`}>
      <div className="w-full max-w-full flex flex-col justify-between gap-10">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6 pb-8 border-b border-slate-800/80">
          <Link to="/" className="flex items-center space-x-3 group">
            <KubikLogoIcon size={34} />
            <span className="text-2xl font-black text-white tracking-tight">Kubik</span>
          </Link>

          <div className="flex flex-wrap items-center gap-6 sm:gap-8 text-sm font-medium text-slate-400">
            <Link to="/ride" className="hover:text-white transition-colors">Ride</Link>
            <Link to="/categories" className="hover:text-white transition-colors">Categories</Link>
            <Link to="/drive" className="hover:text-white transition-colors">Drive</Link>
            <Link to="/safety" className="hover:text-white transition-colors">Safety</Link>
            <Link to="/architecture" className="hover:text-white transition-colors text-emerald-400 font-bold">Architecture</Link>
          </div>
        </div>

        <div className="flex flex-col sm:flex-row items-center justify-between text-xs sm:text-sm text-slate-400 gap-4">
          <p>© 2026 Kubik Technologies Inc. All rights reserved.</p>
          <div className="flex items-center space-x-6">
            <Link to="/privacy" className="hover:text-white transition-colors">Privacy</Link>
            <span>·</span>
            <Link to="/accessibility" className="hover:text-white transition-colors">Accessibility</Link>
            <span>·</span>
            <Link to="/terms" className="hover:text-white transition-colors">Terms</Link>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
