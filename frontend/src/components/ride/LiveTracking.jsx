import React, { useEffect, useRef, useState, useCallback, useContext } from "react";
import { MapLoader } from "../common/Loader";
import { useTheme } from "../../context/ThemeContext";
import { SocketContext } from "../../context/socketContext";
import { useRideContext } from "../../context/RideContext";
import { useCaptainContext } from "../../context/CaptainContext";

import {
  GoogleMap,
  useJsApiLoader,
  Polyline,
  MarkerF,
} from "@react-google-maps/api";
import "remixicon/fonts/remixicon.css";
import axios from "axios";
import OsmMap from "./OsmMap";
import { getVehicleIcon } from "./vehicleIcons";
import { apiUrl, authHeader } from "../../lib/api";

const containerStyle = {
  width: "100%",
  height: "100%",
  position: "relative",
};

const libraries = ["places"];

const GOOGLE_KEY = import.meta.env.VITE_GOOGLE_MAP_API_KEY;
// Real Google keys start with "AIza"; anything else is a missing or placeholder value
const HAS_GOOGLE_KEY = /^AIza/.test(GOOGLE_KEY || "");

// Skips loading the Google script altogether when there is no key
const useGoogleLoader = HAS_GOOGLE_KEY
  ? () => useJsApiLoader({ googleMapsApiKey: GOOGLE_KEY, libraries })
  : () => ({ isLoaded: false });

