// Colour classes shared by text inputs and selects
export const fieldClass = (isDarkMode, error) => {
  if (error) return "border-red-500 bg-red-500/5";
  return isDarkMode
    ? "bg-[#14141b] text-white placeholder-zinc-500 border-zinc-800 focus:border-amber-400"
    : "bg-slate-50 text-slate-900 placeholder-slate-400 border-slate-200 focus:border-amber-400 focus:bg-white";
};
