const Stop = ({ marker, label, address }) => (
  <div className="flex items-start gap-3 relative z-10">
    <span className={`mt-1.5 w-2.5 h-2.5 shrink-0 ring-4 ring-white dark:ring-neutral-900/90 ${marker}`} />
    <div className="min-w-0 flex-1">
      <p className="text-[11px] font-semibold uppercase tracking-wider text-neutral-400 dark:text-neutral-500">{label}</p>
      <p className="text-sm font-medium truncate text-neutral-900 dark:text-neutral-100 mt-0.5" title={address}>
        {address}
      </p>
    </div>
  </div>
);

// Pickup and destination of a trip
const RouteSummary = ({ pickup, destination }) => (
  <div className="relative rounded-2xl bg-neutral-50/90 dark:bg-neutral-900/70 border border-neutral-200/80 dark:border-neutral-800/80 p-4 space-y-3.5">
    <div
      aria-hidden="true"
      className="absolute left-[20.5px] top-8 bottom-8 w-px border-l border-dashed border-neutral-300 dark:border-neutral-700"
    />
    <Stop marker="rounded-full bg-emerald-500" label="Pickup" address={pickup} />
    <Stop marker="rounded-sm bg-amber-400" label="Destination" address={destination} />
  </div>
);

export default RouteSummary;
