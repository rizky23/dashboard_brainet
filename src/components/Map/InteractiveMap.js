// components/Map/InteractiveMap.js - With Real OpenStreetMap
import React from 'react';
import { MapContainer, TileLayer, Marker, Popup } from 'react-leaflet';
import { Search, Navigation } from 'lucide-react';
import { getRiskColor, coordsToMapPosition } from '../../utils/dataTransform';
import 'leaflet/dist/leaflet.css';
import L from 'leaflet';

// Fix for default markers in react-leaflet
delete L.Icon.Default.prototype._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon-2x.png',
  iconUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon.png',
  shadowUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-shadow.png',
});

// Custom potential-based markers
const createPotentialIcon = (potential) => {
  const colors = {
    high: '#22c55e',  // hijau
    low: '#ef4444'    // merah
  };
  
  return L.divIcon({
    className: 'custom-div-icon',
    html: `<div style="
      background-color: ${colors[potential] || '#6b7280'};
      width: 16px;
      height: 16px;
      border-radius: 50%;
      border: 2px solid white;
      box-shadow: 0 0 0 1px rgba(0,0,0,0.2);
    "></div>`,
    iconSize: [12, 12],
    iconAnchor: [6, 6]
  });
};

const InteractiveMap = ({ 
  className,
  resellers, 
  selectedReseller, 
  onResellerSelect, 
  searchCoords,
  onSearchChange,
  onSearchSubmit,
  mapZoom,
  onZoomChange 
}) => {
  
  // Random assign 90% high potential, 10% low potential
  const resellersWithPotential = resellers.map(reseller => ({
    ...reseller,
    user_potential: Math.random() < 0.9 ? 'high' : 'low'
  }));
  
  const handleMarkerClick = (reseller) => {
    onResellerSelect(reseller.bb_id_reseller);
  };

  const handleSearchSubmit = () => {
    if (onSearchSubmit) {
      onSearchSubmit(searchCoords);
    }
  };

  const handleResetView = () => {
    onSearchChange('');
  };

  // Default center for Indonesia (Jakarta area)
  const defaultCenter = [-7.5, 110.5];
  const defaultZoom = 9;

  return (
    <div className={className || "col-start-1 col-end-4 row-start-1 row-end-4 relative bg-gradient-to-br from-slate-800 to-slate-900 rounded-xl overflow-hidden border border-white/10 shadow-xl"}>
      
      {/* Map Controls */}
      <div className="absolute top-4 left-4 z-[1000] flex space-x-3">
        <div className="bg-black/60 backdrop-blur-md rounded-lg p-4 border border-white/20">
          <div className="flex items-center space-x-3 mb-3">
            <Search className="w-5 h-5 text-blue-400" />
            <input
              type="text"
              placeholder="Search coordinates (-6.326, 107.305)"
              value={searchCoords}
              onChange={(e) => onSearchChange(e.target.value)}
              onKeyPress={(e) => e.key === 'Enter' && handleSearchSubmit()}
              className="bg-transparent text-white placeholder-gray-400 border-none outline-none w-64 text-sm"
            />
          </div>
          <div className="flex space-x-3">
            <button 
              onClick={handleSearchSubmit}
              className="px-4 py-2 bg-blue-500/30 text-blue-300 rounded-lg text-sm hover:bg-blue-500/40 transition-all"
            >
              Find Location
            </button>
            <button 
              onClick={handleResetView}
              className="px-4 py-2 bg-gray-500/30 text-gray-300 rounded-lg text-sm hover:bg-gray-500/40 transition-all"
            >
              Reset View
            </button>
          </div>
        </div>
        
        <div className="bg-black/60 backdrop-blur-md rounded-lg p-4 border border-white/20">
          <div className="flex items-center space-x-3 mb-3">
            <Navigation className="w-5 h-5 text-green-400" />
            <span className="text-sm text-gray-300">OpenStreetMap</span>
          </div>
          <div className="flex space-x-2">
            <button 
              onClick={() => onZoomChange(Math.min(mapZoom + 1, 18))}
              className="px-3 py-2 bg-green-500/30 text-green-300 rounded-lg text-sm hover:bg-green-500/40 transition-all"
            >
              Zoom +
            </button>
            <button 
              onClick={() => onZoomChange(Math.max(mapZoom - 1, 1))}
              className="px-3 py-2 bg-red-500/30 text-red-300 rounded-lg text-sm hover:bg-red-500/40 transition-all"
            >
              Zoom -
            </button>
          </div>
        </div>
      </div>

      {/* Real OpenStreetMap */}
      <MapContainer 
        center={defaultCenter} 
        zoom={defaultZoom} 
        style={{ height: '100%', width: '100%' }}
        zoomControl={false}
      >
        <TileLayer
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        />
        
        {/* Reseller Markers */}
        {resellersWithPotential.map((reseller) => (
          <Marker 
            key={reseller.bb_id_reseller}
            position={[reseller.latitude, reseller.longitude]}
            icon={createPotentialIcon(reseller.user_potential)}
            eventHandlers={{
              click: () => handleMarkerClick(reseller)
            }}
          >
            <Popup>
              <div className="text-gray-800">
                <h3 className="font-bold">{reseller.building_type?.replace('_', ' ') || 'Unknown'}</h3>
                <p>Confidence: {reseller.confidence}%</p>
                <p>User Potential: {reseller.user_potential}</p>
                <p>Coordinates: {reseller.latitude.toFixed(3)}, {reseller.longitude.toFixed(3)}</p>
              </div>
            </Popup>
          </Marker>
        ))}
      </MapContainer>

      {/* Legend - Updated to High/Low Potential */}
      <div className="absolute bottom-6 right-6 bg-black/60 backdrop-blur-md rounded-xl p-4 border border-white/20 z-[1000]">
        <p className="text-sm font-semibold mb-3 text-white">User Potential</p>
        <div className="space-y-2">
          <div className="flex items-center space-x-3">
            <div className="w-4 h-4 rounded-full bg-green-500"></div>
            <span className="text-sm text-gray-300">High Potential</span>
          </div>
          <div className="flex items-center space-x-3">
            <div className="w-4 h-4 rounded-full bg-red-500"></div>
            <span className="text-sm text-gray-300">Low Potential</span>
          </div>
        </div>
      </div>

      {/* Attribution */}
      <div className="absolute bottom-4 left-4 text-sm text-gray-300 bg-black/60 backdrop-blur-sm px-3 py-2 rounded-lg z-[1000]">
        © OpenStreetMap contributors | Data: {resellers.length} resellers
      </div>
    </div>
  );
};

export default InteractiveMap;