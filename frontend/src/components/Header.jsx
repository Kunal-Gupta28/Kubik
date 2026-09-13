import { Link } from 'react-router-dom';
import DarkModeToggle from './DarkModeToggle';
import KubikLogoIcon from './KubikLogoIcon';
import { useTheme } from '../context/ThemeContext';

const Header = ({ activePage = '' }) => {
  const { isDarkMode } = useTheme();

  const navItems = [
    { id: 'ride', label: 'Ride', path: '/ride' },
    { id: 'categories', label: 'Categories', path: '/categories' },
    { id: 'drive', label: 'Drive', path: '/drive' },
    { id: 'safety', label: 'Safety', path: '/safety' },
    { id: 'architecture', label: 'Architecture', path: '/architecture', isTech: true },
  ];

  return (
    <header className={`w-full sticky top-0 z-50 border-b h-[68px] transition-colors duration-300 backdrop-blur-2xl ${
      isDarkMode 
        ? 'bg-[#000000]/90 border-zinc-800 text-white' 
        : 'bg-white/85 border-slate-200/80 text-[#0F172A] shadow-xs'
    }`}>
      <div className="w-full max-w-full px-6 md:px-12 lg:px-16 h-full flex items-center justify-between">
        {/* Logo & Main Nav */}
        <div className="flex items-center space-x-8 lg:space-x-12">
          <Link to="/" className="flex items-center space-x-3 group">
            <div className={`p-1.5 rounded-xl border transition-all ${
              isDarkMode 
                ? 'bg-zinc-900 border-zinc-800' 
                : 'bg-[#0F172A] text-white border-[#0F172A] shadow-md'
            }`}>
              <KubikLogoIcon size={32} />
            </div>
            <span className={`text-2xl font-black tracking-tight font-sans ${
              isDarkMode ? 'text-white' : 'text-[#0F172A]'
            }`}>Kubik</span>
          </Link>

          <nav className={`hidden md:flex items-center space-x-8 text-sm font-semibold ${
            isDarkMode ? 'text-zinc-400' : 'text-slate-600'
          }`}>
            {navItems.map((item) => {
              const isActive = activePage === item.id;
              if (item.isTech) {
                return (
                  <Link
                    key={item.id}
                    to={item.path}
                    className={`flex items-center space-x-1.5 transition-colors ${
                      isActive 
                        ? 'text-emerald-500 font-extrabold' 
                        : 'text-emerald-600 dark:text-emerald-400 hover:text-emerald-500 font-bold'
                    }`}
                  >
                    <i className="ri-code-s-slash-line text-base"></i>
                    <span>{item.label}</span>
                  </Link>
                );
              }
              return (
                <Link
                  key={item.id}
                  to={item.path}
                  className={`transition-colors ${
                    isActive
                      ? (isDarkMode ? 'text-white font-extrabold' : 'text-[#0F172A] font-extrabold')
                      : 'hover:text-emerald-600 dark:hover:text-emerald-400'
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>
        </div>

        {/* Right Action Menu */}
        <div className="flex items-center space-x-4 text-sm font-medium">
          <div className="mr-2">
            <DarkModeToggle />
          </div>

          <Link
            to="/users/login"
            className={`px-5 py-2.5 rounded-full transition-all border font-semibold ${
              isDarkMode 
                ? 'hover:bg-zinc-800 text-zinc-200 border-transparent' 
                : 'hover:bg-slate-100 text-slate-800 border-slate-200 bg-white shadow-xs'
            }`}
          >
            Log in
          </Link>

          <Link
            to="/users/signup"
            className={`px-6 py-2.5 rounded-full font-bold transition-all hover:scale-[1.02] active:scale-[0.98] shadow-md ${
              isDarkMode 
                ? 'bg-white text-black hover:bg-zinc-200' 
                : 'bg-[#0F172A] text-white hover:bg-slate-800 shadow-slate-900/10'
            }`}
          >
            Sign up
          </Link>
        </div>
      </div>
    </header>
  );
};

export default Header;
