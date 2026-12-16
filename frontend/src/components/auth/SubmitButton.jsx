import { ArrowRight } from "lucide-react";

const SubmitButton = ({ loading, loadingText, className = "mt-2", children }) => (
  <button
    type="submit"
    disabled={loading}
    className={`group btn-shimmer w-full py-3.5 rounded-xl font-extrabold text-sm transition-all duration-300 ${className} flex items-center justify-center space-x-2 shadow-lg hover:shadow-xl hover:-translate-y-0.5 cursor-pointer active:scale-[0.98] ${
      loading
        ? "bg-zinc-700 text-zinc-400 cursor-not-allowed"
        : "bg-amber-400 hover:bg-amber-300 text-black shadow-amber-400/20"
    }`}
  >
    <span>{loading ? loadingText : children}</span>
    {!loading && (
      <ArrowRight className="font-bold group-hover:translate-x-1.5 transition-transform duration-200" size={16} />
    )}
  </button>
);

export default SubmitButton;
