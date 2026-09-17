import React, { useEffect, useRef, useState, useCallback, useContext } from "react";
import { MapLoader } from "./Loader";
import { useTheme } from "../context/ThemeContext";
import { SocketContext } from "../context/socketContext";
import { useRideContext } from "../context/RideContext";
import { useCaptainContext } from "../context/CaptainContext";

import {
  GoogleMap,
  useJsApiLoader,
  Polyline,
  MarkerF,
} from "@react-google-maps/api";
import "remixicon/fonts/remixicon.css";

const containerStyle = {
  width: "100%",
  height: "100%",
  position: "relative",
};

const libraries = ["places"];

// Clean Minimal Light Mode JSON style
const lightMapStyle = [
  { featureType: "poi", stylers: [{ visibility: "off" }] },
  { featureType: "transit", stylers: [{ visibility: "off" }] },
  { featureType: "administrative.neighborhood", stylers: [{ visibility: "off" }] },
  { featureType: "administrative.land_parcel", stylers: [{ visibility: "off" }] },
  { featureType: "road", elementType: "labels.icon", stylers: [{ visibility: "off" }] },
  { featureType: "landscape", elementType: "geometry", stylers: [{ color: "#f8fafc" }] },
  { featureType: "water", elementType: "geometry", stylers: [{ color: "#cbd5e1" }] },
  { featureType: "road", elementType: "geometry", stylers: [{ color: "#ffffff" }] },
  { featureType: "road", elementType: "geometry.stroke", stylers: [{ color: "#e2e8f0" }] },
];

// Ultra-sleek Uber-Style Midnight Dark Mode JSON styling
const darkMapStyle = [
  { elementType: "geometry", stylers: [{ color: "#111319" }] },
  { elementType: "labels.text.stroke", stylers: [{ color: "#111319" }, { weight: 2 }] },
  { elementType: "labels.text.fill", stylers: [{ color: "#6b7280" }] },
  { featureType: "poi", stylers: [{ visibility: "off" }] },
  { featureType: "transit", stylers: [{ visibility: "off" }] },
  { featureType: "administrative.locality", elementType: "labels.text.fill", stylers: [{ color: "#9ca3af" }] },
  { featureType: "administrative.neighborhood", stylers: [{ visibility: "off" }] },
  { featureType: "administrative.land_parcel", stylers: [{ visibility: "off" }] },
  { featureType: "road", elementType: "geometry", stylers: [{ color: "#1e212b" }] },
  { featureType: "road", elementType: "geometry.stroke", stylers: [{ color: "#15171f" }] },
  { featureType: "road", elementType: "labels.icon", stylers: [{ visibility: "off" }] },
  { featureType: "road", elementType: "labels.text.fill", stylers: [{ color: "#6b7280" }] },
  { featureType: "road.highway", elementType: "geometry", stylers: [{ color: "#282c38" }] },
  { featureType: "road.highway", elementType: "geometry.stroke", stylers: [{ color: "#1b1e27" }] },
  { featureType: "road.highway", elementType: "labels.text.fill", stylers: [{ color: "#9ca3af" }] },
  { featureType: "water", elementType: "geometry", stylers: [{ color: "#080a0f" }] },
  { featureType: "water", elementType: "labels.text.fill", stylers: [{ color: "#374151" }] },
];

