import React, { useEffect, useRef, useState } from "react";
import { MapLoader } from "./Loader";

import {
  GoogleMap,
  useJsApiLoader,
  Polyline,
} from "@react-google-maps/api";
import "remixicon/fonts/remixicon.css";

// Map container style
const containerStyle = {
  width: "100%",
  height: "100%",
  position: "relative",
};

const libraries = ["marker", "places"];

const MyMap = (props) => {
  const { pickup: pickup_1, destination: destination_1, coordinates, userType } = props;

  const [pickupCoords, setPickupCoords] = useState(null);
  const [destinationCoords, setDestinationCoords] = useState(null);
  const [currentPosition, setCurrentPosition] = useState({ lat: 28.6139, lng: 77.2090 });
  const [routePath, setRoutePath] = useState(null);

  const mapRef = useRef(null);
  const markerRef = useRef(null);
  const destinationMarkerRef = useRef(null);
  const pickupMarkerRef = useRef(null);

  const { isLoaded } = useJsApiLoader({
    googleMapsApiKey: import.meta.env.VITE_GOOGLE_MAP_API_KEY,
    libraries,
    mapIds: [import.meta.env.VITE_MAP_ID],
  });

  // Convert address to coordinates
  useEffect(() => {
    const geocodeAddress = async (address) => {
      if (!address || !window.google?.maps?.Geocoder) return null;
      
      const geocoder = new window.google.maps.Geocoder();
      try {
        const result = await new Promise((resolve, reject) => {
          geocoder.geocode({ address }, (results, status) => {
            if (status === 'OK' && results[0]) {
              resolve(results[0].geometry.location);
            } else {
              reject(new Error(`Geocoding failed: ${status}`));
            }
          });
        });
        return { lat: result.lat(), lng: result.lng() };
      } catch (error) {
        console.error('Geocoding error:', error);
        return null;
      }
    };

    const updateCoordinates = async () => {
      // Handle pickup coordinates
      if (pickup_1 && typeof pickup_1 === 'string') {
        const coords = await geocodeAddress(pickup_1);
        if (coords) setPickupCoords(coords);
      } else if (coordinates?.pickup) {
        setPickupCoords({
          lat: coordinates.pickup.latitude,
          lng: coordinates.pickup.longitude
        });
      }

      // Handle destination coordinates
      if (destination_1 && typeof destination_1 === 'string') {
        const coords = await geocodeAddress(destination_1);
        if (coords) setDestinationCoords(coords);
      } else if (coordinates?.destination) {
        setDestinationCoords({
          lat: coordinates.destination.latitude,
          lng: coordinates.destination.longitude
        });
      }
    };

    if (isLoaded) {
      updateCoordinates();
    }
  }, [pickup_1, destination_1, coordinates, isLoaded]);

  // Get user location on mount with fallback to default position
  useEffect(() => {
    const defaultLoc = { lat: 28.6139, lng: 77.2090 };
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        ({ coords }) => {
          const userLoc = { lat: coords.latitude, lng: coords.longitude };
          setCurrentPosition(userLoc);
        },
        (error) => {
          console.warn("Geolocation error/denied, using default location:", error);
          setCurrentPosition(defaultLoc);
        },
        { enableHighAccuracy: true, timeout: 10000, maximumAge: 60000 }
      );
    } else {
      setCurrentPosition(defaultLoc);
    }
  }, []);

  // Fetch directions and set route path
  useEffect(() => {
    if (
      isLoaded &&
      pickupCoords &&
      destinationCoords &&
      window.google?.maps?.DirectionsService
    ) {
      const directionsService = new window.google.maps.DirectionsService();

      directionsService.route(
        {
          origin: pickupCoords,
          destination: destinationCoords,
          travelMode: window.google.maps.TravelMode.DRIVING,
        },
        (result, status) => {
          if (status === "OK") {
            setRoutePath(result.routes[0].overview_path);
          } else {
            console.error("Directions request failed:", status);
          }
        }
      );
    }
  }, [pickupCoords, destinationCoords, isLoaded]);

