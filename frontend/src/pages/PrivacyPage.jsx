import Header from '../components/Header';
import Footer from '../components/Footer';
import { useTheme } from '../context/ThemeContext';

const PrivacyPage = () => {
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
          <span className="text-xs font-bold text-[#06C167] uppercase tracking-widest block mb-2">Legal Policy</span>
          <h1 className="text-3xl sm:text-5xl font-black tracking-tight mb-4">
            Privacy Policy
          </h1>
          <p className={`text-sm sm:text-base ${isDarkMode ? 'text-zinc-400' : 'text-slate-600'}`}>
            Last updated: September 14, 2026 • Effective Date: January 1, 2026
          </p>
        </div>

        <div className="space-y-8 text-sm sm:text-base leading-relaxed">
          <section className="space-y-3">
            <h2 className="text-xl font-bold">1. Information We Collect</h2>
            <p className={isDarkMode ? 'text-zinc-400' : 'text-slate-600'}>
              When you use Kubik, we collect personal information necessary to deliver safe, reliable ride-hailing services. This includes:
            </p>
            <ul className={`list-disc pl-6 space-y-2 ${isDarkMode ? 'text-zinc-400' : 'text-slate-600'}`}>
              <li><strong>Account Profile Data:</strong> Full name, phone number, email address, and profile picture.</li>
              <li><strong>Real-time Location Data:</strong> Precise GPS coordinates during trip requests and ongoing rides for live route tracking.</li>
              <li><strong>Transaction Data:</strong> Trip receipts, payment methods (UPI/Card), fare breakdowns, and promo history.</li>
              <li><strong>Technical Device Logs:</strong> IP address, device model, operating system version, and Socket.IO connection tokens.</li>
            </ul>
          </section>

          <section className="space-y-3">
            <h2 className="text-xl font-bold">2. How We Use Your Data</h2>
            <p className={isDarkMode ? 'text-zinc-400' : 'text-slate-600'}>
              We process your data strictly to fulfill ride dispatches, enhance passenger safety, and maintain system integrity:
            </p>
            <ul className={`list-disc pl-6 space-y-2 ${isDarkMode ? 'text-zinc-400' : 'text-slate-600'}`}>
              <li>Matching riders with nearby Captain partners using MongoDB spatial $geoNear indexing.</li>
              <li>Generating 4-digit security verification OTPs for safe trip commencement.</li>
              <li>Providing 24/7 live trip location sharing with trusted emergency contacts.</li>
              <li>Preventing fraudulent bookings and maintaining Captain vehicle verification standards.</li>
            </ul>
          </section>

          <section className="space-y-3">
            <h2 className="text-xl font-bold">3. Data Sharing & Security</h2>
            <p className={isDarkMode ? 'text-zinc-400' : 'text-slate-600'}>
              We do not sell personal data to third parties. We share limited location data with assigned Captain partners only during active trip dispatches. All database connections use SSL encryption and JWT authentication.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="text-xl font-bold">4. Your Privacy Rights</h2>
            <p className={isDarkMode ? 'text-zinc-400' : 'text-slate-600'}>
              You can access, update, or request full deletion of your account and trip history at any time through your Profile Settings or by contacting privacy@kubik.com.
            </p>
          </section>
        </div>
      </main>

      {/* Shared Footer */}
      <Footer />
    </div>
  );
};

export default PrivacyPage;