// Address lookup through the backend, for when Google Geocoder is unavailable
const geocodeCache = new Map();
const geocodeViaBackend = async (address, userType) => {
  if (geocodeCache.has(address)) return geocodeCache.get(address);
  try {
    const { data } = await axios.get(apiUrl("/maps/getAddressCoordinates"), {
      params: { pickup: address, destination: address, userType },
      headers: authHeader(),
    });
    if (!data?.pickup) return null;
    const coords = { lat: data.pickup.latitude, lng: data.pickup.longitude };
    geocodeCache.set(address, coords);
    return coords;
  } catch (error) {
    console.warn("Geocoding error:", error);
    return null;
  }
};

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

  const { isLoaded } = useGoogleLoader();

  // Google calls this when it rejects the key, so fall back to OpenStreetMap
  const [keyRejected, setKeyRejected] = useState(false);
  useEffect(() => {
    window.gm_authFailure = () => setKeyRejected(true);
  }, []);
  const useGoogle = HAS_GOOGLE_KEY && !keyRejected;
  const mapReady = useGoogle ? isLoaded : true;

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
    if (mapRef.current?.setOptions) {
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

      if (!useGoogle || !window.google?.maps?.Geocoder) return geocodeViaBackend(String(address), userType);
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

    if (mapReady) {
      updateCoordinates();
    }
  }, [pickup_1, destination_1, coordinates, mapReady, useGoogle, ride, contextPickup, contextDestination, userPos, captainPos]);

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

      if (useGoogle && isLoaded && window.google?.maps?.DirectionsService) {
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
  }, [pickupCoords, destinationCoords, isLoaded, useGoogle]);

  // Auto-fit map bounds when markers are present with padding (role-isolated)
  useEffect(() => {
    if (!mapRef.current) return;

    const points = [];

    // Only include userPos if current role is user OR an active ride has a user
    if (userPos?.lat && userPos?.lng && (userType === "user" || ride?.user || customClientLoc)) {
      points.push(userPos);
    }

    // Only include captainPos if current role is captain OR an active ride has a captain
    if (captainPos?.lat && captainPos?.lng && (userType === "captain" || ride?.captain || customCaptainLoc)) {
      points.push(captainPos);
    }

    if (pickupCoords?.lat && pickupCoords?.lng) {
      points.push(pickupCoords);
    }

    if (destinationCoords?.lat && destinationCoords?.lng) {
      points.push(destinationCoords);
    }

    if (points.length < 2) return;

    if (mapRef.current.fitPoints) {
      mapRef.current.fitPoints(points);
    } else if (window.google?.maps?.LatLngBounds) {
      const bounds = new window.google.maps.LatLngBounds();
      points.forEach((point) => bounds.extend(point));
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

  if (!mapReady) return <div className="h-full w-full relative bg-[#090A0C] flex items-center justify-center"><MapLoader message="Loading Map Engine..." /></div>;

  const currentCenter = (userType === "captain" ? captainPos : userPos) || { lat: 28.6139, lng: 77.2090 };

  // Icon dimensions in the shape each map library expects
  const sizeOf = (width, height) => (useGoogle ? new window.google.maps.Size(width, height) : { width, height });
  const pointOf = (x, y) => (useGoogle ? new window.google.maps.Point(x, y) : { x, y });

  // 1. User / Rider Location Dot (Classic Blue Pulse Dot)
  const userMarkerSvg = {
    url: `data:image/svg+xml;utf8,${encodeURIComponent(`
      <svg width="40" height="40" viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg">
        <circle cx="20" cy="20" r="18" fill="#3B82F6" fill-opacity="0.25"/>
        <circle cx="20" cy="20" r="9" fill="#2563EB" stroke="#FFFFFF" stroke-width="2.5"/>
        <circle cx="20" cy="20" r="3" fill="#FFFFFF"/>
      </svg>
    `)}`,
    scaledSize: sizeOf(40, 40),
    anchor: pointOf(20, 20),
  };

  // 2. Vehicle marker for the captain (car, auto rickshaw, bike)
  const getCaptain3DMarker = (vehicleType) => {
    const { svg, size } = getVehicleIcon(vehicleType);
    return {
      url: `data:image/svg+xml;utf8,${encodeURIComponent(svg)}`,
      scaledSize: sizeOf(size, size),
      anchor: pointOf(size / 2, size / 2),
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
    scaledSize: sizeOf(32, 38),
    anchor: pointOf(16, 38),
  };

  // 4. Destination Marker (Sleek Crimson Pin)
  const destinationMarkerSvg = {
    url: `data:image/svg+xml;utf8,${encodeURIComponent(`
      <svg width="32" height="38" viewBox="0 0 32 38" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M16 0C7.16 0 0 7.16 0 16C0 27 16 38 16 38C16 38 32 27 32 16C32 7.16 24.84 0 16 0Z" fill="#EF4444" stroke="#FFFFFF" stroke-width="2.5"/>
        <circle cx="16" cy="16" r="5" fill="#FFFFFF"/>
      </svg>
    `)}`,
    scaledSize: sizeOf(32, 38),
    anchor: pointOf(16, 38),
  };

  const fallbackMarkers = useGoogle ? [] : [
    (userPos?.lat && userPos?.lng && (userType === "user" || ride?.user || customClientLoc)) && { position: userPos, icon: userMarkerSvg, title: "Your Location" },
    (captainPos?.lat && captainPos?.lng && (userType === "captain" || ride?.captain || customCaptainLoc)) && { position: captainPos, icon: getCaptain3DMarker(selectedModel), title: `Captain Location (${selectedModel.toUpperCase()})` },
    (pickupCoords?.lat && pickupCoords?.lng && (destinationCoords || ride)) && { position: pickupCoords, icon: pickupMarkerSvg, title: "Pickup Point" },
    (destinationCoords?.lat && destinationCoords?.lng) && { position: destinationCoords, icon: destinationMarkerSvg, title: "Destination" },
  ].filter(Boolean);

  return (
    <div style={containerStyle} className="relative w-full h-full overflow-hidden">
      {useGoogle ? (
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
      ) : (
        <OsmMap
          center={currentCenter}
          markers={fallbackMarkers}
          path={routePath}
          isDarkMode={isDarkMode}
          onLoad={(map) => { mapRef.current = map; }}
        />
      )}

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
