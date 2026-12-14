import { useEffect, useRef } from "react";
import L from "leaflet";
import "leaflet/dist/leaflet.css";

const toLatLng = (point) => [
  typeof point.lat === "function" ? point.lat() : point.lat,
  typeof point.lng === "function" ? point.lng() : point.lng,
];

// Free OpenStreetMap map, used when there is no working Google Maps key
const OsmMap = ({ center, markers, path, isDarkMode, onLoad }) => {
  const containerRef = useRef(null);
  const mapRef = useRef(null);
  const layerRef = useRef(null);

  useEffect(() => {
    const map = L.map(containerRef.current, { zoomControl: false }).setView(toLatLng(center), 14);
    L.tileLayer("https://tile.openstreetmap.org/{z}/{x}/{y}.png", {
      maxZoom: 19,
      attribution: "&copy; OpenStreetMap contributors",
    }).addTo(map);
    layerRef.current = L.layerGroup().addTo(map);
    mapRef.current = map;

    const observer = new ResizeObserver(() => map.invalidateSize());
    observer.observe(containerRef.current);

    // Same method names the map controls already use for Google Maps
    onLoad({
      setCenter: (point) => map.panTo(toLatLng(point)),
      setZoom: (zoom) => map.setZoom(zoom),
      getZoom: () => map.getZoom(),
      // No animation: a fit arriving during a zoom animation would be ignored
      fitPoints: (points) =>
        map.fitBounds(points.map(toLatLng), {
          paddingTopLeft: [60, 60],
          paddingBottomRight: [100, 60],
          maxZoom: 16,
          animate: false,
        }),
    });

    return () => {
      observer.disconnect();
      map.remove();
      mapRef.current = null;
    };
  }, []);

  useEffect(() => {
    mapRef.current?.panTo(toLatLng(center));
  }, [center.lat, center.lng]);

  useEffect(() => {
    const layer = layerRef.current;
    layer.clearLayers();

    markers.forEach(({ position, icon, title }) => {
      L.marker(toLatLng(position), {
        title,
        icon: L.icon({
          iconUrl: icon.url,
          iconSize: [icon.scaledSize.width, icon.scaledSize.height],
          iconAnchor: [icon.anchor.x, icon.anchor.y],
        }),
      }).addTo(layer);
    });

    if (path) {
      L.polyline(path.map(toLatLng), { color: "#F59E0B", opacity: 0.9, weight: 5 }).addTo(layer);
    }
  });

  return (
    // Leaflet adds its own classes to the map element, so React must never change
    // that element's className. The theme class goes on the wrapper instead.
    <div className={`w-full h-full ${isDarkMode ? "osm-dark" : ""}`}>
      <div ref={containerRef} className="w-full h-full z-0" />
    </div>
  );
};

export default OsmMap;
