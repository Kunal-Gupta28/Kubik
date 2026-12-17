import { ArrowLeft } from "lucide-react";
import { motion } from "framer-motion";

// Progress bar and title at the top of each step of a flow
const StepHeader = ({ step, total, title, subtitle, onBack }) => (
  <div className="px-5 pt-4 pb-3">
    {total && (
      <div className="flex items-center gap-2 mb-4" aria-label={`Step ${step} of ${total}`}>
        <div className="flex gap-1.5 flex-1">
          {Array.from({ length: total }, (_, i) => {
            const active = i < step;
            return (
              <div
                key={i}
                className="h-1.5 flex-1 rounded-full bg-neutral-200/80 dark:bg-neutral-800/80 overflow-hidden"
              >
                <motion.div
                  initial={false}
                  animate={{ scaleX: active ? 1 : 0 }}
                  transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                  style={{ originX: 0 }}
                  className={`h-full w-full rounded-full ${
                    i === step - 1
                      ? "bg-amber-400"
                      : "bg-neutral-900 dark:bg-white"
                  }`}
                />
              </div>
            );
          })}
        </div>
        <span className="text-[11px] font-semibold tabular-nums text-neutral-400 dark:text-neutral-500">
          {step}/{total}
        </span>
      </div>
    )}
    <div className="flex items-center gap-3">
      {onBack && (
        <motion.button
          type="button"
          onClick={onBack}
          aria-label="Back"
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.94 }}
          className="w-9 h-9 -ml-1 rounded-full flex items-center justify-center cursor-pointer bg-neutral-100/80 dark:bg-neutral-900/80 hover:bg-neutral-200 dark:hover:bg-neutral-800 transition-colors"
        >
          <ArrowLeft size={17} />
        </motion.button>
      )}
      <div className="min-w-0">
        <h2 className="text-xl font-bold tracking-tight">{title}</h2>
        {subtitle && <p className="text-sm text-neutral-500 dark:text-neutral-400 mt-0.5">{subtitle}</p>}
      </div>
    </div>
  </div>
);

export default StepHeader;
