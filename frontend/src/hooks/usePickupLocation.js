import { useState, useRef, useCallback, useEffect } from "react";
import axios from "axios";
import { apiUrl } from "../lib/api";

// Manages live GPS coordinates from the map and reverse-geocodes them into a pickup address
export default function usePickupLocation({ setPickup }) {
  const [locating, setLocating] = useState(false);
  const [locationError, setLocationError] = useState("");

  const locatingRef = useRef(false);
  const mountedRef = useRef(true);
  const pickupCoordsRef = useRef(null);
  const liveCoordsRef = useRef(null);
  const locationWaiterRef = useRef(null);
  const waitTimerRef = useRef(null);

  useEffect(() => {
    mountedRef.current = true;
    return () => {
      mountedRef.current = false;
      if (waitTimerRef.current) clearTimeout(waitTimerRef.current);
      locationWaiterRef.current = null;
    };
  }, []);

  const handleMapLocation = useCallback((coords) => {
    liveCoordsRef.current = coords;
    if (locationWaiterRef.current) {
      locationWaiterRef.current.resolve(coords);
      locationWaiterRef.current = null;
    }
  }, []);

  const waitForLiveLocation = async () => {
    if (liveCoordsRef.current) return liveCoordsRef.current;
    if (!navigator.geolocation) {
      throw new Error("Geolocation not supported");
    }

    // Fail fast if permission is already explicitly denied
    if (navigator.permissions?.query) {
      try {
        const status = await navigator.permissions.query({ name: "geolocation" });
        if (status.state === "denied") {
          const err = new Error("Location permission denied");
          err.code = 1;
          throw err;
        }
      } catch (err) {
        if (err?.code === 1) throw err;
      }
    }

    return new Promise((resolve, reject) => {
      waitTimerRef.current = setTimeout(() => {
        locationWaiterRef.current = null;
        navigator.geolocation.getCurrentPosition(
          (pos) => resolve({
            latitude: pos.coords.latitude,
            longitude: pos.coords.longitude,
            accuracy: pos.coords.accuracy,
          }),
          reject,
          { enableHighAccuracy: false, timeout: 5000, maximumAge: 60000 }
        );
      }, 2500);

      locationWaiterRef.current = {
        resolve: (coords) => {
          clearTimeout(waitTimerRef.current);
          waitTimerRef.current = null;
          resolve(coords);
        },
      };
    });
  };

  const locateMe = useCallback(async () => {
    if (locatingRef.current) return { address: "", lowAccuracy: false };
    locatingRef.current = true;
    setLocating(true);
    setLocationError("");

    let address = "";
    let lowAccuracy = false;

    try {
      const coords = await waitForLiveLocation();
      if (!mountedRef.current) return { address: "", lowAccuracy: false };

      pickupCoordsRef.current = { latitude: coords.latitude, longitude: coords.longitude };
      if (coords.accuracy > 2000) {
        lowAccuracy = true;
        setLocationError("Location accuracy is low. Please verify or type your pickup address.");
      }

      try {
        const response = await axios.get(apiUrl("/maps/getReverseGeocode"), {
          params: { lat: coords.latitude, lng: coords.longitude },
        });
        address = response.data?.address || "";
      } catch (geoErr) {
        console.warn("Reverse geocode failed, using coordinates:", geoErr.message);
      }

      if (!address) {
        address = `Current Location (${coords.latitude.toFixed(5)}, ${coords.longitude.toFixed(5)})`;
      }
    } catch (err) {
      pickupCoordsRef.current = null;
      console.warn("Could not get current location:", err.message);
      if (mountedRef.current) {
        setLocationError(
          err.code === 1
            ? "Location access is blocked. Allow it in your browser or type your pickup."
            : "Could not get your location. Please type your pickup."
        );
      }
    } finally {
      locatingRef.current = false;
      if (mountedRef.current) setLocating(false);
    }

    if (address && mountedRef.current) setPickup(address);
    return { address, lowAccuracy };
  }, [setPickup]);

  const clearPickupCoords = useCallback(() => {
    pickupCoordsRef.current = null;
  }, []);

  const clearLocationError = useCallback(() => {
    setLocationError("");
  }, []);

  return {
    locating,
    locationError,
    pickupCoordsRef,
    handleMapLocation,
    locateMe,
    clearPickupCoords,
    clearLocationError,
  };
}
