import { useState, useRef, useCallback, useEffect } from "react";
import axios from "axios";
import { apiUrl } from "../lib/api";

// Manages the multi-step ride booking flow (search -> choose -> searching -> arriving)
export default function useRideBooking({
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
}) {
  const [step, setStep] = useState("search");
  const [vehicle, setVehicle] = useState(null);
  const [booking, setBooking] = useState(false);
  const [bookingError, setBookingError] = useState("");

  const rideIdRef = useRef(null);
  const bookingRef = useRef(false);
  const stepRef = useRef(step);
  const pickupRef = useRef(pickup);
  const destinationRef = useRef(destination);

  useEffect(() => { stepRef.current = step; }, [step]);
  useEffect(() => { pickupRef.current = pickup; }, [pickup]);
  useEffect(() => { destinationRef.current = destination; }, [destination]);

  // Reset search state on mount; on unmount only clear if not transitioning into an active ride
  useEffect(() => {
    setPickup("");
    setDestination("");
    setRide(null);
    return () => {
      if (stepRef.current !== "arriving") {
        setPickup("");
        setDestination("");
        setRide(null);
      }
    };
  }, [setPickup, setDestination, setRide]);

  const saveCoordinates = useCallback(async (from, to, exactPickupCoords = null) => {
    try {
      const response = await axios.get(apiUrl("/maps/getAddressCoordinates"), {
        params: { pickup: from, destination: to },
      });
      const coords = { ...response.data };
      if (exactPickupCoords) coords.pickup = exactPickupCoords;
      localStorage.setItem("coordinates", JSON.stringify(coords));
    } catch (err) {
      console.error("Error fetching coordinates:", err.response?.data || err.message);
    }
  }, []);

  const seePrices = useCallback(async (e) => {
    e.preventDefault();
    const dest = destination.trim();
    if (!dest) return;

    let from = pickup.trim();
    let lowAccuracy = false;

    if (!from) {
      const located = await locateMe();
      from = located.address;
      lowAccuracy = located.lowAccuracy;
    }
    if (!from) return;

    if (from.toLowerCase() === dest.toLowerCase()) {
      setBookingError("Pickup and destination cannot be the same.");
      return;
    }

    setVehicle(null);
    setBookingError("");
    if (!lowAccuracy) clearLocationError();
    setStep("choose");
    await saveCoordinates(from, dest, pickupCoordsRef.current);
  }, [destination, pickup, locateMe, clearLocationError, saveCoordinates, pickupCoordsRef]);

  const confirmRide = useCallback(async () => {
    if (!vehicle || bookingRef.current) return;
    bookingRef.current = true;
    setBooking(true);
    setBookingError("");

    try {
      const response = await axios.post(apiUrl("/rides/create"), {
        pickupPoint: pickupRef.current,
        destination: destinationRef.current,
        fare: vehicle.fare,
        distance,
        duration,
      });
      rideIdRef.current = response.data._id;
      setVehicleInfo(vehicle);
      setStep((current) => (current === "arriving" ? current : "searching"));
    } catch (err) {
      console.error("Error creating ride:", err);
      setBookingError("Could not book this ride. Please try again.");
    } finally {
      bookingRef.current = false;
      setBooking(false);
    }
  }, [vehicle, distance, duration, setVehicleInfo]);

  const stopSearch = useCallback(async (message = "") => {
    if (rideIdRef.current) {
      try {
        await axios.post(apiUrl("/rides/cancel"), { rideId: rideIdRef.current });
      } catch (err) {
        // 409: a captain accepted just now, "ride-confirmed" moves the screen on
        if (err.response?.status === 409) return;
        console.error("Error cancelling ride:", err);
      }
    }
    setBookingError(message);
    setStep((current) => (current === "searching" ? "choose" : current));
  }, []);

  const handleBackToSearch = useCallback(() => {
    setBookingError("");
    setStep("search");
  }, []);

  return {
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
  };
}
