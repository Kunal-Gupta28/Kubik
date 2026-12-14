const Stop = ({ marker, label, address }) => (
  <div className="flex items-start gap-3">
    <span className={`mt-1.5 w-2.5 h-2.5 shrink-0 bg-neutral-900 dark:bg-white ${marker}`} />
    <div className="min-w-0">
      <p className="text-xs text-neutral-500">{label}</p>
      <p className="text-sm font-medium truncate" title={address}>{address}</p>
    </div>
  </div>
);

// Pickup and destination of a trip
const RouteSummary = ({ pickup, destination }) => (
  <div className="rounded-xl border border-neutral-200 dark:border-neutral-800 p-4 space-y-3">
    <Stop marker="rounded-full" label="Pickup" address={pickup} />
    <Stop marker="" label="Destination" address={destination} />
  </div>
);

export default RouteSummary;
