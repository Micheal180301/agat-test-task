import { useEffect, useRef } from "react";
import { useSelector } from "react-redux";
import L from "leaflet";
import "leaflet/dist/leaflet.css";

delete L.Icon.Default.prototype._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl:
    "https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon-2x.png",
  iconUrl: "https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon.png",
  shadowUrl: "https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png",
});

const Map = () => {
  const mapRef = useRef(null);
  const mapInstanceRef = useRef(null);
  const shapes = useSelector((state) => state.shapes.items);

  useEffect(() => {
    if (!mapRef.current) return;

    mapInstanceRef.current = L.map(mapRef.current).setView([51.505, -0.09], 6);

    L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
      attribution:
        '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors',
    }).addTo(mapInstanceRef.current);

    return () => {
      if (mapInstanceRef.current) {
        mapInstanceRef.current.remove();
      }
    };
  }, []);

  useEffect(() => {
    if (!mapInstanceRef.current) return;

    mapInstanceRef.current.eachLayer((layer) => {
      if (layer.options?.pane !== "tilePane") {
        mapInstanceRef.current.removeLayer(layer);
      }
    });

    shapes.forEach((shape) => {
      const { geometry, properties } = shape;
      let layer;

      if (geometry.type === "Point") {
        layer = L.marker([geometry.coordinates[1], geometry.coordinates[0]]);
      } else if (geometry.type === "Polygon") {
        const latlngs = geometry.coordinates[0].map((coord) => [
          coord[1],
          coord[0],
        ]);
        layer = L.polygon(latlngs);
      } else if (geometry.type === "LineString") {
        const latlngs = geometry.coordinates.map((coord) => [
          coord[1],
          coord[0],
        ]);
        layer = L.polyline(latlngs);
      }

      if (layer) {
        layer
          .addTo(mapInstanceRef.current)
          .bindPopup(`<b>${properties.name}</b>`);
      }
    });
  }, [shapes]);

  return <div ref={mapRef} style={{ height: "100%", width: "100%" }} />;
};

export default Map;
