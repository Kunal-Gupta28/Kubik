const SIZES = { sm: "w-8 h-8 text-sm", md: "w-12 h-12 text-lg" };

// Profile picture, or the first letter of the name when there is none
const Avatar = ({ src, name = "", size = "md" }) => (
  <span className={`${SIZES[size]} shrink-0 rounded-full overflow-hidden bg-neutral-200 dark:bg-neutral-800 flex items-center justify-center font-semibold`}>
    {src ? (
      <img src={src} alt={name} className="w-full h-full object-cover" />
    ) : (
      name.charAt(0).toUpperCase() || <i className="ri-user-3-line" />
    )}
  </span>
);

export default Avatar;
