import { motion } from "framer-motion";
import { useRideContext } from "../../context/RideContext";
import Avatar from "../ui/Avatar";
import RouteSummary from "../ui/RouteSummary";
import { ShieldCheck } from "lucide-react";

const WaitingForDriver = () => {
  const { ride, pickup, destination } = useRideContext();
  if (!ride) return null;

  const { captain, otp, fare } = ride;
  const name = [captain?.fullname?.firstname, captain?.fullname?.lastname].filter(Boolean).join(" ") || "Your captain";
  const vehicle = [captain?.vehicle?.color, captain?.vehicle?.vehicleType].filter(Boolean).join(" ");
  const otpDigits = String(otp ?? "").split("");

  return (
    <div className="space-y-4">
      <motion.div
        initial={{ opacity: 0, scale: 0.97 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.25 }}
        className="rounded-2xl bg-neutral-100/90 dark:bg-neutral-900/90 border border-neutral-200/80 dark:border-neutral-800 p-4 text-center"
      >
        <p className="text-xs font-semibold uppercase tracking-wider text-neutral-500 dark:text-neutral-400 flex items-center justify-center gap-1.5">
          <ShieldCheck size={14} className="text-emerald-500" />
          Share SafeRide OTP with captain
        </p>
        <div className="flex items-center justify-center gap-2 mt-3">
          {otpDigits.map((digit, i) => (
            <motion.span
              key={i}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ type: "spring", stiffness: 360, damping: 24, delay: i * 0.04 }}
              className="w-10 h-12 rounded-xl bg-white dark:bg-neutral-950 border border-neutral-200 dark:border-neutral-800 flex items-center justify-center text-xl font-bold font-mono tabular-nums text-neutral-900 dark:text-amber-400"
            >
              {digit}
            </motion.span>
          ))}
        </div>
      </motion.div>

      <div className="flex items-center gap-3 p-3.5 rounded-2xl bg-neutral-50/90 dark:bg-neutral-900/70 border border-neutral-200/80 dark:border-neutral-800/80">
        <div className="relative">
          <Avatar src={captain?.image} name={name} />
          <span className="absolute -bottom-0.5 -right-0.5 w-3 h-3 rounded-full bg-emerald-500 ring-2 ring-white dark:ring-neutral-900" />
        </div>
        <div className="flex-1 min-w-0">
          <p className="font-bold text-sm truncate">{name}</p>
          <p className="text-xs text-neutral-500 dark:text-neutral-400 truncate mt-0.5">{vehicle || "Verified Kubik Captain"}</p>
        </div>
        {captain?.vehicle?.plate && (
          <span className="px-2.5 py-1 rounded-lg bg-amber-400 text-neutral-950 font-mono text-xs font-black uppercase tracking-wider">
            {captain.vehicle.plate}
          </span>
        )}
      </div>

      <RouteSummary pickup={pickup} destination={destination} />

      {fare && (
        <div className="flex items-center justify-between px-4 py-3 rounded-2xl bg-neutral-50/90 dark:bg-neutral-900/70 border border-neutral-200/80 dark:border-neutral-800/80 text-sm">
          <span className="text-neutral-500 dark:text-neutral-400 font-medium">Upfront Fare</span>
          <span className="text-base font-bold tabular-nums text-neutral-900 dark:text-amber-400">₹{fare}</span>
        </div>
      )}
    </div>
  );
};

export default WaitingForDriver;
