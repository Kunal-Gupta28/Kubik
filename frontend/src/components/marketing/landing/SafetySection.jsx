import { Headphones, MapPin, ShieldCheck } from "lucide-react";
import HighlightedTitle from "../../common/HighlightedTitle";
import SafetyCard from "../SafetyCard";
import { useTheme } from "../../../context/ThemeContext";

const SAFETY_HIGHLIGHTS = [
  {
    icon: ShieldCheck,
    title: '100% Background Checks',
    text: 'All Captains must pass criminal background verification and vehicle safety inspections before taking trips.',
  },
  {
    icon: MapPin,
    title: 'Live GPS Trip Sharing',
    text: 'Share your live location and trip route with family or friends in real time so they know when you arrive safely.',
  },
  {
    icon: Headphones,
    title: '24/7 Safety Support',
    text: 'Access 24/7 dedicated safety support with emergency assistance built directly into the app.',
  },
];

const SafetySection = () => {
  const { isDarkMode } = useTheme();

  return (
    <section id="safety" className={`w-full max-w-full px-6 md:px-12 lg:px-16 py-[10dvh] transition-colors duration-300 ${
      isDarkMode ? 'bg-[#000000]' : 'bg-[#F8FAFC]'
    }`}>
      <div className="mb-14">
        <span className="text-xs font-bold text-amber-500 uppercase tracking-widest mb-2 block">Safety First Standard</span>
        <h2 className="text-3xl sm:text-5xl font-black tracking-tight mb-4">
          <HighlightedTitle phrase="safety">Your safety drives us</HighlightedTitle>
        </h2>
        <p className={`text-lg max-w-2xl ${
          isDarkMode ? 'text-zinc-400' : 'text-slate-600'
        }`}>
          Whether you're in the back seat or behind the wheel, your security is our top priority.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
        {SAFETY_HIGHLIGHTS.map((item) => (
          <SafetyCard key={item.title} {...item} />
        ))}
      </div>
    </section>
  );
};

export default SafetySection;
