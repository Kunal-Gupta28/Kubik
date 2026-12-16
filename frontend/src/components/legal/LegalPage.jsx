import { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import HighlightedTitle from "../common/HighlightedTitle";
import { useTheme } from "../../context/ThemeContext";
import PageShell from "../layout/PageShell";
import { mutedText } from "../../lib/theme";
import { ArrowUp, Check, Lightbulb } from "lucide-react";

// Shared layout for privacy, terms and accessibility:
// contents list, summary box and sections that fade in
const LegalPage = ({ eyebrow, title, subtitle, updated, summary = [], sections }) => {
  const { isDarkMode } = useTheme();
  const reducedMotion = useReducedMotion();
  const [activeId, setActiveId] = useState(sections[0].id);
  const [showTop, setShowTop] = useState(false);

  // The contents list follows the section being read
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => entries.forEach((entry) => entry.isIntersecting && setActiveId(entry.target.id)),
      { rootMargin: "-25% 0px -65% 0px" }
    );
    sections.forEach(({ id }) => observer.observe(document.getElementById(id)));
    return () => observer.disconnect();
  }, [sections]);

  useEffect(() => {
    const onScroll = () => setShowTop(window.scrollY > 600);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const muted = mutedText(isDarkMode);
  const card = isDarkMode ? "bg-[#121212] border-zinc-800" : "bg-white border-slate-200";
  const reveal = reducedMotion
    ? {}
    : { initial: { opacity: 0, y: 24 }, whileInView: { opacity: 1, y: 0 }, viewport: { once: true, amount: 0.15 }, transition: { duration: 0.4 } };
  const scrollTo = (id) =>
    document.getElementById(id).scrollIntoView({ behavior: reducedMotion ? "auto" : "smooth" });

  return (
    <PageShell>
      <main className="day-legal w-full px-6 md:px-12 lg:px-16 py-16 flex-1 space-y-10">
        <motion.div
          {...(reducedMotion ? {} : { initial: { opacity: 0, y: 16 }, animate: { opacity: 1, y: 0 } })}
          className="border-b pb-8 border-slate-200 dark:border-zinc-800"
        >
          <span className="text-xs font-bold text-[#06C167] uppercase tracking-widest block mb-2">{eyebrow}</span>
          <h1 className="text-3xl sm:text-5xl font-black tracking-tight mb-4"><HighlightedTitle>{title}</HighlightedTitle></h1>
          <p className={`text-sm sm:text-base ${muted}`}>{subtitle}</p>
          {updated && <p className={`text-xs mt-3 ${muted}`}>Last updated: {updated}</p>}
        </motion.div>

        <div className="lg:grid lg:grid-cols-[220px_minmax(0,1fr)] lg:gap-12 items-start">
          <nav aria-label="On this page" className="hidden lg:block sticky top-24">
            <p className={`text-xs font-bold uppercase tracking-widest mb-3 ${muted}`}>On this page</p>
            <ul className="space-y-1 border-l border-slate-200 dark:border-zinc-800">
              {sections.map(({ id, title: heading }, index) => (
                <li key={id}>
                  <button
                    type="button"
                    onClick={() => scrollTo(id)}
                    aria-current={activeId === id ? "true" : undefined}
                    className={`-ml-px w-full text-left pl-4 py-1.5 border-l-2 text-sm transition-colors cursor-pointer ${
                      activeId === id
                        ? "border-amber-500 text-amber-500 font-bold"
                        : `border-transparent hover:text-amber-500 ${muted}`
                    }`}
                  >
                    {index + 1}. {heading}
                  </button>
                </li>
              ))}
            </ul>
          </nav>

          <div className="space-y-8 text-sm sm:text-base leading-relaxed min-w-0">
            {summary.length > 0 && (
              <motion.aside {...reveal} className="p-6 rounded-3xl border border-amber-400/40 bg-amber-400/10">
                <h2 className="font-bold mb-3 flex items-center gap-2">
                  <Lightbulb className="text-amber-500" size={18} /> In short
                </h2>
                <ul className={`space-y-2 ${muted}`}>
                  {summary.map((line) => (
                    <li key={line} className="flex gap-2">
                      <Check className="text-amber-500" size={18} />
                      <span>{line}</span>
                    </li>
                  ))}
                </ul>
              </motion.aside>
            )}

            {sections.map((section, index) => (
              <motion.section key={section.id} id={section.id} {...reveal} className="space-y-3 scroll-mt-24" style={{ contentVisibility: "auto", containIntrinsicSize: "0 400px" }}>
                <h2 className="text-xl font-bold flex items-center gap-3">
                  <span className="w-8 h-8 shrink-0 rounded-full bg-amber-400 text-black text-sm font-black flex items-center justify-center">
                    {index + 1}
                  </span>
                  {section.title}
                </h2>
                {section.intro && <p className={muted}>{section.intro}</p>}

                {section.points && (
                  <ul className={`list-disc pl-6 space-y-2 ${muted}`}>
                    {section.points.map((point) => {
                      const [label, text] = Array.isArray(point) ? point : [null, point];
                      return (
                        <li key={text}>
                          {label && <strong className={isDarkMode ? "text-white" : "text-slate-900"}>{label}: </strong>}
                          {text}
                        </li>
                      );
                    })}
                  </ul>
                )}

                {section.table && (
                  <div className={`rounded-2xl border overflow-x-auto ${card}`}>
                    <table className="w-full text-sm text-left">
                      <thead>
                        <tr className="border-b border-slate-200 dark:border-zinc-800 text-xs">
                          {section.table.head.map((cell) => (
                            <th key={cell} className="px-4 py-3 whitespace-nowrap">{cell}</th>
                          ))}
                        </tr>
                      </thead>
                      <tbody>
                        {section.table.rows.map((row) => (
                          <tr key={row[0]} className="border-b last:border-b-0 border-slate-200 dark:border-zinc-800">
                            {row.map((cell, cellIndex) => (
                              <td key={cell} className={`px-4 py-3 ${cellIndex === 0 ? "font-bold font-mono text-xs whitespace-nowrap" : muted}`}>{cell}</td>
                            ))}
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                )}

                {section.cards && (
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
                    {section.cards.map((item) => (
                      <motion.div
                        key={item.title}
                        whileHover={reducedMotion ? undefined : { y: -4 }}
                        className={`p-5 rounded-2xl border transition-shadow hover:shadow-lg ${card}`}
                      >
                        {item.icon && <item.icon size={22} className="text-amber-500 mb-2" />}
                        <h3 className="font-bold text-base mb-1">{item.title}</h3>
                        <p className={`text-xs sm:text-sm ${muted}`}>{item.text}</p>
                      </motion.div>
                    ))}
                  </div>
                )}

                {section.outro && <p className={muted}>{section.outro}</p>}
              </motion.section>
            ))}
          </div>
        </div>
      </main>

      <AnimatePresence>
        {showTop && (
          <motion.button
            type="button"
            aria-label="Back to top"
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.8 }}
            onClick={() => window.scrollTo({ top: 0, behavior: reducedMotion ? "auto" : "smooth" })}
            className="fixed bottom-6 right-6 z-50 w-11 h-11 rounded-full bg-amber-400 text-black shadow-lg flex items-center justify-center cursor-pointer"
          >
            <ArrowUp size={20} />
          </motion.button>
        )}
      </AnimatePresence>
    </PageShell>
  );
};

export default LegalPage;
