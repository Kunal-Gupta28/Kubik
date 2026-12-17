import { motion } from "framer-motion";

const StatCard = ({
  icon,
  iconClassName = "bg-amber-400/10 text-amber-500",
  label,
  valueClassName = "text-lg sm:text-xl font-bold mt-0.5 tabular-nums",
  children,
}) => (
  <motion.div
    whileHover={{ y: -2 }}
    transition={{ duration: 0.18 }}
    className="p-4 rounded-2xl bg-gray-50/90 dark:bg-[#1f1f24] border border-gray-200/70 dark:border-zinc-800 hover:border-amber-400/30 transition-colors text-center"
  >
    <div className={`w-9 h-9 rounded-xl mx-auto flex items-center justify-center mb-1.5 text-base ${iconClassName}`}>
      {icon}
    </div>
    <p className="text-xs text-gray-500 dark:text-gray-400 font-medium">{label}</p>
    <p className={valueClassName}>{children}</p>
  </motion.div>
);

export default StatCard;
