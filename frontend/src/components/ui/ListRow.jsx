// Clickable line with an icon (Lucide component), two lines of text and an optional value on the right
const ListRow = ({ icon: Icon, title, subtitle, right, onClick }) => (
  <button
    type="button"
    onClick={onClick}
    className="w-full flex items-center gap-3 px-3 py-3 rounded-xl text-left cursor-pointer hover:bg-neutral-100 dark:hover:bg-neutral-900"
  >
    <span className="w-9 h-9 shrink-0 rounded-full bg-neutral-100 dark:bg-neutral-800 flex items-center justify-center">
      {Icon && <Icon size={16} />}
    </span>
    <span className="flex-1 min-w-0">
      <span className="block text-sm font-medium truncate">{title}</span>
      {subtitle && <span className="block text-xs text-neutral-500 truncate">{subtitle}</span>}
    </span>
    {right}
  </button>
);

export default ListRow;
