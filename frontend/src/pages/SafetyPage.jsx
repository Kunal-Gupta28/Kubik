import { Link } from 'react-router-dom';
import Header from '../components/Header';
import Footer from '../components/Footer';
import { useTheme } from '../context/ThemeContext';

const safetyPillars = [
  {
    title: '100% Verified Captains',
    desc: 'Every driver partner undergoes background checks, driving record verification, and vehicle safety audits before accepting their first trip.',
    icon: 'ri-shield-check-fill'
  },
  {
    title: 'Live GPS Route Tracking',
    desc: 'Share your real-time GPS location and trip ETA with family or emergency contacts with a single tap in the app.',
    icon: 'ri-map-pin-user-fill'
  },
  {
    title: '24/7 Safety Incident Team',
    desc: 'Access 24/7 dedicated safety dispatchers and instant emergency assistance integrated directly into the trip screen.',
    icon: 'ri-customer-service-2-fill'
  },
  {
    title: '6-Digit SafeRide™ OTP Start',
    desc: 'Never get in the wrong vehicle. Trip dispatch starts only after your captain verifies your unique 6-digit SafeRide™ security PIN.',
    icon: 'ri-lock-2-fill'
  }
];

const SafetyPage = () => {
  const { isDarkMode } = useTheme();

  return (
    <div className={`min-h-screen w-full flex flex-col font-sans transition-colors duration-300 ${
      isDarkMode ? 'bg-[#050505] text-white' : 'bg-[#F8FAFC] text-[#0F172A]'
    }`}>
      {/* Header */}
      <Header activePage="safety" />

      {/* Safety Section */}
      <main className="max-w-6xl mx-auto px-6 md:px-12 py-16 w-full space-y-16">
        <div className="text-center max-w-2xl mx-auto">
          <span className="text-xs font-bold text-amber-500 uppercase tracking-widest block mb-2">Safety Standards</span>
          <h1 className="text-4xl sm:text-6xl font-black tracking-tight mb-4">
            Your Safety Drives Us
          </h1>
          <p className={`text-base sm:text-lg ${isDarkMode ? 'text-zinc-400' : 'text-slate-600'}`}>
            Built-in protection standards designed to keep riders and captain partners safe before, during, and after every trip.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {safetyPillars.map((pillar, idx) => (
            <div
              key={idx}
              className={`p-8 rounded-3xl border transition-all ${
                isDarkMode ? 'bg-[#090A0C] border-zinc-800/80 hover:border-amber-500/30' : 'bg-white border-slate-200 shadow-sm hover:shadow-md'
              }`}
            >
              <div className="w-12 h-12 rounded-2xl bg-amber-500/15 text-amber-500 flex items-center justify-center text-2xl mb-6 border border-amber-500/30">
                <i className={pillar.icon}></i>
              </div>
              <h3 className="text-2xl font-bold mb-2">{pillar.title}</h3>
              <p className={`text-sm leading-relaxed ${isDarkMode ? 'text-zinc-400' : 'text-slate-600'}`}>
                {pillar.desc}
              </p>
            </div>
          ))}
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default SafetyPage;
