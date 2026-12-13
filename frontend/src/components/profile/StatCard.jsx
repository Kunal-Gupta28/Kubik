const StatCard = ({
  icon,
  iconClassName = "bg-amber-400/10 text-amber-500",
  label,
  valueClassName = "text-lg sm:text-xl font-bold mt-0.5",
  children,
}) => (
  <div className="p-4 rounded-2xl bg-gray-50 dark:bg-[#1f1f24] border border-gray-200/60 dark:border-zinc-800 text-center">
    <div className={`w-8 h-8 rounded-full mx-auto flex items-center justify-center mb-1 text-base ${iconClassName}`}>
      {icon}
    </div>
    <p className="text-xs text-gray-500 dark:text-gray-400 font-medium">{label}</p>
    <p className={valueClassName}>{children}</p>
  </div>
);

export default StatCard;
