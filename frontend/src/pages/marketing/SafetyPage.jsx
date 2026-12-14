import HighlightedTitle from "../../components/common/HighlightedTitle";
import { Link } from 'react-router-dom';
import FeatureCard from '../../components/marketing/FeatureCard';
import { useTheme } from '../../context/ThemeContext';
import PageShell from "../../components/layout/PageShell";
import { mutedText } from "../../lib/theme";
import Eyebrow from "../../components/marketing/Eyebrow";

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
    <PageShell activePage="safety">

      {/* Safety Section */}
      <main className="max-w-6xl mx-auto px-6 md:px-12 py-16 w-full space-y-16">
        <div className="text-center max-w-2xl mx-auto">
          <Eyebrow>Safety Standards</Eyebrow>
          <h1 className="text-4xl sm:text-6xl font-black tracking-tight mb-4">
            <HighlightedTitle phrase="Safety">Your Safety Drives Us</HighlightedTitle>
          </h1>
          <p className={`text-base sm:text-lg ${mutedText(isDarkMode)}`}>
            Built-in protection standards designed to keep riders and captain partners safe before, during, and after every trip.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {safetyPillars.map((pillar) => (
            <FeatureCard key={pillar.title} {...pillar} />
          ))}
        </div>
      </main>

    </PageShell>
  );
};

export default SafetyPage;
