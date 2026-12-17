import { useEffect, useRef, useState, useCallback, useContext, useMemo } from "react";
import PropTypes from "prop-types";
import { GoogleMap, useJsApiLoader, Polyline, MarkerF } from "@react-google-maps/api";

import { MapLoader } from "../common/Loader";
import OsmMap from "./OsmMap";
import MapControls from "./MapControls";
import { useTheme } from "../../context/ThemeContext";
import { SocketContext } from "../../context/socketContext";
import { useRideContext } from "../../context/RideContext";
import { useCaptainContext } from "../../context/CaptainContext";
import useLivePositions from "../../hooks/useLivePositions";
import useRouteCoordinates from "../../hooks/useRouteCoordinates";
import {
  GOOGLE_KEY,
  HAS_GOOGLE_KEY,
  DEFAULT_CENTER,
  lightMapStyle,
  darkMapStyle,
  buildMarkerIcons,
} from "../../lib/mapHelpers";

const libraries = ["places"];

// Skips loading the Google script altogether when there is no key
const useGoogleLoader = HAS_GOOGLE_KEY
  ? () => useJsApiLoader({ googleMapsApiKey: GOOGLE_KEY, libraries })
  : () => ({ isLoaded: false });

const resolveVehicleModel = (raw) => {
  const type = (raw || "").toLowerCase();
  if (type.includes("auto")) return "auto";
  if (type.includes("moto") || type.includes("bike")) return "moto";
  return "car";
};

