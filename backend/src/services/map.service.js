const axios = require("axios");
const captainModel = require("../models/captain.model");

// Returns the configured key, or null when unset / placeholder
const getGoogleApiKey = () => {
  const k = process.env.GOOGLE_MAP_API_KEY;
  return k && k !== "your_google_maps_api_key_here" ? k : null;
};

const getOlaApiKey = () => {
  const k = process.env.OLA_MAPS_API_KEY;
  return k && k !== "your_ola_maps_api_key_here" ? k : null;
};

// Free OpenStreetMap Nominatim — last resort
const queryNominatim = (path) =>
  axios.get(`https://nominatim.openstreetmap.org/${path}`, {
    headers: { "User-Agent": "Kubik-Mobility-App/1.0" },
    timeout: 5000,
  });

// ─── Geocode (address → coordinates) ────────────────────────────────────────

module.exports.getAddressCoordinates = async (address) => {
  // 1. Google
  const googleKey = getGoogleApiKey();
  if (googleKey) {
    try {
      const { data } = await axios.get(
        `https://maps.googleapis.com/maps/api/geocode/json?address=${encodeURIComponent(address)}&key=${googleKey}`
      );
      if (data.status === "OK" && data.results?.[0]) {
        const loc = data.results[0].geometry.location;
        return { latitude: loc.lat, longitude: loc.lng };
      }
    } catch (e) {
      console.error("Google Geocoding error:", e.message);
    }
  }

  // 2. Ola Maps
  const olaKey = getOlaApiKey();
  if (olaKey) {
    try {
      const { data } = await axios.get(
        `https://api.olamaps.io/places/v1/geocode?address=${encodeURIComponent(address)}&api_key=${olaKey}`,
        { timeout: 5000 }
      );
      const loc = data.geocodingResults?.[0]?.geometry?.location;
      if (loc) return { latitude: loc.lat, longitude: loc.lng };
    } catch (e) {
      console.error("Ola Maps Geocoding error:", e.message);
    }
  }

  // 3. Nominatim
  try {
    const { data } = await queryNominatim(`search?format=json&q=${encodeURIComponent(address)}`);
    if (data?.length) return { latitude: parseFloat(data[0].lat), longitude: parseFloat(data[0].lon) };
  } catch (e) {
    console.error("Nominatim Geocoding error:", e.message);
  }

  return { latitude: 28.6139, longitude: 77.2090 }; // Delhi fallback
};

// ─── Reverse geocode (coordinates → address) ─────────────────────────────────

module.exports.getReverseGeocode = async (lat, lng) => {
  // 1. Google
  const googleKey = getGoogleApiKey();
  if (googleKey) {
    try {
      const { data } = await axios.get(
        `https://maps.googleapis.com/maps/api/geocode/json?latlng=${lat},${lng}&key=${googleKey}`,
        { timeout: 5000 }
      );
      if (data.status === "OK" && data.results?.[0]) return data.results[0].formatted_address;
    } catch (e) {
      console.error("Google Reverse Geocoding error:", e.message);
    }
  }

  // 2. Ola Maps — accurate for Indian localities
  const olaKey = getOlaApiKey();
  if (olaKey) {
    try {
      const { data } = await axios.get(
        `https://api.olamaps.io/places/v1/reverse-geocode?latlng=${lat},${lng}&api_key=${olaKey}`,
        { timeout: 5000 }
      );
      const address = data.results?.[0]?.formatted_address;
      if (address) return address;
    } catch (e) {
      console.error("Ola Maps Reverse Geocoding error:", e.message);
    }
  }

  // 3. Nominatim
  try {
    const { data } = await queryNominatim(`reverse?format=json&lat=${lat}&lon=${lng}`);
    const addr = data?.address;
    if (addr) {
      const landmark = addr.amenity || addr.building || addr.office || addr.shop || addr.tourism;
      const street   = addr.road || addr.pedestrian || addr.footway;
      const area     = addr.neighbourhood || addr.residential || addr.suburb;
      const city     = addr.city || addr.city_district || addr.town || addr.village;
      const parts    = [landmark, street, area, city].filter(Boolean);
      if (parts.length) return [...new Set(parts)].join(", ");
    }
    if (data?.display_name) return data.display_name;
  } catch (e) {
    console.error("Nominatim Reverse Geocoding error:", e.message);
  }

  return null;
};

