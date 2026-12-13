import { forwardRef } from "react";

// Full-screen backdrop with a sheet at the bottom; visibility is driven through the ref
const BottomSheet = forwardRef(({ className = "", children }, ref) => (
  <div
    ref={ref}
    className="hidden fixed inset-0 z-50 flex items-end justify-center p-0 sm:p-4 bg-black/60 dark:bg-black/80 backdrop-blur-md"
  >
    <div className={`w-full max-w-md sm:max-w-lg max-h-[85dvh] overflow-y-auto no-scrollbar rounded-t-[2.5rem] sm:rounded-3xl bg-white dark:bg-[#0E131F] border-t sm:border border-slate-200 dark:border-amber-400/20 shadow-[0_-15px_50px_rgba(0,0,0,0.8)] relative ${className}`}>
      {children}
    </div>
  </div>
));

BottomSheet.displayName = "BottomSheet";

export default BottomSheet;
