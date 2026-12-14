import { useLocation, useNavigate } from "react-router-dom";
import { useContext, useEffect, useRef, useState } from "react";
import LiveTracking from "../../components/ride/LiveTracking";
import SidebarHeader from "../../components/layout/SidebarHeader";
import axios from "axios";
import gsap from "gsap";
import { SocketContext } from "../../context/socketContext";
import { useRideContext } from "../../context/RideContext";
import { toast } from "react-hot-toast";
import { apiUrl } from "../../lib/api";

const CaptainRiding = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const { socket } = useContext(SocketContext);
  const { ride: contextRide, setRide, distance } = useRideContext();

  const state = location.state || {};
  const rideData = state.ride || contextRide || null;
  const ride = rideData;
  const coordinates =
    state.coordinates || JSON.parse(localStorage.getItem("coordinates"));

  // Sync ride in context
  useEffect(() => {
    if (state.ride) {
      setRide(state.ride);
    }
  }, [state.ride, setRide]);

  const [finishRidePanel, setFinishRidePanel] = useState(false);
  const [finishing, setFinishing] = useState(false);
  const finishRideRef = useRef(null);

  // Listen for payment success event
  useEffect(() => {
    const handlePaymentSuccess = (data) => {
      toast.success(data.message || "Payment Successful");
    };

    socket?.on("PAYMENT_SUCCESS", handlePaymentSuccess);
    return () => {
      socket?.off("PAYMENT_SUCCESS", handlePaymentSuccess);
    };
  }, [socket]);

  // Animate open panel
  useEffect(() => {
    if (finishRidePanel && finishRideRef.current) {
      gsap.to(finishRideRef.current, {
        y: 0,
        duration: 0.5,
        ease: "power3.out",
      });
    }
  }, [finishRidePanel]);

  const showFinishRide = () => setFinishRidePanel(true);

  const hideFinishRide = () => {
    if (!finishRideRef.current) return;
    gsap.to(finishRideRef.current, {
      y: "100%",
      duration: 0.5,
      ease: "power3.in",
      onComplete: () => setFinishRidePanel(false),
    });
  };

  const handleFinishRide = async () => {
    if (finishing || !ride?._id) return;
    setFinishing(true);
    try {
      const response = await axios.post(
        apiUrl("/rides/end-ride"),
        { rideId: ride?._id }
      );
      if (response.data.success) {
        setRide(null);
        toast.success("Trip completed. You are ready for your next ride.");
        navigate("/captains/home", { replace: true });
      } else {
        toast.error(response.data.message || "Failed to finish ride");
      }
    } catch (error) {
      toast.error("Something went wrong while finishing the ride.");
      console.error("Error finishing ride:", error);
    } finally {
      setFinishing(false);
    }
  };

  return (
    <main className="h-[100dvh] w-full flex flex-col overflow-hidden bg-slate-50 dark:bg-[#050507] text-slate-900 dark:text-white relative">
      {/* Top Floating Glass Header */}
      <div className="fixed top-4 left-4 sm:left-6 z-50 flex items-center space-x-3">
        <div className="px-4 py-2 rounded-2xl bg-amber-400 text-black font-black text-lg shadow-lg shadow-amber-400/20 flex items-center space-x-2">
          <span className="w-2.5 h-2.5 rounded-full bg-black animate-pulse" />
          <span>Kubik</span>
        </div>
        <div className="px-3.5 py-1.5 rounded-2xl bg-white/90 dark:bg-[#111116]/90 backdrop-blur-xl border border-slate-200/80 dark:border-white/10 text-slate-800 dark:text-zinc-200 text-xs font-bold shadow-md">
          Captain Navigation Mode
        </div>
      </div>

      {/* Map Section */}
      <section className="flex-1 w-full h-full relative">
        <LiveTracking 
          userType="captain"
          coordinates={coordinates}
          pickup={ride?.pickup || ride?.pickupPoint}
          destination={ride?.destination}
        />

        {/* Floating Control Panel Bar */}
        <div className="day-panel fixed bottom-6 left-1/2 -translate-x-1/2 w-[92%] max-w-lg lg:max-w-xl z-40 p-4 sm:p-5 bg-white/95 dark:bg-[#111116]/95 backdrop-blur-2xl rounded-3xl border border-slate-200/80 dark:border-white/10 shadow-[0_20px_60px_-15px_rgba(0,0,0,0.7)] flex items-center justify-between gap-4">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 rounded-2xl bg-emerald-500/15 border border-emerald-500/30 text-emerald-400 flex items-center justify-center text-lg">
              <i className="ri-navigation-fill animate-pulse"></i>
            </div>
            <div>
              <span className="text-[10px] font-semibold uppercase tracking-wider text-slate-400 dark:text-zinc-500 block">Distance to Destination</span>
              <span className="text-sm font-bold text-slate-900 dark:text-white">{ride?.distance || distance ? `~${ride?.distance || distance}` : "Distance unavailable"} Remaining</span>
            </div>
          </div>

          <button
            onClick={showFinishRide}
            className="py-3 px-5 bg-[#06C167] hover:bg-[#05a85a] text-black font-black text-xs sm:text-sm rounded-2xl shadow-lg shadow-emerald-500/20 active:scale-[0.98] transition-all flex items-center justify-center space-x-2 cursor-pointer"
          >
            <i className="ri-flag-checkered-fill text-base"></i>
            <span>Complete Ride</span>
          </button>
        </div>
      </section>

      {/* Finish Ride Panel Overlay */}
      {finishRidePanel && (
        <section
          ref={finishRideRef}
          className="w-full fixed inset-x-0 bottom-0 lg:bottom-auto lg:top-1/2 lg:-translate-y-1/2 z-50 p-6 sm:p-8 bg-white dark:bg-[#111116] border-t lg:border border-slate-200/80 dark:border-white/10 rounded-t-3xl lg:rounded-3xl shadow-2xl translate-y-full transition-transform duration-500 max-w-md mx-auto"
        >
          <div className="text-center">
            <div className="w-13 h-13 mx-auto mb-4 rounded-2xl bg-emerald-500/15 border border-emerald-500/30 text-emerald-400 flex items-center justify-center">
              <i className="ri-checkbox-circle-fill text-3xl"></i>
            </div>
            <h2 className="text-lg font-bold text-slate-900 dark:text-white mb-1">
              Confirm End of Ride
            </h2>
            <p className="text-xs text-slate-500 dark:text-zinc-400 mb-6">
              Has the passenger arrived safely at their destination?
            </p>

            <div className="grid grid-cols-2 gap-3">
              <button
                onClick={hideFinishRide}
                className="py-3 px-4 rounded-xl border border-slate-200 dark:border-white/10 text-slate-700 dark:text-zinc-300 font-semibold text-xs hover:bg-slate-100 dark:hover:bg-zinc-800 transition-colors cursor-pointer"
              >
                Cancel
              </button>
              <button
                disabled={finishing || !ride?._id}
                onClick={handleFinishRide}
                className="py-3 px-4 rounded-xl bg-[#06C167] hover:bg-[#05a85a] text-black font-extrabold text-xs shadow-lg shadow-emerald-500/20 transition-all active:scale-[0.98] cursor-pointer"
              >
                {finishing ? "Completing…" : "Confirm Drop-off"}
              </button>
            </div>
          </div>
        </section>
      )}
    </main>
  );
};

export default CaptainRiding;

