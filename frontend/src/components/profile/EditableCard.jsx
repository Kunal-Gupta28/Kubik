// Detail card with an Edit button that turns into Save / Cancel
const EditableCard = ({ icon: Icon, title, editing, onEdit, onSave, onCancel, children }) => (
  <div className="p-6 rounded-2xl bg-gray-50/80 dark:bg-[#1c1c22] border border-gray-200/60 dark:border-zinc-800 space-y-4">
    <div className="flex items-center justify-between border-b border-gray-200 dark:border-zinc-800 pb-3">
      <h3 className="font-bold text-sm sm:text-base flex items-center gap-2">
        {Icon && <Icon size={16} className="text-amber-500" />}
        {title}
      </h3>
      {!editing ? (
        <button
          onClick={onEdit}
          className="text-xs font-bold text-amber-600 dark:text-amber-400 hover:underline"
        >
          Edit
        </button>
      ) : (
        <div className="flex items-center gap-2">
          <button
            onClick={onSave}
            className="px-2.5 py-1 text-xs font-bold rounded-lg bg-amber-400 text-black hover:bg-amber-300"
          >
            Save
          </button>
          <button
            onClick={onCancel}
            className="px-2 py-1 text-xs font-bold rounded-lg bg-gray-200 dark:bg-zinc-700 text-gray-800 dark:text-white"
          >
            Cancel
          </button>
        </div>
      )}
    </div>

    <div className="space-y-3 text-sm">{children}</div>
  </div>
);

export default EditableCard;