const MyMap = (props) => {
  const { 
    pickup: pickup_1, 
    destination: destination_1, 
    coordinates, 
    userType = "user", 
    vehicleType: propVehicleType,
    captainLocation: customCaptainLoc, 
    clientLocation: customClientLoc 
  } = props;
  
  const { isDarkMode } = useTheme();
  const { socket } = useContext(SocketContext) || {};
  const { pickup: contextPickup, destination: contextDestination, vehicleInfo, ride } = useRideContext() || {};
  const { captain } = useCaptainContext() || {};

  const [pickupCoords, setPickupCoords] = useState(null);
  const [destinationCoords, setDestinationCoords] = useState(null);
  
  // Locked 3D Vehicle Model Type State ("car" | "auto" | "moto")
  const [selectedModel, setSelectedModel] = useState("car");
  
  // Default positions for User and Captain (strictly role-scoped)
  const [userPos, setUserPos] = useState(
    customClientLoc || (userType === "user" ? { lat: 28.6139, lng: 77.2090 } : null)
  );
  const [captainPos, setCaptainPos] = useState(
    customCaptainLoc || (userType === "captain" ? { lat: 28.6210, lng: 77.2150 } : null)
  );
  
  const [routePath, setRoutePath] = useState(null);
  const mapRef = useRef(null);

  const { isLoaded } = useJsApiLoader({
    googleMapsApiKey: import.meta.env.VITE_GOOGLE_MAP_API_KEY,
    libraries,
  });

  // Automatically lock vehicle 3D marker to Captain's registered vehicle type
  useEffect(() => {
    const rawType = (
      propVehicleType || 
      captain?.vehicle?.vehicleType || 
      ride?.captain?.vehicle?.vehicleType || 
      vehicleInfo?.vehicleType || 
      ""
    ).toLowerCase();

    if (rawType.includes("auto")) {
      setSelectedModel("auto");
    } else if (rawType.includes("moto") || rawType.includes("bike")) {
      setSelectedModel("moto");
    } else {
      setSelectedModel("car");
    }
  }, [propVehicleType, captain, ride, vehicleInfo]);

  // Handle socket updates for live captain/user position (isolated by active ride)
  useEffect(() => {
    if (!socket) return;

    const handleCaptainUpdate = (data) => {
      // Only track captain on user map if a ride is active with a captain or custom location is set
      if (ride?.captain || customCaptainLoc) {
        if (data?.location?.ltd && data?.location?.lng) {
          setCaptainPos({ lat: data.location.ltd, lng: data.location.lng });
        }
      }
    };

    const handleUserUpdate = (data) => {
      // Only track user on captain map if a ride is active with a user or custom location is set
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

  // Continuous Geolocation watch for local device (strictly updates current role)
  useEffect(() => {
    let watchId = null;

    if (navigator.geolocation) {
      const handleSuccess = (position) => {
        const coords = {
          lat: position.coords.latitude,
          lng: position.coords.longitude,
        };

        if (userType === "captain") {
          setCaptainPos(coords);
        } else {
          setUserPos(coords);
        }
      };

      const handleError = (error) => {
        console.warn("Geolocation watch warning:", error);
      };

      navigator.geolocation.getCurrentPosition(handleSuccess, handleError, { enableHighAccuracy: true });
      watchId = navigator.geolocation.watchPosition(handleSuccess, handleError, {
        enableHighAccuracy: true,
        maximumAge: 10000,
        timeout: 15000,
      });
    }

    return () => {
      if (watchId !== null && navigator.geolocation) {
        navigator.geolocation.clearWatch(watchId);
      }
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

  // Handle map initialization & dark mode toggle with desktop sidebar padding offset
  const handleMapLoad = useCallback((map) => {
    mapRef.current = map;
    const isDesktop = window.innerWidth >= 1024;
    map.setOptions({
      disableDefaultUI: true,
      styles: isDarkMode ? darkMapStyle : lightMapStyle,
    });
    if (map.setPadding) {
      map.setPadding({
        left: isDesktop ? 460 : 20,
        right: 20,
        top: 80,
        bottom: 40,
      });
    }
  }, [isDarkMode]);

  useEffect(() => {
    if (mapRef.current) {
      mapRef.current.setOptions({
        styles: isDarkMode ? darkMapStyle : lightMapStyle,
      });
    }
  }, [isDarkMode]);

  // Geocode address strings or extract from coordinates prop with fail-safe fallbacks
  useEffect(() => {
    const geocodeAddress = async (address) => {
      if (!address) return null;

      // Direct coordinate parsing if string contains (lat, lng) e.g. "Current Location (28.6139, 77.2090)" or "28.6139, 77.2090"
      const coordMatch = String(address).match(/(-?\d+\.\d+),\s*(-?\d+\.\d+)/);
      if (coordMatch) {
        const lat = parseFloat(coordMatch[1]);
        const lng = parseFloat(coordMatch[2]);
        if (!isNaN(lat) && !isNaN(lng)) {
          return { lat, lng };
        }
      }

      if (!window.google?.maps?.Geocoder) return null;
      const geocoder = new window.google.maps.Geocoder();
      try {
        const result = await new Promise((resolve) => {
          geocoder.geocode({ address }, (results, status) => {
            if (status === "OK" && results && results[0]) {
              resolve(results[0].geometry.location);
            } else {
              // Retry with simplified address if full string fails
              const simpleAddress = String(address).split(",").slice(0, 3).join(",");
              geocoder.geocode({ address: simpleAddress }, (res2, stat2) => {
                if (stat2 === "OK" && res2 && res2[0]) {
                  resolve(res2[0].geometry.location);
                } else {
                  resolve(null);
                }
              });
            }
          });
        });
        if (result) {
          return { lat: result.lat(), lng: result.lng() };
        }
        return null;
      } catch (error) {
        console.warn("Geocoding error:", error);
        return null;
      }
    };

    const updateCoordinates = async () => {
      const activePickup = pickup_1 || ride?.pickup || ride?.pickupPoint || contextPickup;
      const activeDestination = destination_1 || ride?.destination || contextDestination;

      let pCoords = null;
      let dCoords = null;

      if (activePickup && typeof activePickup === "string") {
        pCoords = await geocodeAddress(activePickup);
      }

      if (!pCoords && coordinates?.pickup) {
        pCoords = {
          lat: Number(coordinates.pickup.latitude || coordinates.pickup.ltd || coordinates.pickup.lat),
          lng: Number(coordinates.pickup.longitude || coordinates.pickup.lng),
        };
      }

      // If no pickup coords found from geocode or coordinates prop, fallback to active user/captain position
      if (!pCoords) {
        if (userPos?.lat && userPos?.lng) {
          pCoords = userPos;
        } else if (captainPos?.lat && captainPos?.lng) {
          pCoords = captainPos;
        } else {
          pCoords = { lat: 28.6139, lng: 77.2090 };
        }
      }
      setPickupCoords(pCoords);

      if (activeDestination && typeof activeDestination === "string") {
        dCoords = await geocodeAddress(activeDestination);
      }

      if (!dCoords && coordinates?.destination) {
        dCoords = {
          lat: Number(coordinates.destination.latitude || coordinates.destination.ltd || coordinates.destination.lat),
          lng: Number(coordinates.destination.longitude || coordinates.destination.lng),
        };
      }

      // DO NOT set fake destination fallback if no destination is provided!
      setDestinationCoords(dCoords);
    };

    if (isLoaded) {
      updateCoordinates();
    }
  }, [pickup_1, destination_1, coordinates, isLoaded, ride, contextPickup, contextDestination, userPos, captainPos]);

  // Fetch directions and set route path with OSRM real-road fallback
  useEffect(() => {
    let isMounted = true;

    const fetchOSRMRoute = async (origin, dest) => {
      try {
        const url = `https://router.project-osrm.org/route/v1/driving/${origin.lng},${origin.lat};${dest.lng},${dest.lat}?overview=full&geometries=geojson`;
        const res = await fetch(url);
        const data = await res.json();
        if (data.code === "Ok" && data.routes?.[0]?.geometry?.coordinates) {
          const path = data.routes[0].geometry.coordinates.map(([lng, lat]) => ({
            lat,
            lng,
          }));
          return path;
        }
      } catch (err) {
        console.warn("OSRM routing fallback error:", err);
      }
      return [origin, dest];
    };

    const getDirections = async () => {
      if (!pickupCoords || !destinationCoords) {
        if (isMounted) setRoutePath(null);
        return;
      }

      if (isLoaded && window.google?.maps?.DirectionsService) {
        const directionsService = new window.google.maps.DirectionsService();

        directionsService.route(
          {
            origin: pickupCoords,
            destination: destinationCoords,
            travelMode: window.google.maps.TravelMode.DRIVING,
          },
          async (result, status) => {
            if (status === "OK" && result.routes?.[0]?.overview_path) {
              if (isMounted) setRoutePath(result.routes[0].overview_path);
            } else {
              console.warn("Google Directions failed, fetching real-road OSRM route:", status);
              const osrmPath = await fetchOSRMRoute(pickupCoords, destinationCoords);
              if (isMounted) setRoutePath(osrmPath);
            }
          }
        );
      } else {
        const osrmPath = await fetchOSRMRoute(pickupCoords, destinationCoords);
        if (isMounted) setRoutePath(osrmPath);
      }
    };

    getDirections();

    return () => {
      isMounted = false;
    };
  }, [pickupCoords, destinationCoords, isLoaded]);

  // Auto-fit map bounds when markers are present with padding (role-isolated)
  useEffect(() => {
    if (!mapRef.current || !window.google?.maps?.LatLngBounds) return;

    const bounds = new window.google.maps.LatLngBounds();
    let count = 0;

    // Only include userPos if current role is user OR an active ride has a user
    if (userPos?.lat && userPos?.lng && (userType === "user" || ride?.user || customClientLoc)) {
      bounds.extend(userPos);
      count++;
    }

    // Only include captainPos if current role is captain OR an active ride has a captain
    if (captainPos?.lat && captainPos?.lng && (userType === "captain" || ride?.captain || customCaptainLoc)) {
      bounds.extend(captainPos);
      count++;
    }

    if (pickupCoords?.lat && pickupCoords?.lng) {
      bounds.extend(pickupCoords);
      count++;
    }

    if (destinationCoords?.lat && destinationCoords?.lng) {
      bounds.extend(destinationCoords);
      count++;
    }

    if (count > 1) {
      const isDesktop = window.innerWidth >= 1024;
      mapRef.current.fitBounds(bounds, {
        top: 90,
        right: 70,
        bottom: 80,
        left: isDesktop ? 480 : 70,
      });
    }
  }, [userPos, captainPos, pickupCoords, destinationCoords, userType, ride, customClientLoc, customCaptainLoc]);

  // Map Navigation Functions
  const recenterMap = () => {
    const centerPos = userType === "captain" ? captainPos : userPos;
    if (mapRef.current && centerPos) {
      mapRef.current.setCenter(centerPos);
      mapRef.current.setZoom(15);
      const isDesktop = window.innerWidth >= 1024;
      if (mapRef.current.setPadding) {
        mapRef.current.setPadding({
          left: isDesktop ? 460 : 20,
          right: 20,
          top: 80,
          bottom: 40,
        });
      }
    }
  };

  const zoomIn = () => {
    if (mapRef.current) {
      mapRef.current.setZoom((mapRef.current.getZoom() || 14) + 1);
    }
  };

  const zoomOut = () => {
    if (mapRef.current) {
      mapRef.current.setZoom((mapRef.current.getZoom() || 14) - 1);
    }
  };

  if (!isLoaded) return <div className="h-full w-full relative bg-[#090A0C] flex items-center justify-center"><MapLoader message="Loading Map Engine..." /></div>;

  const currentCenter = (userType === "captain" ? captainPos : userPos) || { lat: 28.6139, lng: 77.2090 };

  // 1. User / Rider Location Dot (Classic Blue Pulse Dot)
  const userMarkerSvg = {
    url: `data:image/svg+xml;utf8,${encodeURIComponent(`
      <svg width="40" height="40" viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg">
        <circle cx="20" cy="20" r="18" fill="#3B82F6" fill-opacity="0.25"/>
        <circle cx="20" cy="20" r="9" fill="#2563EB" stroke="#FFFFFF" stroke-width="2.5"/>
        <circle cx="20" cy="20" r="3" fill="#FFFFFF"/>
      </svg>
    `)}`,
    scaledSize: new window.google.maps.Size(40, 40),
    anchor: new window.google.maps.Point(20, 20),
  };

  // 2. Dynamic 3D Vehicle Models for Captain (Car, Auto Rickshaw, Bike)
  const getCaptain3DMarker = (vType) => {
    const typeStr = String(vType || "").toLowerCase();

    // 3D Auto Rickshaw Model
    if (typeStr.includes("auto")) {
      return {
        url: `data:image/svg+xml;utf8,${encodeURIComponent(`
          <svg width="54" height="54" viewBox="0 0 54 54" fill="none" xmlns="http://www.w3.org/2000/svg">
            <ellipse cx="27" cy="43" rx="18" ry="5" fill="#000000" fill-opacity="0.5"/>
            <!-- Auto Chassis Body -->
            <path d="M15 25C15 25 14 37 18 39C22 41 32 41 36 39C40 37 39 25 39 25H15Z" fill="#090A0C" stroke="#F59E0B" stroke-width="2"/>
            <!-- Yellow Top Canopy -->
            <path d="M17 9C17 7 19 5 27 5C35 5 37 7 37 9L40 25C40 27 38 29 27 29C16 29 14 27 14 25L17 9Z" fill="#F59E0B" stroke="#090A0C" stroke-width="2"/>
            <!-- Windshield -->
            <path d="M20 11H34L32 18H22L20 11Z" fill="#38BDF8" fill-opacity="0.85"/>
            <!-- Headlight -->
            <circle cx="27" cy="7" r="3" fill="#FFFFFF" stroke="#090A0C" stroke-width="1"/>
            <!-- Mirrors -->
            <rect x="10" y="17" width="4" height="3" rx="1" fill="#F59E0B"/>
            <rect x="40" y="17" width="4" height="3" rx="1" fill="#F59E0B"/>
          </svg>
        `)}`,
        scaledSize: new window.google.maps.Size(54, 54),
        anchor: new window.google.maps.Point(27, 27),
      };
    }

    // 3D Bike / Moto Model
    if (typeStr.includes("moto") || typeStr.includes("bike")) {
      return {
        url: `data:image/svg+xml;utf8,${encodeURIComponent(`
          <svg width="52" height="52" viewBox="0 0 52 52" fill="none" xmlns="http://www.w3.org/2000/svg">
            <ellipse cx="26" cy="44" rx="12" ry="4" fill="#000000" fill-opacity="0.5"/>
            <!-- Bike Frame -->
            <rect x="22" y="6" width="8" height="34" rx="4" fill="#090A0C" stroke="#F59E0B" stroke-width="2"/>
            <!-- Front Wheel -->
            <rect x="24" y="2" width="4" height="7" rx="2" fill="#18181B" stroke="#F59E0B" stroke-width="1.5"/>
            <!-- Rider Helmet -->
            <circle cx="26" cy="20" r="7" fill="#F59E0B" stroke="#090A0C" stroke-width="2"/>
            <path d="M22 18C22 18 24 16 26 16C28 16 30 18 30 18" stroke="#090A0C" stroke-width="1.5" stroke-linecap="round"/>
            <!-- Handlebars -->
            <rect x="12" y="12" width="28" height="3.5" rx="1.5" fill="#F59E0B" stroke="#090A0C" stroke-width="1"/>
            <!-- Headlight Beam -->
            <path d="M24 2L20 -2H32L28 2H24Z" fill="#FFFBEB" fill-opacity="0.75"/>
          </svg>
        `)}`,
        scaledSize: new window.google.maps.Size(52, 52),
        anchor: new window.google.maps.Point(26, 26),
      };
    }

    // 3D Car Model (KUberGo / Premier / Sedan)
    return {
      url: `data:image/svg+xml;utf8,${encodeURIComponent(`
        <svg width="54" height="54" viewBox="0 0 54 54" fill="none" xmlns="http://www.w3.org/2000/svg">
          <ellipse cx="27" cy="44" rx="20" ry="6" fill="#000000" fill-opacity="0.45"/>
          <!-- Car Body -->
          <rect x="10" y="8" width="34" height="32" rx="10" fill="#090A0C" stroke="#F59E0B" stroke-width="2.5"/>
          <!-- Windshield -->
          <path d="M15 14H39L36 21H18L15 14Z" fill="#F59E0B" fill-opacity="0.85"/>
          <!-- Roof -->
          <rect x="17" y="22" width="20" height="11" rx="3" fill="#18181B" stroke="#F59E0B" stroke-width="1.5"/>
          <!-- Rear Glass -->
          <path d="M18 34H36L38 38H16L18 34Z" fill="#F59E0B" fill-opacity="0.5"/>
          <!-- Headlights -->
          <rect x="12" y="7" width="6" height="3" rx="1.5" fill="#FFFBEB"/>
          <rect x="36" y="7" width="6" height="3" rx="1.5" fill="#FFFBEB"/>
          <!-- Side Mirrors -->
          <rect x="6" y="16" width="4" height="5" rx="1.5" fill="#F59E0B"/>
          <rect x="44" y="16" width="4" height="5" rx="1.5" fill="#F59E0B"/>
        </svg>
      `)}`,
      scaledSize: new window.google.maps.Size(54, 54),
      anchor: new window.google.maps.Point(27, 27),
    };
  };

  // 3. Pickup Point Marker (Sleek Black Circle with Amber Rim)
  const pickupMarkerSvg = {
    url: `data:image/svg+xml;utf8,${encodeURIComponent(`
      <svg width="32" height="38" viewBox="0 0 32 38" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M16 0C7.16 0 0 7.16 0 16C0 27 16 38 16 38C16 38 32 27 32 16C32 7.16 24.84 0 16 0Z" fill="#090A0C" stroke="#F59E0B" stroke-width="2.5"/>
        <circle cx="16" cy="16" r="6" fill="#F59E0B"/>
      </svg>
    `)}`,
    scaledSize: new window.google.maps.Size(32, 38),
    anchor: new window.google.maps.Point(16, 38),
  };

  // 4. Destination Marker (Sleek Crimson Pin)
  const destinationMarkerSvg = {
    url: `data:image/svg+xml;utf8,${encodeURIComponent(`
      <svg width="32" height="38" viewBox="0 0 32 38" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M16 0C7.16 0 0 7.16 0 16C0 27 16 38 16 38C16 38 32 27 32 16C32 7.16 24.84 0 16 0Z" fill="#EF4444" stroke="#FFFFFF" stroke-width="2.5"/>
        <circle cx="16" cy="16" r="5" fill="#FFFFFF"/>
      </svg>
    `)}`,
    scaledSize: new window.google.maps.Size(32, 38),
    anchor: new window.google.maps.Point(16, 38),
  };

  return (
    <div style={containerStyle} className="relative w-full h-full overflow-hidden">
      <GoogleMap
        mapContainerStyle={{ width: "100%", height: "100%" }}
        center={currentCenter}
        zoom={14}
        onLoad={handleMapLoad}
        options={{
          disableDefaultUI: true,
          styles: isDarkMode ? darkMapStyle : lightMapStyle,
        }}
      >
        {/* CLIENT / RIDER MARKER (BLUE DOT) */}
        {userPos?.lat && userPos?.lng && (userType === "user" || ride?.user || customClientLoc) && (
          <MarkerF position={userPos} icon={userMarkerSvg} title="Your Location" />
        )}

        {/* CAPTAIN MARKER WITH 3D VEHICLE MODEL (CAR, AUTO, MOTO) */}
        {captainPos?.lat && captainPos?.lng && (userType === "captain" || ride?.captain || customCaptainLoc) && (
          <MarkerF 
            position={captainPos} 
            icon={getCaptain3DMarker(selectedModel)} 
            title={`Captain Location (${selectedModel.toUpperCase()})`} 
          />
        )}

        {/* PICKUP MARKER */}
        {pickupCoords?.lat && pickupCoords?.lng && (destinationCoords || ride) && (
          <MarkerF position={pickupCoords} icon={pickupMarkerSvg} title="Pickup Point" />
        )}

        {/* DESTINATION MARKER */}
        {destinationCoords?.lat && destinationCoords?.lng && (
          <MarkerF position={destinationCoords} icon={destinationMarkerSvg} title="Destination" />
        )}

        {/* ROUTE POLYLINE */}
        {routePath && (
          <Polyline
            path={routePath}
            options={{
              strokeColor: "#F59E0B",
              strokeOpacity: 0.9,
              strokeWeight: 5,
            }}
          />
        )}
      </GoogleMap>

      {/* Right Side Map Controls Panel (Recenter, Zoom In, Zoom Out) */}
      <div className="absolute bottom-8 right-6 sm:right-8 z-30 flex flex-col space-y-2.5">
        {/* Recenter Button */}
        <button
          onClick={recenterMap}
          className={`w-11 h-11 rounded-2xl shadow-2xl backdrop-blur-xl border transition-all active:scale-95 cursor-pointer flex items-center justify-center btn-interactive ${
            isDarkMode
              ? "bg-[#090A0C]/90 text-amber-400 border-amber-500/30 hover:scale-110 hover:bg-amber-400 hover:text-black"
              : "bg-white/90 text-slate-800 border-slate-200 hover:scale-110 hover:bg-amber-400 hover:text-black"
          }`}
          title="Recenter Map"
        >
          <i className="ri-focus-3-line text-xl font-bold"></i>
        </button>

        {/* Zoom In Button */}
        <button
          onClick={zoomIn}
          className={`w-11 h-11 rounded-2xl shadow-2xl backdrop-blur-xl border transition-all active:scale-95 cursor-pointer flex items-center justify-center btn-interactive ${
            isDarkMode
              ? "bg-[#090A0C]/90 text-amber-400 border-amber-500/30 hover:scale-110 hover:bg-amber-400 hover:text-black"
              : "bg-white/90 text-slate-800 border-slate-200 hover:scale-110 hover:bg-amber-400 hover:text-black"
          }`}
          title="Zoom In"
        >
          <i className="ri-add-line text-xl font-bold"></i>
        </button>

        {/* Zoom Out Button */}
        <button
          onClick={zoomOut}
          className={`w-11 h-11 rounded-2xl shadow-2xl backdrop-blur-xl border transition-all active:scale-95 cursor-pointer flex items-center justify-center btn-interactive ${
            isDarkMode
              ? "bg-[#090A0C]/90 text-amber-400 border-amber-500/30 hover:scale-110 hover:bg-amber-400 hover:text-black"
              : "bg-white/90 text-slate-800 border-slate-200 hover:scale-110 hover:bg-amber-400 hover:text-black"
          }`}
          title="Zoom Out"
        >
          <i className="ri-subtract-line text-xl font-bold"></i>
        </button>
      </div>
    </div>
  );
};

export default MyMap;
