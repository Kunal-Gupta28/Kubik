import { forwardRef } from "react";

// Backdrop for the captain's incoming / confirm ride popups
const PopUpModal = forwardRef(({ children }, ref) => (
  <div
    ref={ref}
    className="hidden fixed inset-0 z-50 flex items-end lg:items-center justify-center p-0 lg:p-6 bg-black/60 dark:bg-black/80 backdrop-blur-md"
  >
    <div className="w-full max-w-md lg:max-w-xl max-h-[85dvh] overflow-y-auto no-scrollbar shadow-2xl">
      {children}
    </div>
  </div>
));

PopUpModal.displayName = "PopUpModal";

export default PopUpModal;
