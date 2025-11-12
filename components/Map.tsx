'use client';

import { MapContainer, TileLayer, Marker, useMapEvents } from 'react-leaflet';
import 'leaflet/dist/leaflet.css';
import L from 'leaflet';

// Fix for default icon issue with webpack
delete (L.Icon.Default.prototype as any)._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl: 'https://unpkg.com/leaflet@1.7.1/dist/images/marker-icon-2x.png',
  iconUrl: 'https://unpkg.com/leaflet@1.7.1/dist/images/marker-icon.png',
  shadowUrl: 'https://unpkg.com/leaflet@1.7.1/dist/images/marker-shadow.png',
});

interface MapProps {
  latitude: number;
  longitude: number;
  onLocationChange: (lat: number, lng: number) => void;
}

function LocationMarker({ onLocationChange, latitude, longitude }: MapProps) {
  const map = useMapEvents({
    click(e) {
      onLocationChange(e.latlng.lat, e.latlng.lng);
    },
  });

  return latitude !== 0 && longitude !== 0 ? (
    <Marker position={[latitude, longitude]}></Marker>
  ) : null;
}

const Map: React.FC<MapProps> = ({ latitude, longitude, onLocationChange }) => {
  return (
    <MapContainer center={[latitude || 51.505, longitude || -0.09]} zoom={13} style={{ height: '400px', width: '100%', zIndex: 10 }}>
      <TileLayer
        url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
      />
      <LocationMarker onLocationChange={onLocationChange} latitude={latitude} longitude={longitude} />
    </MapContainer>
  );
};

export default Map;