import { useState, useCallback } from "react";
import PropTypes from "prop-types";
import { AnimatePresence, motion } from "framer-motion";
import { Crosshair, Loader2, Sparkles } from "lucide-react";

import ListRow from "../ui/ListRow";
import RouteSummary from "../ui/RouteSummary";
import StepHeader from "../ui/StepHeader";
import ErrorBanner from "../common/ErrorBanner";
import LocationInput from "./LocationInput";
import LocationSearchPanel from "./LocationSearchPanel";
import Vehicle from "./Vehicle";
import LookingForDriver from "./LookingForDriver";
import WaitingForDriver from "./WaitingForDriver";

const STEPS = {
  search: { number: 1, title: "Where to?" },
  choose: { number: 2, title: "Choose a ride" },
  searching: { number: 3, title: "Finding your captain", subtitle: "This usually takes a moment" },
  arriving: { number: 4, title: "Your captain is on the way" },
};

const readRecent = () => {
  try {
    const parsed = JSON.parse(localStorage.getItem("recentSearches") || "[]");
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
};

const SpinningLoader = (props) => <Loader2 {...props} className="animate-spin" />;

// Left-side / sheet controls for searching, picking a vehicle, and tracking driver match
const BookingPanel = ({
  firstName,
  step,
  pickup,
  destination,
  setPickup,
  setDestination,
  locating,
  error,
  vehicle,
  setVehicle,
  onLocateMe,
  onClearPickupCoords,
  onSeePrices,
  onBackToSearch,
  onStopSearch,
}) => {
  const [activeField, setActiveField] = useState("destination");
  const [recent, setRecent] = useState(readRecent);

  const selectAddress = useCallback((address) => {
    if (activeField === "pickup") {
      onClearPickupCoords();
      setPickup(address);
      setActiveField("destination");
    } else {
      setDestination(address);
    }
    setRecent((prev) => {
      const updated = [address, ...prev.filter((item) => item !== address)].slice(0, 4);
      localStorage.setItem("recentSearches", JSON.stringify(updated));
      return updated;
    });
  }, [activeField, onClearPickupCoords, setPickup, setDestination]);

  const { number, title, subtitle } = STEPS[step];

  return (
    <AnimatePresence mode="wait" initial={false}>
      <motion.div
        key={step}
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: -8 }}
        transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
      >
        {step === "search" && (
          <div className="px-5 pt-4 -mb-2 flex items-center gap-1.5 text-xs font-semibold text-amber-600 dark:text-amber-400">
            <Sparkles size={13} />
            <span>Hey {firstName}, ready for your next ride</span>
          </div>
        )}

        <StepHeader
          step={number}
          total={4}
          title={title}
          subtitle={subtitle}
          onBack={step === "choose" ? onBackToSearch : undefined}
        />

        {step === "search" && (
          <>
            <form id="trip-form" onSubmit={onSeePrices} className="px-5">
              <div className="relative p-2 rounded-2xl bg-neutral-100/70 dark:bg-neutral-900/60 border border-neutral-200/80 dark:border-neutral-800/80 space-y-2">
                <div
                  aria-hidden="true"
                  className="absolute left-[30px] top-8 bottom-8 w-px border-l border-dashed border-neutral-300 dark:border-neutral-700 z-20 pointer-events-none"
                />
                <LocationInput
                  markerClassName="rounded-full bg-emerald-500 ring-4 ring-emerald-500/15"
                  placeholder={locating ? "Finding your location..." : "Pickup location (current location if empty)"}
                  value={pickup}
                  onClear={() => {
                    onClearPickupCoords();
                    setPickup("");
                  }}
                  onFocus={() => setActiveField("pickup")}
                  onChange={(e) => {
                    onClearPickupCoords();
                    setPickup(e.target.value);
                  }}
                />
                <LocationInput
                  markerClassName="rounded-sm bg-amber-400 ring-4 ring-amber-400/15"
                  placeholder="Where to?"
                  value={destination}
                  autoFocus
                  onClear={() => setDestination("")}
                  onFocus={() => setActiveField("destination")}
                  onChange={(e) => setDestination(e.target.value)}
                />
              </div>
              <button type="submit" hidden />
            </form>

            <AnimatePresence>
              {(activeField === "pickup" || !pickup) && (
                <motion.div
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: "auto" }}
                  exit={{ opacity: 0, height: 0 }}
                  transition={{ duration: 0.18 }}
                  className="px-2 pt-2 overflow-hidden"
                >
                  <ListRow
                    icon={locating ? SpinningLoader : Crosshair}
                    title={locating ? "Locating you..." : "Use current location"}
                    disabled={locating}
                    onClick={async () => {
                      const { address } = await onLocateMe();
                      if (address) setActiveField("destination");
                    }}
                  />
                </motion.div>
              )}
            </AnimatePresence>

            {error && (
              <motion.div
                initial={{ opacity: 0, y: 4 }}
                animate={{ opacity: 1, y: 0 }}
                className="px-5 pt-3"
              >
                <ErrorBanner message={error} className="px-4 py-3 border-red-500/30 text-sm" />
              </motion.div>
            )}

            <LocationSearchPanel
              searchValue={activeField === "pickup" ? pickup : destination}
              recent={recent}
              onSelect={selectAddress}
            />
          </>
        )}

        {step === "choose" && (
          <div className="px-5 pb-5 space-y-4">
            <RouteSummary pickup={pickup} destination={destination} />
            {error && (
              <ErrorBanner message={error} className="px-4 py-3 border-red-500/30 text-sm" />
            )}
            <Vehicle selected={vehicle?.vehicleType} onSelect={setVehicle} />
          </div>
        )}

        {step === "searching" && (
          <div className="px-5 pb-5">
            <LookingForDriver onTimeout={() => onStopSearch("No captain found. Please try again.")} />
          </div>
        )}

        {step === "arriving" && (
          <div className="px-5 pb-5">
            <WaitingForDriver />
          </div>
        )}
      </motion.div>
    </AnimatePresence>
  );
};

BookingPanel.propTypes = {
  firstName: PropTypes.string.isRequired,
  step: PropTypes.oneOf(["search", "choose", "searching", "arriving"]).isRequired,
  pickup: PropTypes.string.isRequired,
  destination: PropTypes.string.isRequired,
  setPickup: PropTypes.func.isRequired,
  setDestination: PropTypes.func.isRequired,
  locating: PropTypes.bool.isRequired,
  error: PropTypes.string,
  vehicle: PropTypes.shape({
    vehicleType: PropTypes.string,
  }),
  setVehicle: PropTypes.func.isRequired,
  onLocateMe: PropTypes.func.isRequired,
  onClearPickupCoords: PropTypes.func.isRequired,
  onSeePrices: PropTypes.func.isRequired,
  onBackToSearch: PropTypes.func.isRequired,
  onStopSearch: PropTypes.func.isRequired,
};

export default BookingPanel;
