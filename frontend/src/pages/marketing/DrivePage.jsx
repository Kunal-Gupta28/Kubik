import HighlightedTitle from "../../components/common/HighlightedTitle";
import { Link } from 'react-router-dom';
import FeatureCard from '../../components/marketing/FeatureCard';
import { useTheme } from '../../context/ThemeContext';
import PageShell from "../../components/layout/PageShell";
import { mutedText } from "../../lib/theme";
import Eyebrow from "../../components/marketing/Eyebrow";

const captainBenefits = [
  {
    title: 'Industry-Lowest Commission',
    desc: 'Keep up to 85%+ of your trip fares with transparent pricing and no hidden deduction fees.',
    icon: 'ri-money-rupee-circle-line'
  },
  {
    title: 'Instant Bank Cashouts',
    desc: 'Transfer your daily earnings directly to your UPI or bank account anytime 24/7.',
    icon: 'ri-wallet-3-line'
  },
  {
    title: 'Flexible Working Hours',
    desc: 'Be your own boss. Turn online whenever you choose and work on your own schedule.',
    icon: 'ri-time-line'
  },
  {
    title: '24/7 Dedicated Support',
    desc: 'Access emergency SOS assistance, roadside dispatch support, and in-app captain assistance.',
    icon: 'ri-[#06C167] ri-customer-service-2-line'
  }
];

const DrivePage = () => {
  const { isDarkMode } = useTheme();

  return (
    <PageShell activePage="drive">

      {/* Drive Section */}
      <main className="max-w-6xl mx-auto px-6 md:px-12 py-16 w-full space-y-16">
        <div className="text-center max-w-2xl mx-auto">
          <Eyebrow>Captain Partner Program</Eyebrow>
          <h1 className="text-4xl sm:text-6xl font-black tracking-tight mb-4">
            <HighlightedTitle phrase="Drive & Earn">Drive & Earn with Kubik</HighlightedTitle>
          </h1>
          <p className={`text-base sm:text-lg ${mutedText(isDarkMode)}`}>
            Join 10,000+ driver partners earning higher daily income with low commissions and instant cashouts.
          </p>

          <div className="drive-actions flex items-center justify-center space-x-4 pt-8">
            <Link
              to="/captains/register"
              className="px-8 py-4 rounded-2xl font-extrabold text-base bg-amber-500 hover:bg-amber-400 text-black shadow-lg shadow-amber-500/25 btn-shimmer btn-interactive btn-icon-slide cursor-pointer flex items-center space-x-2"
            >
              <span>Register as Captain</span>
              <i className="ri-arrow-right-line text-lg btn-icon-target"></i>
            </Link>
            <Link
              to="/captains/login"
              className={`px-8 py-4 rounded-2xl font-bold text-base border transition-all btn-interactive ${
                isDarkMode ? 'bg-zinc-900 border-zinc-800 text-zinc-200 hover:bg-zinc-800' : 'bg-white border-slate-200 text-slate-800 hover:bg-slate-100'
              }`}
            >
              Captain Login
            </Link>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {captainBenefits.map((benefit) => (
            <FeatureCard key={benefit.title} {...benefit} />
          ))}
        </div>
      </main>

    </PageShell>
  );
};

export default DrivePage;
