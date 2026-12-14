import { useRideContext } from "../../context/RideContext";
import Avatar from "../ui/Avatar";
import RouteSummary from "../ui/RouteSummary";

const WaitingForDriver = () => {
  const { ride, pickup, destination } = useRideContext();
  if (!ride) return null;

  const { captain, otp, fare } = ride;
  const name = [captain?.fullname?.firstname, captain?.fullname?.lastname].filter(Boolean).join(" ") || "Your captain";
  const vehicle = [captain?.vehicle?.color, captain?.vehicle?.vehicleType].filter(Boolean).join(" ");

  return (
    <div className="space-y-4">
      <div className="rounded-xl bg-neutral-100 dark:bg-neutral-900 p-4 text-center">
        <p className="text-sm text-neutral-500">Tell your captain this OTP</p>
        <p className="text-4xl font-semibold tracking-[0.3em] tabular-nums mt-1">{otp}</p>
      </div>

      <div className="flex items-center gap-3">
        <Avatar src={captain?.image} name={name} />
        <div className="flex-1 min-w-0">
          <p className="font-semibold truncate">{name}</p>
          <p className="text-sm text-neutral-500 truncate">{vehicle}</p>
        </div>
        {captain?.vehicle?.plate && (
          <span className="px-2.5 py-1 rounded-lg border border-neutral-300 dark:border-neutral-700 text-sm font-semibold uppercase">
            {captain.vehicle.plate}
          </span>
        )}
      </div>

      <RouteSummary pickup={pickup} destination={destination} />

      {fare && (
        <div className="flex justify-between text-sm">
          <span className="text-neutral-500">Fare</span>
          <span className="font-semibold tabular-nums">₹{fare}</span>
        </div>
      )}
    </div>
  );
};

export default WaitingForDriver;
