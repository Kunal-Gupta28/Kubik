import HighlightedTitle from "../common/HighlightedTitle";
import { useTheme } from '../../context/ThemeContext';
import PageShell from "../layout/PageShell";
import { mutedText } from "../../lib/theme";

// Shared layout for privacy, terms and accessibility
const LegalPage = ({ eyebrow, title, subtitle, children }) => {
  const { isDarkMode } = useTheme();

  return (
    <PageShell>

      <main className="day-legal max-w-4xl mx-auto px-6 md:px-12 py-16 w-full flex-1 space-y-10">
        <div className="border-b pb-8 border-slate-200 dark:border-zinc-800">
          <span className="text-xs font-bold text-[#06C167] uppercase tracking-widest block mb-2">{eyebrow}</span>
          <h1 className="text-3xl sm:text-5xl font-black tracking-tight mb-4"><HighlightedTitle>{title}</HighlightedTitle></h1>
          <p className={`text-sm sm:text-base ${mutedText(isDarkMode)}`}>
            {subtitle}
          </p>
        </div>

        <div className="space-y-8 text-sm sm:text-base leading-relaxed">{children}</div>
      </main>

    </PageShell>
  );
};

export default LegalPage;