const getMarkerHTML = (type, titleText) => {
  if (type === "user") {
    return `
      <div style="position: relative; display: flex; flex-direction: column; align-items: center; cursor: pointer; transform: translateY(-10px);">
        <div style="position: absolute; width: 44px; height: 44px; border-radius: 50%; background: rgba(6, 193, 103, 0.35); animation: ping 2s cubic-bezier(0, 0, 0.2, 1) infinite; top: 18px; pointer-events: none;"></div>
        <div style="background: rgba(11, 15, 23, 0.92); border: 1.5px solid #06C167; color: #FFFFFF; font-size: 10px; font-weight: 800; padding: 4px 10px; border-radius: 20px; text-transform: uppercase; letter-spacing: 0.8px; box-shadow: 0 8px 24px rgba(0,0,0,0.5); backdrop-filter: blur(12px); white-space: nowrap; margin-bottom: 5px; font-family: system-ui, sans-serif;">
          ${titleText || "YOU ARE HERE"}
        </div>
        <div style="width: 34px; height: 34px; border-radius: 50%; background: linear-gradient(135deg, #06C167, #038044); border: 3px solid #FFFFFF; box-shadow: 0 10px 25px rgba(6, 193, 103, 0.6); display: flex; align-items: center; justify-content: center; color: #FFFFFF; font-size: 16px;">
          <i class="ri-user-3-fill"></i>
        </div>
        <div style="width: 0; height: 0; border-left: 6px solid transparent; border-right: 6px solid transparent; border-top: 8px solid #038044; margin-top: -1px;"></div>
      </div>
    `;
  }

  if (type === "captain") {
    return `
      <div style="position: relative; display: flex; flex-direction: column; align-items: center; cursor: pointer; transform: translateY(-10px);">
        <div style="position: absolute; width: 48px; height: 48px; border-radius: 50%; background: rgba(6, 193, 103, 0.3); animation: ping 2s cubic-bezier(0, 0, 0.2, 1) infinite; top: 18px; pointer-events: none;"></div>
        <div style="background: rgba(11, 15, 23, 0.92); border: 1.5px solid #06C167; color: #06C167; font-size: 10px; font-weight: 800; padding: 4px 10px; border-radius: 20px; text-transform: uppercase; letter-spacing: 0.8px; box-shadow: 0 8px 24px rgba(0,0,0,0.5); backdrop-filter: blur(12px); white-space: nowrap; margin-bottom: 5px; font-family: system-ui, sans-serif;">
          ${titleText || "CAPTAIN ON WAY"}
        </div>
        <div style="width: 38px; height: 38px; border-radius: 12px; background: #0B0F17; border: 2.5px solid #06C167; box-shadow: 0 10px 25px rgba(6, 193, 103, 0.5); display: flex; align-items: center; justify-content: center; color: #06C167; font-size: 20px;">
          <i class="ri-car-fill"></i>
        </div>
        <div style="width: 0; height: 0; border-left: 6px solid transparent; border-right: 6px solid transparent; border-top: 8px solid #0B0F17; margin-top: -1px;"></div>
      </div>
    `;
  }

  if (type === "pickup") {
    return `
      <div style="position: relative; display: flex; flex-direction: column; align-items: center; cursor: pointer; transform: translateY(-10px);">
        <div style="background: rgba(11, 15, 23, 0.92); border: 1px solid rgba(6, 193, 103, 0.4); color: #06C167; font-size: 10px; font-weight: 800; padding: 4px 10px; border-radius: 20px; text-transform: uppercase; letter-spacing: 0.8px; box-shadow: 0 8px 24px rgba(0,0,0,0.5); backdrop-filter: blur(12px); white-space: nowrap; margin-bottom: 5px; font-family: system-ui, sans-serif;">
          ${titleText || "PICKUP POINT"}
        </div>
        <div style="width: 34px; height: 34px; border-radius: 10px; background: #000000; border: 2.5px solid #06C167; box-shadow: 0 10px 25px rgba(0, 0, 0, 0.7); display: flex; align-items: center; justify-content: center; color: #06C167; font-size: 18px;">
          <i class="ri-map-pin-2-fill"></i>
        </div>
        <div style="width: 0; height: 0; border-left: 6px solid transparent; border-right: 6px solid transparent; border-top: 8px solid #000000; margin-top: -1px;"></div>
      </div>
    `;
  }

  if (type === "destination") {
    return `
      <div style="position: relative; display: flex; flex-direction: column; align-items: center; cursor: pointer; transform: translateY(-10px);">
        <div style="background: rgba(11, 15, 23, 0.92); border: 1px solid rgba(239, 68, 68, 0.4); color: #F87171; font-size: 10px; font-weight: 800; padding: 4px 10px; border-radius: 20px; text-transform: uppercase; letter-spacing: 0.8px; box-shadow: 0 8px 24px rgba(0,0,0,0.5); backdrop-filter: blur(12px); white-space: nowrap; margin-bottom: 5px; font-family: system-ui, sans-serif;">
          ${titleText || "DESTINATION"}
        </div>
        <div style="width: 34px; height: 34px; border-radius: 50%; background: linear-gradient(135deg, #EF4444, #991B1B); border: 3px solid #FFFFFF; box-shadow: 0 10px 25px rgba(239, 68, 68, 0.6); display: flex; align-items: center; justify-content: center; color: #FFFFFF; font-size: 16px;">
          <i class="ri-flag-fill"></i>
        </div>
        <div style="width: 0; height: 0; border-left: 6px solid transparent; border-right: 6px solid transparent; border-top: 8px solid #991B1B; margin-top: -1px;"></div>
      </div>
    `;
  }
};

  // Map load handler
  const handleMapLoad = (map) => {
    mapRef.current = map;

    if (!window.google?.maps?.marker) return;

    const { AdvancedMarkerElement } = window.google.maps.marker;

    // Create user/captain marker
    if (currentPosition) {
      const userMarkerEl = document.createElement("div");
      userMarkerEl.innerHTML = getMarkerHTML(userType === "captain" ? "captain" : "user", userType === "captain" ? "YOU (CAPTAIN)" : "YOU ARE HERE");

      markerRef.current = new AdvancedMarkerElement({
        map,
        position: currentPosition,
        content: userMarkerEl,
        title: userType === "captain" ? "You (Captain)" : "You are here!",
      });
    }

    // Create pickup marker
    if (pickupCoords) {
      const pickupMarkerEl = document.createElement("div");
      pickupMarkerEl.innerHTML = getMarkerHTML("pickup", "PICKUP POINT");

      pickupMarkerRef.current = new AdvancedMarkerElement({
        map,
        position: pickupCoords,
        content: pickupMarkerEl,
        title: "Pickup Location",
      });
    }

    // Create destination marker
    if (destinationCoords) {
      const destMarkerEl = document.createElement("div");
      destMarkerEl.innerHTML = getMarkerHTML("destination", "DESTINATION");

      destinationMarkerRef.current = new AdvancedMarkerElement({
        map,
        position: destinationCoords,
        content: destMarkerEl,
        title: "Destination",
      });
    }
  };

  // Center map on current location
  const recenterMap = () => {
    if (mapRef.current && currentPosition) {
      mapRef.current.setCenter(currentPosition);
      mapRef.current.setZoom(15);
    }
  };

  // Update markers when position or destination changes
  useEffect(() => {
    if (!mapRef.current || !window.google?.maps?.marker) return;

    const { AdvancedMarkerElement } = window.google.maps.marker;

    // Update user/captain marker
    if (currentPosition) {
      if (!markerRef.current) {
        const userMarkerEl = document.createElement("div");
        userMarkerEl.innerHTML = getMarkerHTML(userType === "captain" ? "captain" : "user", userType === "captain" ? "YOU (CAPTAIN)" : "YOU ARE HERE");
        markerRef.current = new AdvancedMarkerElement({
          map: mapRef.current,
          position: currentPosition,
          content: userMarkerEl,
          title: userType === "captain" ? "You (Captain)" : "You are here!",
        });
      } else {
        markerRef.current.position = currentPosition;
      }
    }

    // Update pickup marker
    if (pickupCoords) {
      if (!pickupMarkerRef.current) {
        const pickupMarkerEl = document.createElement("div");
        pickupMarkerEl.innerHTML = getMarkerHTML("pickup", "PICKUP POINT");
        pickupMarkerRef.current = new AdvancedMarkerElement({
          map: mapRef.current,
          position: pickupCoords,
          content: pickupMarkerEl,
          title: "Pickup Location",
        });
      } else {
        pickupMarkerRef.current.position = pickupCoords;
      }
    }

    // Update destination marker
    if (destinationCoords) {
      if (!destinationMarkerRef.current) {
        const destMarkerEl = document.createElement("div");
        destMarkerEl.innerHTML = getMarkerHTML("destination", "DESTINATION");
        destinationMarkerRef.current = new AdvancedMarkerElement({
          map: mapRef.current,
          position: destinationCoords,
          content: destMarkerEl,
          title: "Destination",
        });
      } else {
        destinationMarkerRef.current.position = destinationCoords;
      }
    }
  }, [currentPosition, pickupCoords, destinationCoords, userType]);

  if (!isLoaded) return <div className="h-full w-full relative bg-[#0B0F17] flex items-center justify-center"><MapLoader message="Loading Map API... "/></div>;
  if (!currentPosition) return <div className="h-full w-full relative bg-[#0B0F17] flex items-center justify-center"><MapLoader message="Getting your location... "/></div>;

  return (
    <div style={containerStyle}>
      <GoogleMap
        mapContainerStyle={{ width: "100%", height: "100%" }}
        center={currentPosition}
        zoom={15}
        onLoad={handleMapLoad}
        options={{
          mapId: import.meta.env.VITE_MAP_ID,
          disableDefaultUI: true,
        }}
      >
        {routePath && (
          <Polyline
            path={routePath}
            options={{
              strokeColor: "#06C167",
              strokeOpacity: 0.9,
              strokeWeight: 6,
            }}
          />
        )}
      </GoogleMap>

      <button
        onClick={recenterMap}
        className="w-12 h-12 absolute bottom-6 right-6 bg-[#0B0F17]/90 text-[#06C167] border border-[#06C167]/30 rounded-2xl p-2.5 shadow-2xl backdrop-blur-xl hover:scale-110 hover:bg-[#06C167] hover:text-black transition-all active:scale-95 cursor-pointer flex items-center justify-center z-20"
        title="Recenter Map"
      >
        <i className="ri-focus-3-line text-2xl font-bold"></i>
      </button>
    </div>
  );
};

export default MyMap;