const MyMap = ({
  pickup: pickupProp,
  destination: destinationProp,
  coordinates,
  userType = "user",
  vehicleType: propVehicleType,
  captainLocation: customCaptainLoc,
  clientLocation: customClientLoc,
  onLocationChange,
}) => {
  const { isDarkMode } = useTheme();
  const { socket } = useContext(SocketContext) || {};
  const { pickup: contextPickup, destination: contextDestination, vehicleInfo, ride } = useRideContext() || {};
  const { captain } = useCaptainContext() || {};

  const mapRef = useRef(null);
  const hasCenteredRef = useRef(false);
  const { isLoaded } = useGoogleLoader();

  // Google calls this when it rejects the key, so fall back to OpenStreetMap
  const [keyRejected, setKeyRejected] = useState(false);
  useEffect(() => {
    window.gm_authFailure = () => setKeyRejected(true);
    return () => {
      if (window.gm_authFailure) delete window.gm_authFailure;
    };
  }, []);

  const useGoogle = HAS_GOOGLE_KEY && !keyRejected;
  const mapReady = useGoogle ? isLoaded : true;

  const selectedModel = resolveVehicleModel(
    propVehicleType || captain?.vehicle?.vehicleType || ride?.captain?.vehicle?.vehicleType || vehicleInfo?.vehicleType
  );

  const { userPos, captainPos, userPosRef, captainPosRef, hasGpsFix } = useLivePositions({
    socket,
    ride,
    userType,
    customClientLoc,
    customCaptainLoc,
    onLocationChange,
  });

  const activePickup = pickupProp || ride?.pickup || ride?.pickupPoint || contextPickup;
  const activeDestination = destinationProp || ride?.destination || contextDestination;

  const { pickupCoords, destinationCoords, routePath } = useRouteCoordinates({
    pickup: activePickup,
    destination: activeDestination,
    coordinates,
    mapReady,
    useGoogle,
    isLoaded,
    userType,
    userPosRef,
    captainPosRef,
  });

  // Keep initial center stable so GoogleMap doesn't snap back when the user pans/drags
  const initialCenterRef = useRef(
    (userType === "captain" ? captainPos : userPos) || DEFAULT_CENTER
  );

  // Pan once when the first real GPS fix arrives
  useEffect(() => {
    if (!hasGpsFix || hasCenteredRef.current || !mapRef.current) return;
    const pos = userType === "captain" ? captainPos : userPos;
    if (pos?.lat && pos?.lng) {
      hasCenteredRef.current = true;
      mapRef.current.setCenter?.(pos);
    }
  }, [hasGpsFix, userType, userPos, captainPos]);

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

  const showUserMarker = Boolean(userPos?.lat && userPos?.lng && (userType === "user" || ride?.user || customClientLoc));
  const showCaptainMarker = Boolean(captainPos?.lat && captainPos?.lng && (userType === "captain" || ride?.captain || customCaptainLoc));
  const showPickupMarker = Boolean(pickupCoords?.lat && pickupCoords?.lng && (destinationCoords || ride));
  const showDestinationMarker = Boolean(destinationCoords?.lat && destinationCoords?.lng);

  // Auto-fit bounds only when route endpoints or active ride markers change (not on every GPS jitter)
  useEffect(() => {
    if (!mapRef.current) return;
    const points = [];
    if (showUserMarker && userPosRef.current) points.push(userPosRef.current);
    if (showCaptainMarker && captainPosRef.current) points.push(captainPosRef.current);
    if (showPickupMarker) points.push(pickupCoords);
    if (showDestinationMarker) points.push(destinationCoords);

    if (points.length < 2) return;

    if (mapRef.current.fitPoints) {
      mapRef.current.fitPoints(points);
    } else if (window.google?.maps?.LatLngBounds) {
      const bounds = new window.google.maps.LatLngBounds();
      points.forEach((point) => bounds.extend(point));
      mapRef.current.fitBounds(bounds, { top: 90, right: 70, bottom: 80, left: 70 });
    }
  }, [
    pickupCoords,
    destinationCoords,
    showUserMarker,
    showCaptainMarker,
    showPickupMarker,
    showDestinationMarker,
    userPosRef,
    captainPosRef,
  ]);

  const recenterMap = useCallback(() => {
    const centerPos = userType === "captain" ? captainPosRef.current : userPosRef.current;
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
  }, [userType, captainPosRef, userPosRef]);

  const zoomIn = useCallback(() => {
    if (mapRef.current) {
      mapRef.current.setZoom((mapRef.current.getZoom() || 14) + 1);
    }
  }, []);

  const zoomOut = useCallback(() => {
    if (mapRef.current) {
      mapRef.current.setZoom((mapRef.current.getZoom() || 14) - 1);
    }
  }, []);

  const icons = useMemo(
    () => (mapReady ? buildMarkerIcons(useGoogle, selectedModel) : null),
    [mapReady, useGoogle, selectedModel]
  );

  const fallbackMarkers = useMemo(() => {
    if (useGoogle || !icons) return [];
    return [
      showUserMarker && { position: userPos, icon: icons.userMarker, title: "Your Location" },
      showCaptainMarker && { position: captainPos, icon: icons.captainMarker, title: `Captain Location (${selectedModel.toUpperCase()})` },
      showPickupMarker && { position: pickupCoords, icon: icons.pickupMarker, title: "Pickup Point" },
      showDestinationMarker && { position: destinationCoords, icon: icons.destinationMarker, title: "Destination" },
    ].filter(Boolean);
  }, [
    useGoogle,
    icons,
    showUserMarker,
    showCaptainMarker,
    showPickupMarker,
    showDestinationMarker,
    userPos,
    captainPos,
    pickupCoords,
    destinationCoords,
    selectedModel,
  ]);

  if (!mapReady || !icons) {
    return (
      <div className="h-full w-full relative bg-[#090A0C] flex items-center justify-center">
        <MapLoader message="Loading Map Engine..." />
      </div>
    );
  }

  const osmCenter = (userType === "captain" ? captainPos : userPos) || DEFAULT_CENTER;

  return (
    <div className="relative w-full h-full overflow-hidden">
      {useGoogle ? (
        <GoogleMap
          mapContainerStyle={{ width: "100%", height: "100%" }}
          center={initialCenterRef.current}
          zoom={14}
          onLoad={handleMapLoad}
          options={{
            disableDefaultUI: true,
            styles: isDarkMode ? darkMapStyle : lightMapStyle,
          }}
        >
          {showUserMarker && (
            <MarkerF position={userPos} icon={icons.userMarker} title="Your Location" />
          )}
          {showCaptainMarker && (
            <MarkerF
              position={captainPos}
              icon={icons.captainMarker}
              title={`Captain Location (${selectedModel.toUpperCase()})`}
            />
          )}
          {showPickupMarker && (
            <MarkerF position={pickupCoords} icon={icons.pickupMarker} title="Pickup Point" />
          )}
          {showDestinationMarker && (
            <MarkerF position={destinationCoords} icon={icons.destinationMarker} title="Destination" />
          )}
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
          center={osmCenter}
          markers={fallbackMarkers}
          path={routePath}
          isDarkMode={isDarkMode}
          onLoad={(map) => { mapRef.current = map; }}
        />
      )}

      <MapControls onRecenter={recenterMap} onZoomIn={zoomIn} onZoomOut={zoomOut} />
    </div>
  );
};

MyMap.propTypes = {
  pickup: PropTypes.string,
  destination: PropTypes.string,
  coordinates: PropTypes.shape({
    pickup: PropTypes.object,
    destination: PropTypes.object,
  }),
  userType: PropTypes.oneOf(["user", "captain"]),
  vehicleType: PropTypes.string,
  captainLocation: PropTypes.shape({
    lat: PropTypes.number,
    lng: PropTypes.number,
  }),
  clientLocation: PropTypes.shape({
    lat: PropTypes.number,
    lng: PropTypes.number,
  }),
  onLocationChange: PropTypes.func,
};

export default MyMap;
