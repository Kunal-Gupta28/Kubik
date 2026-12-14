import LegalPage from '../../components/legal/LegalPage';
import { useTheme } from '../../context/ThemeContext';
import { mutedText } from "../../lib/theme";

const TermsPage = () => {
  const { isDarkMode } = useTheme();

  return (
    <LegalPage
      eyebrow="User Agreement"
      title="Terms of Service"
      subtitle="Last updated: September 14, 2026 • Please read these terms carefully before requesting rides."
    >
      <section className="space-y-3">
        <h2 className="text-xl font-bold">1. Agreement to Terms</h2>
        <p className={mutedText(isDarkMode)}>
          By creating an account or requesting rides through Kubik Technologies Inc., you agree to be bound by these Terms of Service. If you do not agree, you may not access or use the platform.
        </p>
      </section>

      <section className="space-y-3">
        <h2 className="text-xl font-bold">2. Booking & Upfront Fares</h2>
        <ul className={`list-disc pl-6 space-y-2 ${mutedText(isDarkMode)}`}>
          <li>All fares displayed prior to trip confirmation are upfront estimates based on distance matrix standards.</li>
          <li>Fares may be adjusted if the passenger requests route changes, extra stops, or encounters significant tolls.</li>
          <li>Trip dispatches commence only after 4-digit security PIN validation between rider and Captain partner.</li>
        </ul>
      </section>

      <section className="space-y-3">
        <h2 className="text-xl font-bold">3. Cancellation & No-Show Policy</h2>
        <p className={mutedText(isDarkMode)}>
          Free cancellations are permitted within 2 minutes of captain assignment. Cancellations after 2 minutes or captain arrival at pickup point may incur a minimal cancellation fee credited to the driver.
        </p>
      </section>

      <section className="space-y-3">
        <h2 className="text-xl font-bold">4. User & Captain Conduct</h2>
        <p className={mutedText(isDarkMode)}>
          Kubik maintains a zero-tolerance policy for harassment, discrimination, or unsafe behavior. Accounts violating community guidelines will face immediate suspension.
        </p>
      </section>
    </LegalPage>
  );
};

export default TermsPage;
