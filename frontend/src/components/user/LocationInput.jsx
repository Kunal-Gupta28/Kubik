// Pickup / destination field of the rider booking form; children render on the right
const LocationInput = ({ markerClassName, children, ...props }) => (
  <div className="day-location flex items-center gap-3 h-12 px-4 rounded-xl bg-neutral-100 dark:bg-neutral-900 border border-transparent focus-within:border-neutral-900 dark:focus-within:border-white">
    <span className={`w-2.5 h-2.5 shrink-0 bg-neutral-900 dark:bg-white ${markerClassName}`} />
    <input
      {...props}
      type="text"
      className="flex-1 min-w-0 bg-transparent outline-none text-sm font-medium placeholder:text-neutral-500"
    />
    {children}
  </div>
);

export default LocationInput;
