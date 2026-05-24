import { MapContainer, TileLayer, Marker, Popup } from "react-leaflet";
import "leaflet/dist/leaflet.css";
import L from "leaflet";

// Fix default marker icon issue in leaflet
delete L.Icon.Default.prototype._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl: "https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon-2x.png",
  iconUrl: "https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon.png",
  shadowUrl: "https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png",
});

export default function MapSection({ coords, cityName }) {
  return (
    <div className="map-section">
      <h2>🗺️ Location Map</h2>
      <div className="map-container">
        <MapContainer
          center={[coords.lat, coords.lon]}
          zoom={10}
          style={{ height: "300px", width: "100%" }}
          key={`${coords.lat}-${coords.lon}`}
        >
          <TileLayer
            attribution='&copy; <a href="https://www.openstreetmap.org/">OpenStreetMap</a>'
            url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
          />
          <Marker position={[coords.lat, coords.lon]}>
            <Popup>📍 {cityName}</Popup>
          </Marker>
        </MapContainer>
      </div>
    </div>
  );
}