import Header from '../components/Header';
import Footer from '../components/Footer';
import { useTheme } from '../context/ThemeContext';

const AccessibilityPage = () => {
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
          <span className="text-xs font-bold text-[#06C167] uppercase tracking-widest block mb-2">Inclusive Transit</span>
          <h1 className="text-3xl sm:text-5xl font-black tracking-tight mb-4">
            Accessibility Commitment
          </h1>
          <p className={`text-sm sm:text-base ${isDarkMode ? 'text-zinc-400' : 'text-slate-600'}`}>
            Ensuring seamless mobility access for everyone across all web and mobile interfaces.
          </p>
        </div>

        <div className="space-y-8 text-sm sm:text-base leading-relaxed">
          <section className="space-y-3">
            <h2 className="text-xl font-bold">1. Our Accessibility Standards</h2>
            <p className={isDarkMode ? 'text-zinc-400' : 'text-slate-600'}>
              Kubik is committed to providing digital accessibility for people of all abilities. We continuously apply relevant Web Content Accessibility Guidelines (WCAG 2.1 Level AA) across our design system.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="text-xl font-bold">2. Key Inclusive Design Features</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
              <div className={`p-5 rounded-2xl border ${isDarkMode ? 'bg-[#121212] border-zinc-800' : 'bg-white border-slate-200'}`}>
                <i className="ri-contrast-2-line text-2xl text-[#06C167] mb-2 block"></i>
                <h3 className="font-bold text-base mb-1">High-Contrast Dual Themes</h3>
                <p className={`text-xs ${isDarkMode ? 'text-zinc-400' : 'text-slate-600'}`}>
                  Ultra-crisp Slate (`#F8FAFC`) light mode and high-contrast Pitch Black (`#050505`) dark mode designed for legibility in bright sunlight or night conditions.
                </p>
              </div>

              <div className={`p-5 rounded-2xl border ${isDarkMode ? 'bg-[#121212] border-zinc-800' : 'bg-white border-slate-200'}`}>
                <i className="ri-text-spacing text-2xl text-blue-500 mb-2 block"></i>
                <h3 className="font-bold text-base mb-1">Dynamic Typography</h3>
                <p className={`text-xs ${isDarkMode ? 'text-zinc-400' : 'text-slate-600'}`}>
                  Scalable rem typography supporting browser font scaling and screen reader voice navigation.
                </p>
              </div>

              <div className={`p-5 rounded-2xl border ${isDarkMode ? 'bg-[#121212] border-zinc-800' : 'bg-white border-slate-200'}`}>
                <i className="ri-wheelchair-line text-2xl text-purple-500 mb-2 block"></i>
                <h3 className="font-bold text-base mb-1">Wheelchair-Accessible Fleet</h3>
                <p className={`text-xs ${isDarkMode ? 'text-zinc-400' : 'text-slate-600'}`}>
                  Filter vehicle options for wheelchair-accessible vehicles and captains trained in mobility assistance.
                </p>
              </div>

              <div className={`p-5 rounded-2xl border ${isDarkMode ? 'bg-[#121212] border-zinc-800' : 'bg-white border-slate-200'}`}>
                <i className="ri-keyboard-line text-2xl text-amber-500 mb-2 block"></i>
                <h3 className="font-bold text-base mb-1">Keyboard Navigation</h3>
                <p className={`text-xs ${isDarkMode ? 'text-zinc-400' : 'text-slate-600'}`}>
                  Full focus states (`focus:outline-none focus:ring-2`) enabling complete booking controls via keyboard inputs.
                </p>
              </div>
            </div>
          </section>

          <section className="space-y-3">
            <h2 className="text-xl font-bold">3. Feedback & Assistive Support</h2>
            <p className={isDarkMode ? 'text-zinc-400' : 'text-slate-600'}>
              If you experience any accessibility barriers while using Kubik, please reach out to our team at accessibility@kubik.com.
            </p>
          </section>
        </div>
      </main>

      {/* Shared Footer */}
      <Footer />
    </div>
  );
};

export default AccessibilityPage;
