// Progress bar and title at the top of each step of a flow
const StepHeader = ({ step, total, title, subtitle, onBack }) => (
  <div className="px-5 pt-4 pb-3">
    {total && (
      <div className="flex gap-1 mb-4" aria-label={`Step ${step} of ${total}`}>
        {Array.from({ length: total }, (_, i) => (
          <span
            key={i}
            className={`h-1 flex-1 rounded-full ${i < step ? "bg-neutral-900 dark:bg-white" : "bg-neutral-200 dark:bg-neutral-800"}`}
          />
        ))}
      </div>
    )}
    <div className="flex items-center gap-3">
      {onBack && (
        <button
          type="button"
          onClick={onBack}
          aria-label="Back"
          className="w-9 h-9 -ml-1 rounded-full flex items-center justify-center cursor-pointer hover:bg-neutral-100 dark:hover:bg-neutral-900"
        >
          <i className="ri-arrow-left-line text-lg" />
        </button>
      )}
      <div className="min-w-0">
        <h2 className="text-xl font-semibold tracking-tight">{title}</h2>
        {subtitle && <p className="text-sm text-neutral-500">{subtitle}</p>}
      </div>
    </div>
  </div>
);

export default StepHeader;
