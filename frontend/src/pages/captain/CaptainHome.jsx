import React, { useContext, useEffect, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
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
import { apiUrl, authHeader } from "../../lib/api";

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

  const navigate = useNavigate();
  const [setActiveRide] = useState(null);

  useEffect(() => {
    if (!captain) return;

    socket.emit("join", {
      userId: captain._id,
      userType: "captain",
    });

    const updateLocation = () => {
      if (navigator.geolocation) {
        navigator.geolocation.getCurrentPosition((position) => {
          socket.emit("update-location-captain", {
            userId: captain._id,
            ltd: position.coords.latitude,
            lng: position.coords.longitude,
          });
        });
      }
    };

    const intervalId = setInterval(updateLocation, 10000);
    updateLocation();

    socket.on("new-ride", (data) => {
      setRide(data);
      setRidePopUpPanel(true);
    });

    return () => {
      clearInterval(intervalId);
      socket.off("new-ride");
    };
  }, [captain]);

  useEffect(() => {
    const handleRideRequest = (ride) => {
      toast.success("New ride request received!");
      setActiveRide(ride);
    };

    socket?.on("ride-request", handleRideRequest);
    return () => socket?.off("ride-request", handleRideRequest);
  }, [socket]);


  const confirmRide = async (rideId) => {
    try {
      const response = await axios.post(
        apiUrl("/rides/confirm"),
        { rideId:ride._id },
        {
          headers: authHeader(),
        }
      );
      
      if (response.data.success) {
        navigate("/captains/riding", {
          state: { ride: response.data.ride },
        });
      }
    } catch (error) {
      toast.error("Failed to accept ride");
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
