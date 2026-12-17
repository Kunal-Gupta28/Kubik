import { useContext, useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { toast } from "react-hot-toast";
import axios from "axios";
import SidebarHeader from "../../components/layout/SidebarHeader";
import PopUpModal from "../../components/captain/PopUpModal";
import LiveTracking from "../../components/ride/LiveTracking";
import CaptainDetails from "../../components/captain/CaptainDetails";
import RidePopUpPanel from "../../components/captain/RidePopUpPanel";
import ConfirmRidePopUpPanel from "../../components/captain/ConfirmRidePopUpPanel";
import { ArrowRight, Radio, Wallet } from "lucide-react";

// context
import { useCaptainContext } from "../../context/CaptainContext";
import { SocketContext } from "../../context/socketContext";
import { useRideContext } from "../../context/RideContext";
import { apiUrl } from "../../lib/api";

const CaptainHome = () => {
  const [coordinates, setCoordinates] = useState(null);
  const [ridePopUpPanel, setRidePopUpPanel] = useState(false);
  const [confirmRidePopUpPanel, setConfirmRidePopUpPanel] = useState(false);
  const [isOnline, setIsOnline] = useState(true);
  const [rideHistory, setRideHistory] = useState([]);
  const [historyLoading, setHistoryLoading] = useState(false);

  const { socket } = useContext(SocketContext);
  const { captain } = useCaptainContext();
  const { ride, setRide } = useRideContext();

  const [accepting, setAccepting] = useState(false);

  useEffect(() => {
    if (!captain?._id) return;
    let cancelled = false;
    const fetchHistory = async () => {
      setHistoryLoading(true);
      try {
        const { data } = await axios.get(apiUrl("/rides/captain-history"));
        if (!cancelled && Array.isArray(data?.rides)) {
          setRideHistory(data.rides);
        } else if (!cancelled && Array.isArray(data)) {
          setRideHistory(data);
        }
      } catch (err) {
        console.warn("Could not load captain ride history:", err.message);
      } finally {
        if (!cancelled) setHistoryLoading(false);
      }
    };
    fetchHistory();
    return () => { cancelled = true; };
  }, [captain?._id]);

  const completedRides = rideHistory.filter((r) => r.status === "complete" || r.status === "completed");
  const totalTrips = completedRides.length;
  const totalEarnings = completedRides.reduce((sum, r) => sum + Number(r.fare || 0), 0);
  const todayStart = new Date();
  todayStart.setHours(0, 0, 0, 0);
  const todayEarnings = completedRides
    .filter((r) => r.createdAt && new Date(r.createdAt) >= todayStart)
    .reduce((sum, r) => sum + Number(r.fare || 0), 0);

  useEffect(() => {
    if (!captain?._id || !socket) return;

    socket.emit("join", {
      userId: captain._id,
      userType: "captain",
    });

    // watchPosition gives fresh coordinates on every movement — no cache, no interval
    let watchId = null;
    if (navigator.geolocation) {
      watchId = navigator.geolocation.watchPosition(
        ({ coords }) => {
          setCoordinates({ lat: coords.latitude, lng: coords.longitude });
          socket.emit("update-location-captain", {
            userId: captain._id,
            ltd: coords.latitude,
            lng: coords.longitude,
          });
        },
        (err) => console.warn("Captain location error:", err.message),
        { enableHighAccuracy: true, maximumAge: 5000, timeout: 10000 }
      );
    }

    socket.on("new-ride", (data) => {
      if (ride?.status === "accepted" || ride?.status === "ongoing") return;
      setRide(data);
      setRidePopUpPanel(true);
    });

    return () => {
      if (watchId !== null) navigator.geolocation.clearWatch(watchId);
      socket.off("new-ride");
    };
  }, [captain, socket, ride?.status]);

  useEffect(() => {
    const handleRideRequest = (incomingRide) => {
      if (ride?.status === "accepted" || ride?.status === "ongoing") return;
      toast.success("New ride request received!");
      setRide(incomingRide);
      setRidePopUpPanel(true);
    };

    socket?.on("ride-request", handleRideRequest);
    return () => socket?.off("ride-request", handleRideRequest);
  }, [socket, ride?.status, setRide]);


  const confirmRide = async () => {
    if (accepting || !ride?._id) return;
    setAccepting(true);
    try {
      const response = await axios.post(apiUrl("/rides/confirm"), { rideId: ride._id });
      const accepted = response.data.ride || response.data;
      if (!accepted._id) throw new Error("Invalid ride response");
      setRide(accepted);
      setRidePopUpPanel(false);
      setConfirmRidePopUpPanel(true);
      toast.success("Ride accepted. Meet your passenger at pickup.");
    } catch (error) {
      toast.error(error.response?.data?.message || "Unable to accept this ride. Please try again.");
    } finally {
      setAccepting(false);
    }
  };

  return (
    <div className="h-[100dvh] w-full max-w-full overflow-hidden flex flex-col lg:flex-row bg-gray-100 dark:bg-[#07080b] relative font-sans">
      {/* Desktop Left Command Dock / Mobile Rounded Bottom Sheet */}
      <aside className="order-2 lg:order-1 -mt-5 lg:mt-0 rounded-t-[28px] lg:rounded-none w-full lg:w-[450px] xl:w-[480px] h-[56dvh] lg:h-full flex flex-col relative z-30 flex-shrink-0 border-t lg:border-t-0 lg:border-r border-slate-200/80 dark:border-zinc-800/80 bg-white/95 dark:bg-[#090A0C]/95 backdrop-blur-2xl shadow-2xl overflow-hidden">
        <div className="lg:hidden flex justify-center pt-2.5 pb-1 shrink-0" aria-hidden="true">
          <span className="w-10 h-1 rounded-full bg-slate-300 dark:bg-zinc-700" />
        </div>

        {/* Sidebar Header inside Left Panel */}
        <SidebarHeader userType="captain" />

        <AnimatePresence>
          {ride?.status === "accepted" && (
            <motion.button
              initial={{ opacity: 0, y: -8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              whileHover={{ scale: 1.01 }}
              whileTap={{ scale: 0.985 }}
              onClick={() => setConfirmRidePopUpPanel(true)}
              className="m-4 mb-1 p-4 rounded-2xl bg-amber-400 hover:bg-amber-300 text-black text-left font-bold shadow-lg shadow-amber-400/20 flex items-center justify-between cursor-pointer transition-colors"
            >
              <div>
                <span className="flex items-center gap-1.5 text-[10px] font-black uppercase tracking-wider mb-0.5">
                  <span className="w-2 h-2 rounded-full bg-black animate-pulse" />
                  Active Pickup
                </span>
                <span className="text-sm">Meet your passenger · Verify OTP</span>
              </div>
              <ArrowRight size={18} />
            </motion.button>
          )}
        </AnimatePresence>

        {/* Scrollable Captain Details Body */}
        <div className="flex-1 overflow-y-auto no-scrollbar">
          <CaptainDetails
            captain={captain}
            isOnline={isOnline}
            setIsOnline={setIsOnline}
            stats={{ totalTrips, totalEarnings, todayEarnings }}
            recentRides={rideHistory.slice(0, 3)}
            historyLoading={historyLoading}
          />
        </div>
      </aside>

      {/* Live Map Section + Floating Captain HUD */}
      <div className="order-1 lg:order-2 h-[44dvh] lg:h-full flex-1 w-full relative z-10">
        <LiveTracking
          coordinates={coordinates}
          userType="captain"
        />

        {/* Floating Map HUD */}
        <div className="pointer-events-none absolute top-4 left-4 right-4 z-20 flex items-center justify-between gap-2">
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.25 }}
            className="pointer-events-auto inline-flex items-center gap-2 px-3.5 py-2 rounded-2xl bg-white/90 dark:bg-[#0d0f14]/90 backdrop-blur-xl border border-slate-200/80 dark:border-zinc-800/80 shadow-lg text-xs font-semibold text-slate-800 dark:text-zinc-200"
          >
            <span className="relative flex h-2 w-2">
              {isOnline && (
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
              )}
              <span className={`relative inline-flex rounded-full h-2 w-2 ${isOnline ? "bg-emerald-500" : "bg-zinc-400"}`} />
            </span>
            <Radio size={13} className={isOnline ? "text-emerald-500" : "text-zinc-400"} />
            <span>{!isOnline ? "Offline · Radar Paused" : coordinates ? "Dispatch Radar Active" : "Syncing GPS…"}</span>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.25, delay: 0.05 }}
            className="pointer-events-auto inline-flex items-center gap-2 px-3.5 py-2 rounded-2xl bg-slate-900/95 dark:bg-amber-400 text-white dark:text-black shadow-lg text-xs font-extrabold tabular-nums"
          >
            <Wallet size={13} />
            <span>₹{totalEarnings.toFixed(2)}</span>
            <span className="opacity-40">•</span>
            <span>{totalTrips} {totalTrips === 1 ? "trip" : "trips"}</span>
          </motion.div>
        </div>
      </div>

      {/* Incoming ride request */}
      <AnimatePresence>
        {ridePopUpPanel && (
          <PopUpModal onClose={() => !accepting && setRidePopUpPanel(false)}>
            <RidePopUpPanel
              confirmRide={confirmRide}
              accepting={accepting}
              setRidePopUpPanel={setRidePopUpPanel}
              setConfirmRidePopUpPanel={setConfirmRidePopUpPanel}
            />
          </PopUpModal>
        )}
      </AnimatePresence>

      {/* OTP confirmation */}
      <AnimatePresence>
        {confirmRidePopUpPanel && (
          <PopUpModal onClose={() => setConfirmRidePopUpPanel(false)}>
            <ConfirmRidePopUpPanel
              setRidePopUpPanel={setRidePopUpPanel}
              setConfirmRidePopUpPanel={setConfirmRidePopUpPanel}
            />
          </PopUpModal>
        )}
      </AnimatePresence>
    </div>
  );
};

export default CaptainHome;
