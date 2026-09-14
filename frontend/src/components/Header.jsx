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
            <div className="p-2 rounded-xl bg-amber-400 text-black font-extrabold shadow-sm">
              <KubikLogoIcon size={24} />
            </div>
            <span className={`text-2xl font-black tracking-tight font-sans ${
              isDarkMode ? 'text-white' : 'text-zinc-900'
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
                        ? 'text-amber-400 font-extrabold' 
                        : 'text-amber-500 dark:text-amber-400 hover:text-amber-500 font-bold'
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
                      ? (isDarkMode ? 'text-amber-400 font-extrabold' : 'text-amber-600 font-extrabold')
                      : 'hover:text-amber-500'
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
            className={`px-5 py-2.5 rounded-full transition-all border font-bold ${
              isDarkMode 
                ? 'hover:bg-zinc-800 text-zinc-200 border-zinc-700' 
                : 'hover:bg-slate-100 text-slate-800 border-slate-300 bg-white shadow-xs'
            }`}
          >
            Log In
          </Link>

          <Link
            to="/users/register"
            className="px-6 py-2.5 rounded-full font-extrabold transition-all hover:scale-[1.02] active:scale-[0.98] shadow-md bg-amber-400 hover:bg-amber-300 text-black"
          >
            Sign Up & Ride
          </Link>
        </div>
      </div>
    </header>
  );
};

export default Header;

