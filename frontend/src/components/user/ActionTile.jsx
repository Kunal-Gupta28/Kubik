// Icon over label button on the waiting-for-driver card
const ActionTile = ({ icon, iconClassName, label }) => (
  <button className="p-3 rounded-2xl bg-slate-50 dark:bg-[#181820] hover:bg-slate-100 dark:hover:bg-[#22222C] border border-slate-200/80 dark:border-white/5 flex flex-col items-center justify-center space-y-1 transition-all active:scale-[0.97] cursor-pointer">
    <i className={`${icon} text-lg ${iconClassName}`}></i>
    <span className="text-xs font-medium text-slate-700 dark:text-zinc-300">{label}</span>
  </button>
);

export default ActionTile;
