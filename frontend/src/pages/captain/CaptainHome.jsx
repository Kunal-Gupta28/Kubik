import React, { useContext, useEffect, useRef, useState } from "react";
import { toast } from "react-hot-toast";
import axios from "axios";
import SidebarHeader from "../../components/layout/SidebarHeader";
import PopUpModal from "../../components/captain/PopUpModal";
import { usePanelSlide } from "../../hooks/usePanelSlide";
import { useMenuAnimation } from "../../hooks/useMenuAnimation";
import LiveTracking from "../../components/ride/LiveTracking";
import CaptainDetails from "../../components/captain/CaptainDetails";
import RidePopUpPanel from "../../components/captain/RidePopUpPanel";
import ConfirmRidePopUpPanel from "../../components/captain/ConfirmRidePopUpPanel";

// context
import { useCaptainContext } from "../../context/CaptainContext";
import { SocketContext } from "../../context/socketContext";
import { useRideContext } from "../../context/RideContext";
import { apiUrl } from "../../lib/api";
import { getPosition } from "../../lib/location";

const CaptainHome = () => {
  const ridePopUpPanelRef = useRef(null);
  const confirmRidePopUpPanelRef = useRef(null);
  const menuRef = useRef(null);

  const [coordinates, setCoordinates] = useState(null);
  const [ridePopUpPanel, setRidePopUpPanel] = useState(false);
  const [confirmRidePopUpPanel, setConfirmRidePopUpPanel] = useState(false);
  const [isMenuOpen] = useState(false);

  const { socket } = useContext(SocketContext);
  const { captain } = useCaptainContext();
  const { ride, setRide } = useRideContext()

  const [accepting, setAccepting] = useState(false);

  useEffect(() => {
    if (!captain?._id || !socket) return;

    socket.emit("join", {
      userId: captain._id,
      userType: "captain",
    });

    const updateLocation = async () => {
      try {
        const { coords } = await getPosition();
        setCoordinates({ lat: coords.latitude, lng: coords.longitude });
        socket.emit("update-location-captain", {
          userId: captain._id,
          ltd: coords.latitude,
          lng: coords.longitude,
        });
      } catch (error) {
        console.warn("Could not get captain location:", error.message);
      }
    };

    const intervalId = setInterval(updateLocation, 10000);
    updateLocation();

    socket.on("new-ride", (data) => {
      if (ride?.status === "accepted" || ride?.status === "ongoing") return;
      setRide(data);
      setRidePopUpPanel(true);
    });

    return () => {
      clearInterval(intervalId);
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

  // popup animations
  const popUpSlide = { duration: 0.4, exitDuration: 0.3 };
  usePanelSlide(ridePopUpPanelRef, ridePopUpPanel, popUpSlide);
  usePanelSlide(confirmRidePopUpPanelRef, confirmRidePopUpPanel, popUpSlide);
  
  useMenuAnimation(menuRef, isMenuOpen);
  

  return (
    <div className="h-[100dvh] w-full max-w-full overflow-hidden flex flex-col lg:flex-row bg-gray-100 dark:bg-gray-900 relative font-sans">
      {/* Desktop Left Sidebar / Mobile Bottom Sheet Container */}
      <div className="order-2 lg:order-1 w-full lg:w-[440px] xl:w-[480px] h-[45dvh] lg:h-full flex flex-col relative z-30 flex-shrink-0 lg:border-r border-slate-200/80 dark:border-zinc-800/80 bg-white/95 dark:bg-[#0d0d12]/95 backdrop-blur-2xl shadow-2xl overflow-hidden">
        {/* Sidebar Header inside Left Panel */}
        <SidebarHeader userType="captain" />
        
        {ride?.status === "accepted" && (
          <button onClick={() => setConfirmRidePopUpPanel(true)} className="m-4 p-4 rounded-2xl bg-amber-400 text-black text-left font-semibold">
            <span className="block text-xs mb-1">ACTIVE PICKUP</span>
            Meet your passenger · Verify OTP →
          </button>
        )}
        {/* Scrollable Captain Details Body */}
        <div className="flex-1 overflow-y-auto no-scrollbar">
          <CaptainDetails captain={captain} />
        </div>
      </div>

      {/* Live Map Section (Right side on Desktop) */}
      <div className="order-1 lg:order-2 h-[65%] lg:h-full flex-1 w-full relative z-10">
        <LiveTracking
          coordinates={coordinates}
          userType="captain"
        />
      </div>

      {/* Incoming ride request */}
      <PopUpModal ref={ridePopUpPanelRef}>
        <RidePopUpPanel
          confirmRide={confirmRide}
          accepting={accepting}
          setRidePopUpPanel={setRidePopUpPanel}
          setConfirmRidePopUpPanel={setConfirmRidePopUpPanel}
        />
      </PopUpModal>

      {/* OTP confirmation */}
      <PopUpModal ref={confirmRidePopUpPanelRef}>
        <ConfirmRidePopUpPanel
          setRidePopUpPanel={setRidePopUpPanel}
          setConfirmRidePopUpPanel={setConfirmRidePopUpPanel}
        />
      </PopUpModal>
    </div>
  );
};

export default CaptainHome;
