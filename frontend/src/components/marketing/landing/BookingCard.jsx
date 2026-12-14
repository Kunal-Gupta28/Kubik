import { useState } from "react";
import RidePanel from "./RidePanel";
import DrivePanel from "./DrivePanel";
import { useTheme } from "../../../context/ThemeContext";

const MODE_TABS = [
  { id: 'ride', label: 'Request Ride', icon: 'ri-car-fill' },
  { id: 'drive', label: 'Drive & Earn', icon: 'ri-steering-2-line' },
];

const BookingCard = ({ search, onBook, onWatchStory }) => {
  const { isDarkMode } = useTheme();
  const [activeTab, setActiveTab] = useState('ride'); // 'ride' | 'drive'

  return (
    <div className={`w-full lg:w-[420px] xl:w-[440px] shrink-0 border rounded-3xl p-5 sm:p-6 transition-all duration-300 ${
      isDarkMode 
        ? 'bg-[#0d0d12]/95 border-zinc-800/90 text-white shadow-2xl backdrop-blur-2xl' 
        : 'day-panel bg-white border-slate-200 text-[#0F172A] backdrop-blur-2xl'
    }`}>
      {/* Segmented Mode Switcher Tabs */}
      <div className="grid grid-cols-2 gap-1 p-1 rounded-2xl border mb-5 bg-slate-100/90 dark:bg-zinc-900/90 border-slate-200/80 dark:border-zinc-800">
        {MODE_TABS.map((tab) => (
          <button
            key={tab.id}
            type="button"
            onClick={() => setActiveTab(tab.id)}
            className={`py-2 px-3 rounded-xl text-xs sm:text-sm font-extrabold transition-all flex items-center justify-center space-x-2 cursor-pointer ${
              activeTab === tab.id
                ? (isDarkMode ? 'bg-zinc-800 text-white shadow-sm' : 'bg-white text-slate-900 shadow-sm border border-slate-200/80')
                : (isDarkMode ? 'text-zinc-400 hover:text-white' : 'text-slate-500 hover:text-slate-900')
            }`}
          >
            <i className={`${tab.icon} text-amber-500 text-base`}></i>
            <span>{tab.label}</span>
          </button>
        ))}
      </div>

      {activeTab === 'ride' ? (
        <RidePanel search={search} onBook={onBook} onWatchStory={onWatchStory} />
      ) : (
        <DrivePanel />
      )}
    </div>
  );
};

export default BookingCard;
