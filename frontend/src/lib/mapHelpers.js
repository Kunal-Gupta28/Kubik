import axios from "axios";
import { apiUrl } from "./api";
import { getVehicleIcon } from "../components/ride/vehicleIcons";

export const GOOGLE_KEY = import.meta.env.VITE_GOOGLE_MAP_API_KEY;
// Real Google keys start with "AIza"; anything else is a missing or placeholder value
export const HAS_GOOGLE_KEY = /^AIza/.test(GOOGLE_KEY || "");
export const DEFAULT_CENTER = { lat: 28.6139, lng: 77.2090 };

export const lightMapStyle = [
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

export const darkMapStyle = [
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

const MAX_GEOCODE_CACHE = 50;
const geocodeCache = new Map();

const cacheGeocode = (key, coords) => {
  if (geocodeCache.size >= MAX_GEOCODE_CACHE) {
    const oldestKey = geocodeCache.keys().next().value;
    geocodeCache.delete(oldestKey);
  }
  geocodeCache.set(key, coords);
};

const geocodeViaBackend = async (address, userType) => {
  if (geocodeCache.has(address)) return geocodeCache.get(address);
  try {
    const { data } = await axios.get(apiUrl("/maps/getAddressCoordinates"), {
      params: { pickup: address, destination: address, userType },
    });
    if (!data?.pickup) return null;
    const coords = { lat: data.pickup.latitude, lng: data.pickup.longitude };
    // Avoid permanently caching the backend's Delhi fallback for unrelated addresses
    const isDefaultFallback =
      coords.lat === DEFAULT_CENTER.lat && coords.lng === DEFAULT_CENTER.lng && !/delhi/i.test(address);
    if (!isDefaultFallback) cacheGeocode(address, coords);
    return coords;
  } catch (error) {
    console.warn("Geocoding error:", error);
    return null;
  }
};

export const geocodeAddress = async (address, { useGoogle, userType }) => {
  if (!address) return null;

  // Direct coordinate parsing e.g. "Current Location (28.6139, 77.2090)" or "28.6139, 77.2090"
  const coordMatch = String(address).match(/(-?\d+\.\d+),\s*(-?\d+\.\d+)/);
  if (coordMatch) {
    const lat = parseFloat(coordMatch[1]);
    const lng = parseFloat(coordMatch[2]);
    if (!Number.isNaN(lat) && !Number.isNaN(lng)) return { lat, lng };
  }

  if (!useGoogle || !window.google?.maps?.Geocoder) {
    return geocodeViaBackend(String(address), userType);
  }

  const geocoder = new window.google.maps.Geocoder();
  try {
    const result = await new Promise((resolve) => {
      geocoder.geocode({ address }, (results, status) => {
        if (status === "OK" && results?.[0]) {
          resolve(results[0].geometry.location);
        } else {
          const simpleAddress = String(address).split(",").slice(0, 3).join(",");
          geocoder.geocode({ address: simpleAddress }, (res2, stat2) => {
            resolve(stat2 === "OK" && res2?.[0] ? res2[0].geometry.location : null);
          });
        }
      });
    });
    return result ? { lat: result.lat(), lng: result.lng() } : null;
  } catch (error) {
    console.warn("Geocoding error:", error);
    return null;
  }
};

export const fetchOSRMRoute = async (origin, dest, signal) => {
  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), 6000);
  const onAbort = () => controller.abort();
  signal?.addEventListener("abort", onAbort, { once: true });

  try {
    const url = `https://router.project-osrm.org/route/v1/driving/${origin.lng},${origin.lat};${dest.lng},${dest.lat}?overview=full&geometries=geojson`;
    const res = await fetch(url, { signal: controller.signal });
    const data = await res.json();
    if (data.code === "Ok" && data.routes?.[0]?.geometry?.coordinates) {
      return data.routes[0].geometry.coordinates.map(([lng, lat]) => ({ lat, lng }));
    }
  } catch (err) {
    if (err?.name !== "AbortError") {
      console.warn("OSRM routing fallback error:", err);
    }
  } finally {
    clearTimeout(timeout);
    signal?.removeEventListener("abort", onAbort);
  }
  return [origin, dest];
};

const USER_DOT_SVG = encodeURIComponent(`
  <svg width="40" height="40" viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg">
    <circle cx="20" cy="20" r="18" fill="#3B82F6" fill-opacity="0.25"/>
    <circle cx="20" cy="20" r="9" fill="#2563EB" stroke="#FFFFFF" stroke-width="2.5"/>
    <circle cx="20" cy="20" r="3" fill="#FFFFFF"/>
  </svg>
`);

const PICKUP_PIN_SVG = encodeURIComponent(`
  <svg width="32" height="38" viewBox="0 0 32 38" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M16 0C7.16 0 0 7.16 0 16C0 27 16 38 16 38C16 38 32 27 32 16C32 7.16 24.84 0 16 0Z" fill="#090A0C" stroke="#F59E0B" stroke-width="2.5"/>
    <circle cx="16" cy="16" r="6" fill="#F59E0B"/>
  </svg>
`);

const DESTINATION_PIN_SVG = encodeURIComponent(`
  <svg width="32" height="38" viewBox="0 0 32 38" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M16 0C7.16 0 0 7.16 0 16C0 27 16 38 16 38C16 38 32 27 32 16C32 7.16 24.84 0 16 0Z" fill="#EF4444" stroke="#FFFFFF" stroke-width="2.5"/>
    <circle cx="16" cy="16" r="5" fill="#FFFFFF"/>
  </svg>
`);

export const buildMarkerIcons = (useGoogle, vehicleModel) => {
  const sizeOf = (w, h) => (useGoogle && window.google?.maps?.Size ? new window.google.maps.Size(w, h) : { width: w, height: h });
  const pointOf = (x, y) => (useGoogle && window.google?.maps?.Point ? new window.google.maps.Point(x, y) : { x, y });

  const { svg: vehicleSvg, size: vehicleSize } = getVehicleIcon(vehicleModel);

  return {
    userMarker: {
      url: `data:image/svg+xml;utf8,${USER_DOT_SVG}`,
      scaledSize: sizeOf(40, 40),
      anchor: pointOf(20, 20),
    },
    captainMarker: {
      url: `data:image/svg+xml;utf8,${encodeURIComponent(vehicleSvg)}`,
      scaledSize: sizeOf(vehicleSize, vehicleSize),
      anchor: pointOf(vehicleSize / 2, vehicleSize / 2),
    },
    pickupMarker: {
      url: `data:image/svg+xml;utf8,${PICKUP_PIN_SVG}`,
      scaledSize: sizeOf(32, 38),
      anchor: pointOf(16, 38),
    },
    destinationMarker: {
      url: `data:image/svg+xml;utf8,${DESTINATION_PIN_SVG}`,
      scaledSize: sizeOf(32, 38),
      anchor: pointOf(16, 38),
    },
  };
};
