const VARIANTS = {
  primary: "day-primary bg-neutral-900 text-white hover:bg-neutral-700 dark:bg-white dark:text-neutral-900 dark:hover:bg-neutral-200",
  secondary: "bg-neutral-100 text-neutral-900 hover:bg-neutral-200 dark:bg-neutral-900 dark:text-neutral-50 dark:hover:bg-neutral-800",
  danger: "bg-neutral-100 text-red-600 hover:bg-red-50 dark:bg-neutral-900 dark:text-red-400 dark:hover:bg-neutral-800",
};

const Button = ({ variant = "primary", loading = false, disabled, className = "", children, ...props }) => (
  <button
    type="button"
    {...props}
    disabled={disabled || loading}
    className={`w-full h-12 rounded-xl text-base font-semibold flex items-center justify-center gap-2 cursor-pointer disabled:opacity-40 disabled:cursor-not-allowed ${VARIANTS[variant]} ${className}`}
  >
    {loading && <i className="ri-loader-4-line animate-spin" />}
    {children}
  </button>
);

export default Button;
