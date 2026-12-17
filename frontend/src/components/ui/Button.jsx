import { Loader2 } from "lucide-react";
import { motion } from "framer-motion";

const VARIANTS = {
  primary: "day-primary bg-neutral-900 text-white hover:bg-neutral-800 dark:bg-amber-400 dark:text-neutral-950 dark:hover:bg-amber-300",
  secondary: "bg-neutral-100 text-neutral-900 hover:bg-neutral-200 dark:bg-neutral-900 dark:text-neutral-50 dark:hover:bg-neutral-800 border border-neutral-200/80 dark:border-neutral-800",
  danger: "bg-red-500/10 text-red-600 hover:bg-red-500/15 dark:bg-red-500/10 dark:text-red-400 dark:hover:bg-red-500/20 border border-red-500/20",
};

const Button = ({ variant = "primary", loading = false, disabled, className = "", children, ...props }) => {
  const isDisabled = disabled || loading;
  return (
    <motion.button
      type="button"
      whileHover={isDisabled ? undefined : { y: -1 }}
      whileTap={isDisabled ? undefined : { scale: 0.985 }}
      transition={{ duration: 0.16, ease: [0.22, 1, 0.36, 1] }}
      {...props}
      disabled={isDisabled}
      className={`w-full h-12 rounded-2xl text-sm sm:text-base font-bold tracking-tight flex items-center justify-center gap-2 cursor-pointer transition-colors duration-200 disabled:cursor-not-allowed disabled:bg-neutral-200 disabled:text-neutral-400 dark:disabled:bg-neutral-800/90 dark:disabled:text-neutral-500 ${VARIANTS[variant]} ${className}`}
    >
      {loading && <Loader2 className="animate-spin" size={18} />}
      {children}
    </motion.button>
  );
};

export default Button;
