import Header from "./Header";
import Footer from "./Footer";
import { useTheme } from "../../context/ThemeContext";

// Full height page with the site header and footer.
// className replaces the default colours for pages with their own look.
const PageShell = ({ activePage, className, children }) => {
  const { isDarkMode } = useTheme();
  const look = className ?? (isDarkMode ? "bg-[#050505] text-white" : "day-page text-[#0F172A]");

  return (
    <div className={`min-h-screen w-full flex flex-col font-sans transition-colors duration-300 ${look}`}>
      <Header activePage={activePage} />
      {children}
      <Footer />
    </div>
  );
};

export default PageShell;
