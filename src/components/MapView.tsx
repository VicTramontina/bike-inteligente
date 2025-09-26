import { useEffect } from 'react';
import { MapContainer, TileLayer, Marker, Popup, useMap } from 'react-leaflet';
import L from 'leaflet';
import { BikeRack } from '../types';

import icon from 'leaflet/dist/images/marker-icon.png';
import iconShadow from 'leaflet/dist/images/marker-shadow.png';

let DefaultIcon = L.icon({
  iconUrl: icon,
  shadowUrl: iconShadow,
  iconSize: [25, 41],
  iconAnchor: [12, 41]
});

L.Marker.prototype.options.icon = DefaultIcon;

interface MapViewProps {
  racks: BikeRack[];
  onSelectRack: (rack: BikeRack) => void;
  onClose: () => void;
}

function MapUpdater() {
  const map = useMap();
  useEffect(() => {
    setTimeout(() => {
      map.invalidateSize();
    }, 100);
  }, [map]);
  return null;
}

const createCustomIcon = (available: boolean) => {
  const color = available ? '#10b981' : '#ef4444';
  return L.divIcon({
    className: '',
    html: `
      <div style="position: relative; width: 32px; height: 32px;">
        <div style="position: absolute; width: 32px; height: 32px; background: ${color}; border: 3px solid white; border-radius: 50%; box-shadow: 0 2px 8px rgba(0,0,0,0.3);"></div>
        <div style="position: absolute; top: 50%; left: 50%; transform: translate(-50%, -50%); color: white; font-weight: bold; font-size: 16px;">📍</div>
      </div>
    `,
    iconSize: [32, 32],
    iconAnchor: [16, 32],
    popupAnchor: [0, -32],
  });
};

export default function MapView({ racks, onSelectRack, onClose }: MapViewProps) {
  return (
    <div className="fixed inset-0 z-50 bg-gray-900" style={{ height: '100vh', width: '100vw' }}>
      <button 
        onClick={onClose}
        className="absolute top-4 left-4 z-[1000] bg-white text-gray-700 px-4 py-2 rounded-full shadow-lg font-semibold flex items-center gap-2 hover:bg-gray-50 transition-colors"
      >
        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
        </svg>
        Voltar
      </button>

      <MapContainer 
        center={[-23.561684, -46.655981]} 
        zoom={13} 
        style={{ height: '100%', width: '100%' }}
        scrollWheelZoom={true}
      >
        <MapUpdater />
        <TileLayer
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
          maxZoom={19}
        />
        {racks.map((rack) => (
          <Marker 
            key={rack.id} 
            position={[rack.latitude, rack.longitude]}
            icon={createCustomIcon(rack.availableSpots > 0)}
          >
            <Popup closeButton={true} className="custom-popup">
              <div style={{ padding: '8px', minWidth: '200px' }}>
                <h3 style={{ fontWeight: 'bold', color: '#111', marginBottom: '4px' }}>{rack.name}</h3>
                <p style={{ fontSize: '14px', color: '#666', marginBottom: '8px' }}>{rack.address}</p>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '8px' }}>
                  <span style={{ fontSize: '12px', color: '#999' }}>Disponíveis:</span>
                  <span style={{ fontWeight: 'bold', color: rack.availableSpots > 0 ? '#10b981' : '#ef4444' }}>
                    {rack.availableSpots}/{rack.totalSpots}
                  </span>
                </div>
                <button 
                  onClick={() => onSelectRack(rack)}
                  disabled={rack.availableSpots === 0}
                  style={{
                    width: '100%',
                    padding: '8px',
                    borderRadius: '8px',
                    fontWeight: 'bold',
                    fontSize: '14px',
                    border: 'none',
                    cursor: rack.availableSpots > 0 ? 'pointer' : 'not-allowed',
                    background: rack.availableSpots > 0 ? '#10b981' : '#e5e7eb',
                    color: rack.availableSpots > 0 ? 'white' : '#9ca3af'
                  }}
                >
                  {rack.availableSpots > 0 ? 'Reservar' : 'Lotado'}
                </button>
              </div>
            </Popup>
          </Marker>
        ))}
      </MapContainer>
    </div>
  );
}