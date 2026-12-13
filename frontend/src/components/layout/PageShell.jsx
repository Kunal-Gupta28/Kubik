import Header from "./Header";
import Footer from "./Footer";
import { useTheme } from "../../context/ThemeContext";

// Full height page with the site header and footer
const PageShell = ({ activePage, children }) => {
  const { isDarkMode } = useTheme();

  return (
    <div className={`min-h-screen w-full flex flex-col font-sans transition-colors duration-300 ${
      isDarkMode ? "bg-[#050505] text-white" : "bg-[#F8FAFC] text-[#0F172A]"
    }`}>
      <Header activePage={activePage} />
      {children}
      <Footer />
    </div>
  );
};

export default PageShell;
