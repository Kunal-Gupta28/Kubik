import { lazy, Suspense, useContext } from "react";
import { useNavigate } from "react-router-dom";

import AppShell from "../../components/ui/AppShell";
import SidebarHeader from "../../components/layout/SidebarHeader";
import BookingPanel from "../../components/user/BookingPanel";
import BookingFooter from "../../components/user/BookingFooter";

import { SocketContext } from "../../context/socketContext";
import { UserDataContext } from "../../context/UserContext";
import { useRideContext } from "../../context/RideContext";
import usePickupLocation from "../../hooks/usePickupLocation";
import useRideBooking from "../../hooks/useRideBooking";
import useRideSocket from "../../hooks/useRideSocket";

const HomeMapPanel = lazy(() => import("../../components/user/HomeMapPanel"));

const Home = () => {
  const navigate = useNavigate();
  const { user } = useContext(UserDataContext);
  const { socket } = useContext(SocketContext);
  const {
    pickup, setPickup,
    destination, setDestination,
    setRide, setVehicleInfo,
    distance, duration,
  } = useRideContext();

  const {
    locating,
    locationError,
    pickupCoordsRef,
    handleMapLocation,
    locateMe,
    clearPickupCoords,
    clearLocationError,
  } = usePickupLocation({ setPickup });

  const {
    step,
    setStep,
    vehicle,
    setVehicle,
    booking,
    bookingError,
    seePrices,
    confirmRide,
    stopSearch,
    handleBackToSearch,
  } = useRideBooking({
    pickup,
    destination,
    distance,
    duration,
    setPickup,
    setDestination,
    setRide,
    setVehicleInfo,
    locateMe,
    pickupCoordsRef,
    clearLocationError,
  });

  useRideSocket({ socket, user, setRide, setStep, navigate });

  const error = bookingError || locationError;
  const firstName = user?.fullname?.firstname || "there";

  return (
    <AppShell
      header={<SidebarHeader userType="user" />}
      footer={
        <BookingFooter
          step={step}
          hasDestination={!!destination.trim()}
          locating={locating}
          vehicle={vehicle}
          booking={booking}
          onConfirmRide={confirmRide}
          onStopSearch={stopSearch}
        />
      }
      map={
        <Suspense fallback={<div className="w-full h-full bg-neutral-100 dark:bg-neutral-900 animate-pulse" />}>
          <HomeMapPanel
            pickup={pickup}
            destination={destination}
            distance={distance}
            duration={duration}
            step={step}
            onLocationChange={handleMapLocation}
          />
        </Suspense>
      }
    >
      <BookingPanel
        firstName={firstName}
        step={step}
        pickup={pickup}
        destination={destination}
        setPickup={setPickup}
        setDestination={setDestination}
        locating={locating}
        error={error}
        vehicle={vehicle}
        setVehicle={setVehicle}
        onLocateMe={locateMe}
        onClearPickupCoords={clearPickupCoords}
        onSeePrices={seePrices}
        onBackToSearch={handleBackToSearch}
        onStopSearch={stopSearch}
      />
    </AppShell>
  );
};

export default Home;
