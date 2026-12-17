import { motion } from "framer-motion";

// Clickable line with an icon (Lucide component), two lines of text and an optional value on the right
const ListRow = ({ icon: Icon, title, subtitle, right, onClick, disabled = false }) => (
  <motion.button
    type="button"
    disabled={disabled}
    onClick={onClick}
    whileHover={disabled ? undefined : { x: 2 }}
    whileTap={disabled ? undefined : { scale: 0.99 }}
    transition={{ duration: 0.14 }}
    className="w-full flex items-center gap-3 px-3 py-2.5 rounded-2xl text-left cursor-pointer disabled:opacity-60 disabled:cursor-not-allowed hover:bg-neutral-100/90 dark:hover:bg-neutral-900/90 transition-colors group"
  >
    <span className="w-9 h-9 shrink-0 rounded-xl bg-neutral-100 dark:bg-neutral-800/90 border border-neutral-200/60 dark:border-neutral-700/50 flex items-center justify-center text-neutral-600 dark:text-neutral-300 group-hover:text-amber-500 dark:group-hover:text-amber-400 group-hover:border-amber-400/30 transition-colors">
      {Icon && <Icon size={16} />}
    </span>
    <span className="flex-1 min-w-0">
      <span className="block text-sm font-medium truncate text-neutral-900 dark:text-neutral-100">{title}</span>
      {subtitle && <span className="block text-xs text-neutral-500 dark:text-neutral-400 truncate mt-0.5">{subtitle}</span>}
    </span>
    {right}
  </motion.button>
);

export default ListRow;
