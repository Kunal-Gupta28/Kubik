import { useNavigate, useLocation } from "react-router-dom";
import CityMapHero from "../components/marketing/hero/CityMapHero";
import { useTheme } from "../context/ThemeContext";
import "./not-found.css";
import DarkModeToggle from "../components/common/DarkModeToggle";
import KubikLogoIcon from "../components/common/KubikLogoIcon";

const NotFound = () => {
  const { isDarkMode } = useTheme();
  const navigate = useNavigate();
  const location = useLocation();

  let lastPage = null;
  try { lastPage = sessionStorage.getItem("kubik:last-page"); } catch { /* Optional storage. */ }
  const safeLastPage = lastPage?.startsWith("/") && !lastPage.startsWith("//") &&
    lastPage !== location.pathname + location.search + location.hash;
  const canGoBack = window.history.state?.idx > 0 || safeLastPage;
  const goBack = () => {
    if (safeLastPage) navigate(lastPage, { replace: true });
    else if (window.history.state?.idx > 0) navigate(-1);
  };

  return (
    <main className="not-found day-missing min-h-[100dvh] bg-slate-50 dark:bg-[#050505] text-slate-900 dark:text-white flex flex-col p-5 sm:p-8">
      <header className="flex items-center justify-between gap-4">
        <button type="button" onClick={goBack} disabled={!canGoBack} aria-label="Return to previous page" className="flex items-center gap-3 font-extrabold text-xl">
          <KubikLogoIcon size={36} /> Kubik
        </button>
        <DarkModeToggle />
      </header>
      <div className="not-found__layout">
        <section className="not-found__message">

        <div aria-hidden="true" className="relative mb-6">
          <span className="text-[90px] sm:text-[120px] font-black tracking-tighter leading-none text-amber-400">404</span>
          <span className="block text-xs font-bold tracking-[.2em] uppercase text-slate-500 dark:text-zinc-400 mt-3">A little off route</span>
        </div>
        <div className="not-found__content">
          <h1 className="text-3xl font-extrabold tracking-tight">Let’s get you back on track.</h1>
          <p className="mt-4 text-sm leading-relaxed text-slate-600 dark:text-zinc-400">This page may have moved, or the link may be incomplete. Your next ride is still a few taps away.</p>
          <p className="not-found__path mt-4 text-xs text-slate-500 dark:text-zinc-400 break-all"><span className="sr-only">Unavailable page </span>{location.pathname}</p>
          <div className="not-found__actions grid gap-3 mt-7">
            <button type="button" onClick={goBack} disabled={!canGoBack}
              className="bg-amber-400 hover:bg-amber-300 text-black rounded-xl py-3.5 font-bold text-sm disabled:opacity-50 disabled:cursor-not-allowed">
              ← Return to previous page
            </button>
          </div>
          {!canGoBack && <p className="mt-4 text-sm text-slate-500 dark:text-zinc-400">No previous page is available in this tab.</p>}

        </div>
        </section>
        <div className="not-found__city">
          <CityMapHero isDarkMode={isDarkMode} recovery />
        </div>
      </div>
    </main>
  );
};
export default NotFound;
