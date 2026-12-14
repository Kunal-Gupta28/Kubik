import { useState } from "react";
import { useNavigate } from "react-router-dom";
import Header from "../../components/layout/Header";
import Footer from "../../components/layout/Footer";
import VoidHeroVideo from "../../components/marketing/VoidHeroVideo";
import CatCabStoryModal from "../../components/marketing/CatCabStoryModal";
import BookingCard from "../../components/marketing/landing/BookingCard";
import FleetSection from "../../components/marketing/landing/FleetSection";
import DriverSection from "../../components/marketing/landing/DriverSection";
import SafetySection from "../../components/marketing/landing/SafetySection";
import { useTheme } from "../../context/ThemeContext";
import { useFareSearch } from "../../hooks/useFareSearch";

const Start = () => {
  const navigate = useNavigate();
  const { isDarkMode } = useTheme();
  const search = useFareSearch();
  const { pickup, destination, selectedVehicle, setSelectedVehicle, commitBooking } = search;
  const [isCatStoryOpen, setIsCatStoryOpen] = useState(false);

  const handleBookNow = (vehicleId) => {
    const chosen = commitBooking(vehicleId);
    const bookingState = { pickup, destination, vehicle: chosen.id };
    navigate('/home', { state: bookingState }); // route guard redirects to login
  };

  return (
    <div className={`min-h-[100dvh] min-h-[100svh] w-full max-w-full flex flex-col font-sans transition-colors duration-300 overflow-x-hidden ${
      isDarkMode 
        ? 'bg-[#000000] text-white selection:bg-white selection:text-black' 
        : 'day-home text-[#0F172A] selection:bg-[#0F172A] selection:text-white'
    }`}>
      {/* Header */}
      <Header activePage="start" />

      {/* Hero Section */}
      <section id="ride-box" className={`w-full min-h-[calc(100dvh-68px)] min-h-[calc(100svh-68px)] py-[4dvh] px-6 md:px-12 lg:px-16 relative overflow-hidden border-b flex items-center transition-colors duration-300 ${
        isDarkMode 
          ? 'bg-[#000000] border-zinc-800 text-white' 
          : 'day-hero border-slate-200 text-[#0F172A]'
      }`}>
        <div className="w-full max-w-full flex flex-col lg:flex-row items-center justify-between gap-10 lg:gap-16">
          <BookingCard search={search} onBook={handleBookNow} onWatchStory={() => setIsCatStoryOpen(true)} />

          {/* Right Column Video Animation Showcase */}
          <div className="flex-1 w-full h-full min-h-[420px] flex flex-col justify-center">
            <VoidHeroVideo isDarkMode={isDarkMode} />
          </div>
        </div>
      </section>

      <FleetSection
        selectedVehicle={selectedVehicle}
        onSelect={(vehicleId) => {
          setSelectedVehicle(vehicleId);
          handleBookNow(vehicleId);
        }}
      />
      <DriverSection />
      <SafetySection />

      <CatCabStoryModal isOpen={isCatStoryOpen} onClose={() => setIsCatStoryOpen(false)} />
      <Footer />
    </div>
  );
};

export default Start;
