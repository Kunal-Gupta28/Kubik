import { motion } from "framer-motion";

// Backdrop for the captain's incoming / confirm ride popups
const PopUpModal = ({ children, onClose }) => (
  <motion.div
    initial={{ opacity: 0 }}
    animate={{ opacity: 1 }}
    exit={{ opacity: 0 }}
    transition={{ duration: 0.22 }}
    onClick={onClose}
    className="fixed inset-0 z-50 flex items-end lg:items-center justify-center p-0 lg:p-6 bg-black/60 dark:bg-black/80 backdrop-blur-md"
  >
    <div
      onClick={(e) => e.stopPropagation()}
      className="w-full max-w-md lg:max-w-xl max-h-[88dvh] overflow-y-auto no-scrollbar shadow-2xl"
    >
      {children}
    </div>
  </motion.div>
);

export default PopUpModal;
