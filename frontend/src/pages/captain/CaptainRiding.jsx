import { useLocation, useNavigate } from "react-router-dom";
import { useContext, useEffect, useRef, useState } from "react";
import LiveTracking from "../../components/LiveTracking";
import SidebarHeader from "../../components/SidebarHeader";
import axios from "axios";
import gsap from "gsap";
import { SocketContext } from "../../context/socketContext";
import { toast } from "react-hot-toast";

const CaptainRiding = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const { socket } = useContext(SocketContext);

  const state = location.state || {};
  const ride = state.ride || null;
  const coordinates =
    state.coordinates || JSON.parse(localStorage.getItem("coordinates"));

  const [finishRidePanel, setFinishRidePanel] = useState(false);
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
    try {
      const response = await axios.post(
        `${import.meta.env.VITE_BASE_URL}/rides/end-ride`,
        { rideId: ride?._id },
        {
          headers: {
            Authorization: `Bearer ${localStorage.getItem("token")}`,
          },
        }
      );
      if (response.data.success) {
        navigate("/captains/home");
      } else {
        toast.error(response.data.message || "Failed to finish ride");
      }
    } catch (error) {
      toast.error("Something went wrong while finishing the ride.");
      console.error("Error finishing ride:", error);
    }
  };

  return (
    <main className="h-[100dvh] w-full flex flex-col overflow-hidden bg-slate-50 dark:bg-[#050507] text-slate-900 dark:text-white relative">
      {/* Header */}
      <SidebarHeader userType="captain" />

      {/* Map Section */}
      <section className="flex-1 w-full h-full relative">
        <LiveTracking coordinates={coordinates} />

        {/* Control Panel Drawer */}
        <footer className="w-full absolute bottom-0 left-0 right-0 z-40 p-4 sm:p-6 bg-white/95 dark:bg-[#0d0d12]/95 backdrop-blur-2xl rounded-t-3xl border-t border-slate-200/80 dark:border-zinc-800/80 shadow-2xl flex flex-col sm:flex-row justify-between items-center gap-4">
          <div className="flex items-center space-x-3 text-xs font-semibold text-slate-700 dark:text-zinc-300">
            <div className="p-2.5 rounded-2xl bg-[#06C167]/15 text-[#06C167] border border-[#06C167]/30">
              <i className="ri-map-pin-2-fill text-lg"></i>
            </div>
            <div>
              <div className="text-xs text-slate-400 dark:text-zinc-400 font-medium">Distance to Destination</div>
              <div className="text-base font-extrabold text-slate-900 dark:text-white">4.2 Km Remaining</div>
            </div>
          </div>

          <button
            onClick={showFinishRide}
            className="w-full sm:w-56 py-3.5 px-6 bg-[#06C167] hover:bg-[#05a85a] text-black font-extrabold text-sm rounded-2xl shadow-lg shadow-emerald-500/20 active:scale-[0.98] transition-all flex items-center justify-center space-x-2 cursor-pointer"
          >
            <i className="ri-flag-checkered-fill text-lg"></i>
            <span>Complete Ride</span>
          </button>
        </footer>
      </section>

      {/* Finish Ride Panel Overlay */}
      {finishRidePanel && (
        <section
          ref={finishRideRef}
          className="w-full fixed bottom-0 left-0 right-0 z-50 p-6 sm:p-8 bg-white dark:bg-[#0d0d12] border-t border-slate-200 dark:border-zinc-800 rounded-t-3xl shadow-2xl translate-y-full transition-transform duration-500"
        >
          <div className="max-w-md mx-auto text-center">
            <div className="w-14 h-14 mx-auto mb-4 rounded-2xl bg-emerald-500/15 border border-emerald-500/30 text-[#06C167] flex items-center justify-center">
              <i className="ri-checkbox-circle-fill text-3xl"></i>
            </div>
            <h2 className="text-xl font-bold text-slate-900 dark:text-white mb-1">
              Confirm End of Ride
            </h2>
            <p className="text-xs text-slate-500 dark:text-zinc-400 mb-6">
              Has the passenger arrived safely at their destination?
            </p>

            <div className="grid grid-cols-2 gap-3">
              <button
                onClick={hideFinishRide}
                className="py-3 px-4 rounded-xl border border-slate-200 dark:border-zinc-800 text-slate-700 dark:text-zinc-300 font-bold text-xs hover:bg-slate-100 dark:hover:bg-zinc-800 transition-colors"
              >
                Cancel
              </button>
              <button
                onClick={handleFinishRide}
                className="py-3 px-4 rounded-xl bg-[#06C167] hover:bg-[#05a85a] text-black font-extrabold text-xs shadow-lg shadow-emerald-500/20 transition-all"
              >
                Confirm Drop-off
              </button>
            </div>
          </div>
        </section>
      )}
    </main>
  );
};

export default CaptainRiding;

