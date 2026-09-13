import Header from '../components/Header';
import Footer from '../components/Footer';
import { useTheme } from '../context/ThemeContext';

const TermsPage = () => {
  const { isDarkMode } = useTheme();

  return (
    <div className={`min-h-screen w-full flex flex-col font-sans transition-colors duration-300 ${
      isDarkMode ? 'bg-[#050505] text-white' : 'bg-[#F8FAFC] text-[#0F172A]'
    }`}>
      {/* Header */}
      <Header />

      {/* Main Content */}
      <main className="max-w-4xl mx-auto px-6 md:px-12 py-16 w-full flex-1 space-y-10">
        <div className="border-b pb-8 border-slate-200 dark:border-zinc-800">
          <span className="text-xs font-bold text-[#06C167] uppercase tracking-widest block mb-2">User Agreement</span>
          <h1 className="text-3xl sm:text-5xl font-black tracking-tight mb-4">
            Terms of Service
          </h1>
          <p className={`text-sm sm:text-base ${isDarkMode ? 'text-zinc-400' : 'text-slate-600'}`}>
            Last updated: September 14, 2026 • Please read these terms carefully before requesting rides.
          </p>
        </div>

        <div className="space-y-8 text-sm sm:text-base leading-relaxed">
          <section className="space-y-3">
            <h2 className="text-xl font-bold">1. Agreement to Terms</h2>
            <p className={isDarkMode ? 'text-zinc-400' : 'text-slate-600'}>
              By creating an account or requesting rides through Kubik Technologies Inc., you agree to be bound by these Terms of Service. If you do not agree, you may not access or use the platform.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="text-xl font-bold">2. Booking & Upfront Fares</h2>
            <ul className={`list-disc pl-6 space-y-2 ${isDarkMode ? 'text-zinc-400' : 'text-slate-600'}`}>
              <li>All fares displayed prior to trip confirmation are upfront estimates based on distance matrix standards.</li>
              <li>Fares may be adjusted if the passenger requests route changes, extra stops, or encounters significant tolls.</li>
              <li>Trip dispatches commence only after 4-digit security PIN validation between rider and Captain partner.</li>
            </ul>
          </section>

          <section className="space-y-3">
            <h2 className="text-xl font-bold">3. Cancellation & No-Show Policy</h2>
            <p className={isDarkMode ? 'text-zinc-400' : 'text-slate-600'}>
              Free cancellations are permitted within 2 minutes of captain assignment. Cancellations after 2 minutes or captain arrival at pickup point may incur a minimal cancellation fee credited to the driver.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="text-xl font-bold">4. User & Captain Conduct</h2>
            <p className={isDarkMode ? 'text-zinc-400' : 'text-slate-600'}>
              Kubik maintains a zero-tolerance policy for harassment, discrimination, or unsafe behavior. Accounts violating community guidelines will face immediate suspension.
            </p>
          </section>
        </div>
      </main>

      {/* Shared Footer */}
      <Footer />
    </div>
  );
};

export default TermsPage;
