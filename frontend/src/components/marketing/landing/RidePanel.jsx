import { Link } from "react-router-dom";
import HighlightedTitle from "../../common/HighlightedTitle";
import ErrorBanner from "../../common/ErrorBanner";
import RideSearchForm from "./RideSearchForm";
import FareResult from "./FareResult";

const RidePanel = ({ search, onBook, onWatchStory }) => {
  const { errorMsg, isCalculated } = search;

  return (
    <div>
      <div className="inline-flex items-center space-x-1.5 px-3 py-1 rounded-full text-[11px] font-extrabold uppercase tracking-wider mb-3 bg-[#06C167]/15 text-[#06C167] border border-[#06C167]/30">
        <span className="w-1.5 h-1.5 rounded-full bg-[#06C167] animate-pulse" />
        <span>24/7 Instant Dispatch</span>
      </div>

      <h1 className="text-2xl sm:text-3xl font-black tracking-tight mb-4 leading-tight text-slate-900 dark:text-white">
        <HighlightedTitle phrase="anywhere">Go anywhere with Kubik</HighlightedTitle>
      </h1>

      {errorMsg && (
        <ErrorBanner message={errorMsg} className="mb-3 px-3.5 py-2 border-red-500/30 text-xs font-semibold" iconClassName="ri-error-warning-fill text-base" />
      )}

      {!isCalculated ? (
        <RideSearchForm search={search} />
      ) : (
        /* Calculated Fare Result Breakdown Panel */
        <FareResult search={search} onBook={onBook} />
      )}

      {/* Footer Strip */}
      <div className="pt-4 mt-3 border-t border-slate-200 dark:border-zinc-800 flex flex-col sm:flex-row items-center justify-between gap-2.5 text-xs">
        <button
          type="button"
          onClick={onWatchStory}
          className="w-full sm:w-auto px-3 py-1.5 rounded-full bg-amber-500/15 border border-amber-500/30 text-amber-600 dark:text-amber-400 font-extrabold text-[11px] hover:bg-amber-500/25 transition-all cursor-pointer flex items-center justify-center space-x-1.5 shadow-xs"
        >
          <span>🐱 Watch Kitty's Cab Story</span>
        </button>

        <div className="flex items-center space-x-1.5 text-slate-500 dark:text-zinc-400 font-medium">
          <span>Already registered?</span>
          <Link to="/users/login" className="font-extrabold text-amber-600 dark:text-amber-400 hover:underline">
            Sign in →
          </Link>
        </div>
      </div>
    </div>
  );
};

export default RidePanel;
