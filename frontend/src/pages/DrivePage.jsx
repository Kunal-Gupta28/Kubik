import { Link } from 'react-router-dom';
import Header from '../components/Header';
import Footer from '../components/Footer';
import { useTheme } from '../context/ThemeContext';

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
    <div className={`min-h-screen w-full flex flex-col font-sans transition-colors duration-300 ${
      isDarkMode ? 'bg-[#050505] text-white' : 'bg-[#F8FAFC] text-[#0F172A]'
    }`}>
      {/* Header */}
      <Header activePage="drive" />

      {/* Drive Section */}
      <main className="max-w-6xl mx-auto px-6 md:px-12 py-16 w-full space-y-16">
        <div className="text-center max-w-2xl mx-auto">
          <span className="text-xs font-bold text-amber-500 uppercase tracking-widest block mb-2">Captain Partner Program</span>
          <h1 className="text-4xl sm:text-6xl font-black tracking-tight mb-4">
            Drive & Earn with Kubik
          </h1>
          <p className={`text-base sm:text-lg ${isDarkMode ? 'text-zinc-400' : 'text-slate-600'}`}>
            Join 10,000+ driver partners earning higher daily income with low commissions and instant cashouts.
          </p>

          <div className="flex items-center justify-center space-x-4 pt-8">
            <Link
              to="/captains/signup"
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
          {captainBenefits.map((benefit, idx) => (
            <div
              key={idx}
              className={`p-8 rounded-3xl border transition-all ${
                isDarkMode ? 'bg-[#090A0C] border-zinc-800/80 hover:border-amber-500/30' : 'bg-white border-slate-200 shadow-sm hover:shadow-md'
              }`}
            >
              <div className="w-12 h-12 rounded-2xl bg-amber-500/15 text-amber-500 flex items-center justify-center text-2xl mb-6 border border-amber-500/30">
                <i className={benefit.icon}></i>
              </div>
              <h3 className="text-2xl font-bold mb-2">{benefit.title}</h3>
              <p className={`text-sm leading-relaxed ${isDarkMode ? 'text-zinc-400' : 'text-slate-600'}`}>
                {benefit.desc}
              </p>
            </div>
          ))}
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default DrivePage;
