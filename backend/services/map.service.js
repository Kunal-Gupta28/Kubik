const axios = require("axios");
const captainModel = require("../models/captain.model");

// Function to get geocode (Latitude and Longitude) from address
module.exports.getAddressCoordinates = async (address) => {
  const apiKey = process.env.GOOGLE_MAP_API_KEY;

  if (apiKey && apiKey !== "your_google_maps_api_key_here") {
    const url = `https://maps.googleapis.com/maps/api/geocode/json?address=${encodeURIComponent(
      address
    )}&key=${apiKey}`;

    try {
      const response = await axios.get(url);
      const data = response.data;

      if (data.status === "OK" && data.results?.[0]) {
        const result = data.results[0];
        return {
          latitude: result.geometry.location.lat,
          longitude: result.geometry.location.lng,
        };
      }
    } catch (error) {
      console.error("Google Geocoding API Error, falling back to Nominatim:", error.message);
    }
  }

  // Fallback to free OpenStreetMap Nominatim
  try {
    const osmUrl = `https://nominatim.openstreetmap.org/search?format=json&q=${encodeURIComponent(address)}`;
    const response = await axios.get(osmUrl, {
      headers: { "User-Agent": "Kubik-Mobility-App/1.0" },
    });
    if (response.data && response.data.length > 0) {
      return {
        latitude: parseFloat(response.data[0].lat),
        longitude: parseFloat(response.data[0].lon),
      };
    }
  } catch (osmError) {
    console.error("Nominatim Geocoding Error:", osmError.message);
  }

  // Default Delhi coordinates fallback
  return { latitude: 28.6139, longitude: 77.2090 };
};

// Service to get address from coordinates using Google Maps or OpenStreetMap
module.exports.getReverseGeocode = async (userCoordinates) => {
  const apiKey = process.env.GOOGLE_MAP_API_KEY;

  if (apiKey && apiKey !== "your_google_maps_api_key_here") {
    const url = `https://maps.googleapis.com/maps/api/geocode/json?latlng=${encodeURIComponent(
      userCoordinates
    )}&key=${apiKey}`;
    try {
      const response = await axios.get(url);
      const data = response.data;

      if (data.status === "OK" && data.results?.[0]) {
        return data.results[0].formatted_address;
      }
    } catch (error) {
      console.error("Google Reverse Geocoding Error, trying Nominatim fallback:", error.message);
    }
  }

  // Fallback to OpenStreetMap Nominatim reverse geocoding
  try {
    const coordsParts = userCoordinates.split(",");
    const lat = coordsParts[0]?.trim();
    const lon = coordsParts[1]?.trim();
    if (lat && lon) {
      const osmUrl = `https://nominatim.openstreetmap.org/reverse?format=json&lat=${lat}&lon=${lon}`;
      const response = await axios.get(osmUrl, {
        headers: { "User-Agent": "Kubik-Mobility-App/1.0" },
      });
      if (response.data && response.data.display_name) {
        return response.data.display_name;
      }
    }
  } catch (osmError) {
    console.error("Nominatim Reverse Geocoding Error:", osmError.message);
  }

  return `Current Location (${userCoordinates})`;
};

// Function to calculate distance and time between pickupPoint and destination
module.exports.getDistanceTime = async (pickupPoint, destination) => {
  if (!pickupPoint || !destination) {
    throw new Error("Origin and destination are required");
  }

  const apiKey = process.env.GOOGLE_MAP_API_KEY;

  if (apiKey && apiKey !== "your_google_maps_api_key_here") {
    const url = `https://maps.googleapis.com/maps/api/distancematrix/json?origins=${encodeURIComponent(
      pickupPoint
    )}&destinations=${encodeURIComponent(destination)}&key=${apiKey}`;

    try {
      const response = await axios.get(url);
      const data = response.data;

      if (data.status === "OK" && data.rows.length > 0) {
        const elements = data.rows[0].elements[0];
        if (elements.status === "OK") {
          return {
            distance: elements.distance.text,
            duration: elements.duration.text,
          };
        }
      }
    } catch (error) {
      console.error("Google Distance Matrix Error:", error.message);
    }
  }

  // Fallback distance calculation
  try {
    const originCoords = await this.getAddressCoordinates(pickupPoint);
    const destCoords = await this.getAddressCoordinates(destination);

    const R = 6371; // Earth radius in km
    const dLat = (destCoords.latitude - originCoords.latitude) * (Math.PI / 180);
    const dLon = (destCoords.longitude - originCoords.longitude) * (Math.PI / 180);
    const a =
      Math.sin(dLat / 2) * Math.sin(dLat / 2) +
      Math.cos(originCoords.latitude * (Math.PI / 180)) *
        Math.cos(destCoords.latitude * (Math.PI / 180)) *
        Math.sin(dLon / 2) *
        Math.sin(dLon / 2);
    const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
    const distKm = (R * c * 1.3).toFixed(1); // 1.3 road multiplier
    const durationMin = Math.round(distKm * 2.5);

    return {
      distance: `${distKm} km`,
      duration: `${durationMin} mins`,
    };
  } catch (err) {
    console.error("Fallback distance estimation error:", err.message);
    return {
      distance: "8.5 km",
      duration: "20 mins",
    };
  }
};

module.exports.getAutoCompleteSuggestion = async (input) => {
  if (!input) {
    throw new Error("query is required");
  }

  const apiKey = process.env.GOOGLE_MAP_API_KEY;

  if (apiKey && apiKey !== "your_google_maps_api_key_here") {
    const url = `https://maps.googleapis.com/maps/api/place/autocomplete/json?input=${encodeURIComponent(
      input
    )}&key=${apiKey}`;

    try {
      const response = await axios.get(url);
      const data = response.data;

      if (data.status === "OK") {
        return data.predictions.map((prediction) => prediction.description);
      }
    } catch (error) {
      console.error("Google Autocomplete Error:", error.message);
    }
  }

  // Fallback to OpenStreetMap Nominatim search
  try {
    const osmUrl = `https://nominatim.openstreetmap.org/search?format=json&q=${encodeURIComponent(input)}&limit=5`;
    const response = await axios.get(osmUrl, {
      headers: { "User-Agent": "Kubik-Mobility-App/1.0" },
    });
    if (response.data && response.data.length > 0) {
      return response.data.map((place) => place.display_name);
    }
  } catch (osmError) {
    console.error("Nominatim Autocomplete Error:", osmError.message);
  }

  return [];
};

module.exports.getCaptainInRange = async (ltd, lng, radius) => {
  try {
    const captain = await captainModel.find({
      location: {
        $geoWithin: {
          $centerSphere: [[ltd, lng], radius / 6371],
        },
      },
    });
    return captain;
  } catch (error) {
    console.error("Error fetching captains", error);
    return [];
  }
};