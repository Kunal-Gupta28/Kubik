import { motion } from "framer-motion";

// Detail card with an Edit button that turns into Save / Cancel
const EditableCard = ({ icon: Icon, title, editing, onEdit, onSave, onCancel, children }) => (
  <motion.div
    layout
    transition={{ duration: 0.2 }}
    className="p-6 rounded-2xl bg-gray-50/80 dark:bg-[#1c1c22] border border-gray-200/70 dark:border-zinc-800 hover:border-gray-300 dark:hover:border-zinc-700 transition-colors space-y-4"
  >
    <div className="flex items-center justify-between border-b border-gray-200 dark:border-zinc-800 pb-3">
      <h3 className="font-bold text-sm sm:text-base flex items-center gap-2">
        {Icon && <Icon size={16} className="text-amber-500" />}
        {title}
      </h3>
      {!editing ? (
        <motion.button
          whileTap={{ scale: 0.95 }}
          onClick={onEdit}
          className="text-xs font-bold text-amber-600 dark:text-amber-400 hover:underline cursor-pointer"
        >
          Edit
        </motion.button>
      ) : (
        <div className="flex items-center gap-2">
          <motion.button
            whileTap={{ scale: 0.95 }}
            onClick={onSave}
            className="px-3 py-1 text-xs font-bold rounded-lg bg-amber-400 text-black hover:bg-amber-300 cursor-pointer"
          >
            Save
          </motion.button>
          <motion.button
            whileTap={{ scale: 0.95 }}
            onClick={onCancel}
            className="px-2.5 py-1 text-xs font-bold rounded-lg bg-gray-200 dark:bg-zinc-700 text-gray-800 dark:text-white cursor-pointer"
          >
            Cancel
          </motion.button>
        </div>
      )}
    </div>

    <div className="space-y-3 text-sm">{children}</div>
  </motion.div>
);

export default EditableCard;
