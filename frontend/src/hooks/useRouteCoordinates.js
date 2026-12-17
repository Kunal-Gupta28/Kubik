import { useState, useEffect } from "react";
import { DEFAULT_CENTER, geocodeAddress, fetchOSRMRoute } from "../lib/mapHelpers";

// Resolves pickup/destination coordinates and fetches driving route path (Google Directions or OSRM)
export default function useRouteCoordinates({
  pickup,
  destination,
  coordinates,
  mapReady,
  useGoogle,
  isLoaded,
  userType,
  userPosRef,
  captainPosRef,
}) {
  const [pickupCoords, setPickupCoords] = useState(null);
  const [destinationCoords, setDestinationCoords] = useState(null);
  const [routePath, setRoutePath] = useState(null);

  // Geocode pickup & destination only when addresses or coordinates prop change (not on every GPS tick)
  useEffect(() => {
    if (!mapReady) return;
    let cancelled = false;

    const updateCoordinates = async () => {
      let pCoords = null;
      let dCoords = null;

      if (pickup && typeof pickup === "string") {
        pCoords = await geocodeAddress(pickup, { useGoogle, userType });
      }
      if (cancelled) return;

      if (!pCoords && coordinates?.pickup) {
        pCoords = {
          lat: Number(coordinates.pickup.latitude || coordinates.pickup.ltd || coordinates.pickup.lat),
          lng: Number(coordinates.pickup.longitude || coordinates.pickup.lng),
        };
      }

      if (!pCoords) {
        const uPos = userPosRef.current;
        const cPos = captainPosRef.current;
        if (uPos?.lat && uPos?.lng) pCoords = uPos;
        else if (cPos?.lat && cPos?.lng) pCoords = cPos;
        else pCoords = DEFAULT_CENTER;
      }

      if (destination && typeof destination === "string") {
        dCoords = await geocodeAddress(destination, { useGoogle, userType });
      }
      if (cancelled) return;

      if (!dCoords && coordinates?.destination) {
        dCoords = {
          lat: Number(coordinates.destination.latitude || coordinates.destination.ltd || coordinates.destination.lat),
          lng: Number(coordinates.destination.longitude || coordinates.destination.lng),
        };
      }

      setPickupCoords(pCoords);
      setDestinationCoords(dCoords);
    };

    const timer = setTimeout(updateCoordinates, 500);
    return () => {
      cancelled = true;
      clearTimeout(timer);
    };
  }, [pickup, destination, coordinates, mapReady, useGoogle, userType, userPosRef, captainPosRef]);

  // Fetch driving route polyline
  useEffect(() => {
    const controller = new AbortController();
    let isMounted = true;

    const getDirections = async () => {
      if (!pickupCoords || !destinationCoords) {
        if (isMounted) setRoutePath(null);
        return;
      }

      if (useGoogle && isLoaded && window.google?.maps?.DirectionsService) {
        const directionsService = new window.google.maps.DirectionsService();
        directionsService.route(
          {
            origin: pickupCoords,
            destination: destinationCoords,
            travelMode: window.google.maps.TravelMode.DRIVING,
          },
          async (result, status) => {
            if (!isMounted) return;
            if (status === "OK" && result.routes?.[0]?.overview_path) {
              setRoutePath(result.routes[0].overview_path);
            } else {
              console.warn("Google Directions failed, fetching real-road OSRM route:", status);
              const osrmPath = await fetchOSRMRoute(pickupCoords, destinationCoords, controller.signal);
              if (isMounted) setRoutePath(osrmPath);
            }
          }
        );
      } else {
        const osrmPath = await fetchOSRMRoute(pickupCoords, destinationCoords, controller.signal);
        if (isMounted) setRoutePath(osrmPath);
      }
    };

    getDirections();

    return () => {
      isMounted = false;
      controller.abort();
    };
  }, [pickupCoords, destinationCoords, isLoaded, useGoogle]);

  return { pickupCoords, destinationCoords, routePath };
}
