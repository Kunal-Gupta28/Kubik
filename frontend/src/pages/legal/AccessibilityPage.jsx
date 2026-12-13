import LegalPage from '../../components/legal/LegalPage';
import { useTheme } from '../../context/ThemeContext';
import { mutedText } from "../../lib/theme";

const AccessibilityPage = () => {
  const { isDarkMode } = useTheme();

  return (
    <LegalPage
      eyebrow="Inclusive Transit"
      title="Accessibility Commitment"
      subtitle="Ensuring seamless mobility access for everyone across all web and mobile interfaces."
    >
      <section className="space-y-3">
        <h2 className="text-xl font-bold">1. Our Accessibility Standards</h2>
        <p className={mutedText(isDarkMode)}>
          Kubik is committed to providing digital accessibility for people of all abilities. We continuously apply relevant Web Content Accessibility Guidelines (WCAG 2.1 Level AA) across our design system.
        </p>
      </section>

      <section className="space-y-3">
        <h2 className="text-xl font-bold">2. Key Inclusive Design Features</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
          <div className={`p-5 rounded-2xl border ${isDarkMode ? 'bg-[#121212] border-zinc-800' : 'bg-white border-slate-200'}`}>
            <i className="ri-contrast-2-line text-2xl text-[#06C167] mb-2 block"></i>
            <h3 className="font-bold text-base mb-1">High-Contrast Dual Themes</h3>
            <p className={`text-xs ${mutedText(isDarkMode)}`}>
              Ultra-crisp Slate (`#F8FAFC`) light mode and high-contrast Pitch Black (`#050505`) dark mode designed for legibility in bright sunlight or night conditions.
            </p>
          </div>

          <div className={`p-5 rounded-2xl border ${isDarkMode ? 'bg-[#121212] border-zinc-800' : 'bg-white border-slate-200'}`}>
            <i className="ri-text-spacing text-2xl text-blue-500 mb-2 block"></i>
            <h3 className="font-bold text-base mb-1">Dynamic Typography</h3>
            <p className={`text-xs ${mutedText(isDarkMode)}`}>
              Scalable rem typography supporting browser font scaling and screen reader voice navigation.
            </p>
          </div>

          <div className={`p-5 rounded-2xl border ${isDarkMode ? 'bg-[#121212] border-zinc-800' : 'bg-white border-slate-200'}`}>
            <i className="ri-wheelchair-line text-2xl text-purple-500 mb-2 block"></i>
            <h3 className="font-bold text-base mb-1">Wheelchair-Accessible Fleet</h3>
            <p className={`text-xs ${mutedText(isDarkMode)}`}>
              Filter vehicle options for wheelchair-accessible vehicles and captains trained in mobility assistance.
            </p>
          </div>

          <div className={`p-5 rounded-2xl border ${isDarkMode ? 'bg-[#121212] border-zinc-800' : 'bg-white border-slate-200'}`}>
            <i className="ri-keyboard-line text-2xl text-amber-500 mb-2 block"></i>
            <h3 className="font-bold text-base mb-1">Keyboard Navigation</h3>
            <p className={`text-xs ${mutedText(isDarkMode)}`}>
              Full focus states (`focus:outline-none focus:ring-2`) enabling complete booking controls via keyboard inputs.
            </p>
          </div>
        </div>
      </section>

      <section className="space-y-3">
        <h2 className="text-xl font-bold">3. Feedback & Assistive Support</h2>
        <p className={mutedText(isDarkMode)}>
          If you experience any accessibility barriers while using Kubik, please reach out to our team at accessibility@kubik.com.
        </p>
      </section>
    </LegalPage>
  );
};

export default AccessibilityPage;
