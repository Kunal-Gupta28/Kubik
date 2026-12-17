import { useState, useEffect, useRef } from "react";
import { DEFAULT_CENTER } from "../lib/mapHelpers";

// Tracks live GPS + socket positions for rider and captain without triggering route re-geocoding
export default function useLivePositions({
  socket,
  ride,
  userType,
  customClientLoc,
  customCaptainLoc,
  onLocationChange,
}) {
  const [userPos, setUserPos] = useState(
    customClientLoc || (userType === "user" ? DEFAULT_CENTER : null)
  );
  const [captainPos, setCaptainPos] = useState(
    customCaptainLoc || (userType === "captain" ? { lat: 28.6210, lng: 77.2150 } : null)
  );
  const [hasGpsFix, setHasGpsFix] = useState(false);

  const onLocationChangeRef = useRef(onLocationChange);
  onLocationChangeRef.current = onLocationChange;

  const userPosRef = useRef(userPos);
  const captainPosRef = useRef(captainPos);
  useEffect(() => { userPosRef.current = userPos; }, [userPos]);
  useEffect(() => { captainPosRef.current = captainPos; }, [captainPos]);

  // Socket updates for remote captain/user position (isolated by active ride)
  useEffect(() => {
    if (!socket) return;

    const handleCaptainUpdate = (data) => {
      if (ride?.captain || customCaptainLoc) {
        if (data?.location?.ltd && data?.location?.lng) {
          setCaptainPos({ lat: data.location.ltd, lng: data.location.lng });
        }
      }
    };

    const handleUserUpdate = (data) => {
      if (ride?.user || customClientLoc) {
        if (data?.location?.ltd && data?.location?.lng) {
          setUserPos({ lat: data.location.ltd, lng: data.location.lng });
        }
      }
    };

    socket.on("captain-location-updated", handleCaptainUpdate);
    socket.on("user-location-updated", handleUserUpdate);

    return () => {
      socket.off("captain-location-updated", handleCaptainUpdate);
      socket.off("user-location-updated", handleUserUpdate);
    };
  }, [socket, ride, customCaptainLoc, customClientLoc]);

  // Continuous geolocation watch for local device
  useEffect(() => {
    let watchId = null;
    let fallbackWatchId = null;

    if (!navigator.geolocation) return;

    const updatePos = (position) => {
      const coords = { lat: position.coords.latitude, lng: position.coords.longitude };
      setHasGpsFix(true);
      if (userType === "captain") {
        setCaptainPos(coords);
      } else {
        setUserPos(coords);
        onLocationChangeRef.current?.({
          latitude: position.coords.latitude,
          longitude: position.coords.longitude,
          accuracy: position.coords.accuracy,
        });
      }
    };

    navigator.geolocation.getCurrentPosition(updatePos, () => {}, {
      enableHighAccuracy: false,
      timeout: 5000,
      maximumAge: 60000,
    });

    const onHighAccuracyError = (error) => {
      if (error.code === 1) return;
      if (watchId !== null) {
        navigator.geolocation.clearWatch(watchId);
        watchId = null;
      }
      if (fallbackWatchId !== null) {
        navigator.geolocation.clearWatch(fallbackWatchId);
      }
      fallbackWatchId = navigator.geolocation.watchPosition(updatePos, () => {}, {
        enableHighAccuracy: false,
        maximumAge: 30000,
        timeout: 10000,
      });
    };

    watchId = navigator.geolocation.watchPosition(updatePos, onHighAccuracyError, {
      enableHighAccuracy: true,
      maximumAge: 10000,
      timeout: 10000,
    });

    return () => {
      if (watchId !== null) navigator.geolocation.clearWatch(watchId);
      if (fallbackWatchId !== null) navigator.geolocation.clearWatch(fallbackWatchId);
    };
  }, [userType]);

  // Sync custom props if provided
  useEffect(() => {
    if (customClientLoc?.lat && customClientLoc?.lng) {
      setUserPos(customClientLoc);
    }
  }, [customClientLoc]);

  useEffect(() => {
    if (customCaptainLoc?.lat && customCaptainLoc?.lng) {
      setCaptainPos(customCaptainLoc);
    }
  }, [customCaptainLoc]);

  return {
    userPos,
    captainPos,
    userPosRef,
    captainPosRef,
    hasGpsFix,
  };
}
