
'use client';

import { MapContainer, TileLayer, Marker } from 'react-leaflet';
import 'leaflet/dist/leaflet.css';
import L from 'leaflet';

delete (L.Icon.Default.prototype as any)._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl: 'https://unpkg.com/leaflet@1.7.1/dist/images/marker-icon-2x.png',
  iconUrl: 'https://unpkg.com/leaflet@1.7.1/dist/images/marker-icon.png',
  shadowUrl: 'https://unpkg.com/leaflet@1.7.1/dist/images/marker-shadow.png',
});

interface ViewOnlyMapProps {
  latitude: number;
  longitude: number;
}

const ViewOnlyMap: React.FC<ViewOnlyMapProps> = ({ latitude, longitude }) => {
  return (
    <MapContainer center={[latitude || 51.505, longitude || -0.09]} zoom={13} style={{ height: '400px', width: '100%' }} scrollWheelZoom={true} dragging={true}>
      <TileLayer
        url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
      />
      {latitude !== 0 && longitude !== 0 && (
        <Marker position={[latitude, longitude]}></Marker>
      )}
    </MapContainer>
  );
};

export default ViewOnlyMap;