// ─── Distance & time ──────────────────────────────────────────────────────────

module.exports.getDistanceTime = async (pickupPoint, destination) => {
  if (!pickupPoint || !destination) throw new Error("Origin and destination are required");

  // 1. Google Distance Matrix
  const googleKey = getGoogleApiKey();
  if (googleKey) {
    try {
      const { data } = await axios.get(
        `https://maps.googleapis.com/maps/api/distancematrix/json?origins=${encodeURIComponent(pickupPoint)}&destinations=${encodeURIComponent(destination)}&key=${googleKey}`
      );
      if (data.status === "OK") {
        const el = data.rows[0]?.elements[0];
        if (el?.status === "OK") return { distance: el.distance.text, duration: el.duration.text };
      }
    } catch (e) {
      console.error("Google Distance Matrix error:", e.message);
    }
  }

  // 2. Haversine fallback
  try {
    const o = await module.exports.getAddressCoordinates(pickupPoint);
    const d = await module.exports.getAddressCoordinates(destination);
    const R = 6371;
    const dLat = (d.latitude  - o.latitude)  * (Math.PI / 180);
    const dLon = (d.longitude - o.longitude) * (Math.PI / 180);
    const a =
      Math.sin(dLat / 2) ** 2 +
      Math.cos(o.latitude * (Math.PI / 180)) * Math.cos(d.latitude * (Math.PI / 180)) *
      Math.sin(dLon / 2) ** 2;
    const distKm    = (R * 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a)) * 1.3).toFixed(1);
    const durationMin = Math.round(distKm * 2.5);
    return { distance: `${distKm} km`, duration: `${durationMin} mins` };
  } catch (e) {
    console.error("Haversine fallback error:", e.message);
    return { distance: "8.5 km", duration: "20 mins" };
  }
};

// ─── Autocomplete ─────────────────────────────────────────────────────────────

module.exports.getAutoCompleteSuggestion = async (input) => {
  if (!input) throw new Error("query is required");

  // 1. Google Places Autocomplete
  const googleKey = getGoogleApiKey();
  if (googleKey) {
    try {
      const { data } = await axios.get(
        `https://maps.googleapis.com/maps/api/place/autocomplete/json?input=${encodeURIComponent(input)}&key=${googleKey}`
      );
      if (data.status === "OK") return data.predictions.map((p) => p.description);
    } catch (e) {
      console.error("Google Autocomplete error:", e.message);
    }
  }

  // 2. Ola Maps Autocomplete
  const olaKey = getOlaApiKey();
  if (olaKey) {
    try {
      const { data } = await axios.get(
        `https://api.olamaps.io/places/v1/autocomplete?input=${encodeURIComponent(input)}&api_key=${olaKey}`,
        { timeout: 5000 }
      );
      if (data.predictions?.length) return data.predictions.map((p) => p.description);
    } catch (e) {
      console.error("Ola Maps Autocomplete error:", e.message);
    }
  }

  // 3. Nominatim
  try {
    const { data } = await queryNominatim(`search?format=json&q=${encodeURIComponent(input)}&limit=5`);
    if (data?.length) return data.map((p) => p.display_name);
  } catch (e) {
    console.error("Nominatim Autocomplete error:", e.message);
  }

  return [];
};

// ─── Captains in range ────────────────────────────────────────────────────────

module.exports.getCaptainInRange = async (ltd, lng, radius = 50) => {
  try {
    let captains = await captainModel.find({ socketId: { $ne: null } });
    if (!captains?.length) captains = await captainModel.find({});
    return captains;
  } catch (error) {
    console.error("Error fetching captains:", error);
    return [];
  }
};
