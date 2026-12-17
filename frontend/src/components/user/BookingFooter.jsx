import { memo } from "react";
import PropTypes from "prop-types";
import { AnimatePresence, motion } from "framer-motion";
import Button from "../ui/Button";

const BookingFooter = memo(({
  step,
  hasDestination,
  locating,
  vehicle,
  booking,
  onConfirmRide,
  onStopSearch,
}) => {
  const content = {
    search: (
      <Button type="submit" form="trip-form" disabled={!hasDestination} loading={locating}>
        See prices
      </Button>
    ),
    choose: (
      <Button onClick={onConfirmRide} disabled={!vehicle} loading={booking}>
        {vehicle ? `Confirm ${vehicle.vehicleType} · ₹${vehicle.fare}` : "Confirm ride"}
      </Button>
    ),
    searching: (
      <Button variant="danger" onClick={() => onStopSearch()}>
        Cancel request
      </Button>
    ),
  }[step];

  if (!content) return null;

  return (
    <AnimatePresence mode="wait">
      <motion.div
        key={step}
        initial={{ opacity: 0, y: 6 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: 4 }}
        transition={{ duration: 0.2 }}
      >
        {content}
      </motion.div>
    </AnimatePresence>
  );
});

BookingFooter.displayName = "BookingFooter";

BookingFooter.propTypes = {
  step: PropTypes.oneOf(["search", "choose", "searching", "arriving"]).isRequired,
  hasDestination: PropTypes.bool.isRequired,
  locating: PropTypes.bool.isRequired,
  vehicle: PropTypes.shape({ vehicleType: PropTypes.string, fare: PropTypes.number }),
  booking: PropTypes.bool.isRequired,
  onConfirmRide: PropTypes.func.isRequired,
  onStopSearch: PropTypes.func.isRequired,
};

export default BookingFooter;
