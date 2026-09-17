import React, { useContext, useEffect, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import { toast } from "react-hot-toast";
import axios from "axios";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import SidebarHeader from "../../components/SidebarHeader";
import LiveTracking from "../../components/LiveTracking";
import CaptainDetails from "../../components/CaptainDetails";
import RidePopUpPanel from "../../components/RidePopUpPanel";
import ConfirmRidePopUpPanel from "../../components/ConfirmRidePopUpPanel";

// context
import { useCaptainContext } from "../../context/CaptainContext";
import { SocketContext } from "../../context/socketContext";
import { useRideContext } from "../../context/RideContext";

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
        `${import.meta.env.VITE_BASE_URL}/rides/confirm`,
        { rideId:ride._id },
        {
          headers: {
            Authorization: `Bearer ${localStorage.getItem("token")}`,
          },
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

  // GSAP animations for popups with backdrop opacity and slide
  useGSAP(() => {
    if (ridePopUpPanelRef.current) {
      if (ridePopUpPanel) {
        gsap.set(ridePopUpPanelRef.current, { display: 'flex' });
        gsap.to(ridePopUpPanelRef.current, {
          y: "0%",
          opacity: 1,
          duration: 0.4,
          ease: "power3.out",
        });
      } else {
        gsap.to(ridePopUpPanelRef.current, {
          y: "100%",
          opacity: 0,
          duration: 0.3,
          ease: "power3.in",
          onComplete: () => {
            gsap.set(ridePopUpPanelRef.current, { display: 'none' });
          }
        });
      }
    }
  }, [ridePopUpPanel]);
  
  useGSAP(() => {
    if (confirmRidePopUpPanelRef.current) {
      if (confirmRidePopUpPanel) {
        gsap.set(confirmRidePopUpPanelRef.current, { display: 'flex' });
        gsap.to(confirmRidePopUpPanelRef.current, {
          y: "0%",
          opacity: 1,
          duration: 0.4,
          ease: "power3.out",
        });
      } else {
        gsap.to(confirmRidePopUpPanelRef.current, {
          y: "100%",
          opacity: 0,
          duration: 0.3,
          ease: "power3.in",
          onComplete: () => {
            gsap.set(confirmRidePopUpPanelRef.current, { display: 'none' });
          }
        });
      }
    }
  }, [confirmRidePopUpPanel]);
  
  useGSAP(() => {
    if (menuRef.current) {
      gsap.to(menuRef.current, {
        opacity: isMenuOpen ? 1 : 0,
        y: isMenuOpen ? 0 : -100,
        duration: 0.3,
        ease: "power2.out",
      });
    }
  }, [isMenuOpen]);
  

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

      {/* Incoming Ride Panel - Responsive Modal Container */}
      <div
        ref={ridePopUpPanelRef}
        className="hidden fixed inset-0 z-50 flex items-end lg:items-center justify-center p-0 lg:p-6 bg-black/60 dark:bg-black/80 backdrop-blur-md"
      >
        <div className="w-full max-w-md lg:max-w-xl max-h-[85dvh] overflow-y-auto no-scrollbar shadow-2xl">
          <RidePopUpPanel
            confirmRide={confirmRide}
            setRidePopUpPanel={setRidePopUpPanel}
            setConfirmRidePopUpPanel={setConfirmRidePopUpPanel}
          />
        </div>
      </div>

      {/* Confirm Ride Panel - Responsive Modal Container */}
      <div
        ref={confirmRidePopUpPanelRef}
        className="hidden fixed inset-0 z-50 flex items-end lg:items-center justify-center p-0 lg:p-6 bg-black/60 dark:bg-black/80 backdrop-blur-md"
      >
        <div className="w-full max-w-md lg:max-w-xl max-h-[85dvh] overflow-y-auto no-scrollbar shadow-2xl">
          <ConfirmRidePopUpPanel
            setRidePopUpPanel={setRidePopUpPanel}
            setConfirmRidePopUpPanel={setConfirmRidePopUpPanel}
          />
        </div>
      </div>
    </div>
  );
};

export default CaptainHome;
