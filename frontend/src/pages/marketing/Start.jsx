import { useEffect, useState } from "react";
import PageShell from "../../components/layout/PageShell";
import VoidHeroVideo from "../../components/marketing/VoidHeroVideo";
import HeroIntro from "../../components/marketing/landing/HeroIntro";
import FleetSection from "../../components/marketing/landing/FleetSection";
import DriverSection from "../../components/marketing/landing/DriverSection";
import SafetySection from "../../components/marketing/landing/SafetySection";
import { useTheme } from "../../context/ThemeContext";

const Start = () => {
  const { isDarkMode } = useTheme();
  const [mapReady, setMapReady] = useState(false);

  useEffect(() => {
    // Mount the heavy SVG map only after the browser finishes painting the text
    const id = "requestIdleCallback" in window
      ? requestIdleCallback(() => setMapReady(true), { timeout: 800 })
      : setTimeout(() => setMapReady(true), 100);
    return () => ("requestIdleCallback" in window ? cancelIdleCallback(id) : clearTimeout(id));
  }, []);

  return (
    <PageShell
      activePage="start"
      className={`min-h-[100dvh] min-h-[100svh] max-w-full overflow-x-clip ${
        isDarkMode
          ? 'bg-[#000000] text-white selection:bg-white selection:text-black'
          : 'day-home text-[#0F172A] selection:bg-[#0F172A] selection:text-white'
      }`}
    >
      {/* Hero Section */}
      <section className={`w-full min-h-[calc(100dvh-68px)] min-h-[calc(100svh-68px)] py-[4dvh] px-6 md:px-12 lg:px-16 relative overflow-hidden border-b flex items-center transition-colors duration-300 ${
        isDarkMode
          ? 'bg-[#000000] border-zinc-800 text-white'
          : 'day-hero border-slate-200 text-[#0F172A]'
      }`}>
        <div className="w-full max-w-full flex flex-col lg:flex-row items-center justify-between gap-10 lg:gap-16">
          <HeroIntro />

          {/* Right Column — map mounts after first paint */}
          <div className="flex-1 w-full h-full min-h-[420px] flex flex-col justify-center">
            {mapReady && <VoidHeroVideo isDarkMode={isDarkMode} />}
          </div>
        </div>
      </section>

      <FleetSection />
      <DriverSection />
      <SafetySection />
    </PageShell>
  );
};

export default Start;
