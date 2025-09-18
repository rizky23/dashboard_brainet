// components/Dashboard/ResellerProfile.js
import React from 'react';
import { MapPin } from 'lucide-react';
import { getRiskColor } from '../../utils/dataTransform';

const ResellerProfile = ({ selectedReseller }) => {
  console.log('=== ResellerProfile Debug ===');
  console.log('ResellerProfile received selectedReseller:', selectedReseller);
  console.log('selectedReseller type:', typeof selectedReseller);
  console.log('selectedReseller keys:', selectedReseller ? Object.keys(selectedReseller) : 'null');
  
  if (!selectedReseller) {
    console.log('No selectedReseller - showing placeholder');
    return (
      <div className="h-full bg-gradient-to-r from-blue-500/20 to-purple-500/20 backdrop-blur-md rounded-lg p-4 border border-white/10">
        <div className="flex items-center justify-center h-full text-gray-400">
          <div style={{color: 'yellow', fontSize: '14px'}}>
            DEBUG: No selectedReseller data
          </div>
        </div>
      </div>
    );
  }

  console.log('Rendering ResellerProfile with data - USING 2 ROWS LAYOUT');
  
  return (
    <div className="h-full bg-gradient-to-r from-blue-500/20 to-purple-500/20 backdrop-blur-md rounded-lg p-6 border border-white/10">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-lg font-bold text-blue-400">Reseller Profile DEBUG</h3>
        <MapPin className="w-5 h-5 text-blue-400" />
      </div>
      
      {/* Force 2 rows with visible debug styling */}
      <div style={{display: 'flex', flexDirection: 'column', gap: '20px'}}>
        {/* BARIS 1: Reseller ID & Building Type */}
        <div style={{
          display: 'grid', 
          gridTemplateColumns: '1fr 1fr', 
          gap: '16px',
          backgroundColor: 'rgba(255,0,0,0.2)',
          padding: '12px',
          borderRadius: '8px'
        }}>
          <div>
            <p className="text-xs text-yellow-300 mb-1">BARIS 1 - Reseller ID</p>
            <p className="text-sm font-mono text-white">
              {selectedReseller.bb_id_reseller?.toString().slice(-8) || 'N/A'}
            </p>
          </div>
          <div>
            <p className="text-xs text-yellow-300 mb-1">BARIS 1 - Building Type</p>
            <p className="text-sm capitalize text-white">
              {selectedReseller.building_type?.replace('_', ' ') || 'Unknown'}
            </p>
          </div>
        </div>
        
        {/* BARIS 2: Coordinates & Risk Level */}
        <div style={{
          display: 'grid', 
          gridTemplateColumns: '1fr 1fr', 
          gap: '16px',
          backgroundColor: 'rgba(0,0,255,0.2)',
          padding: '12px',
          borderRadius: '8px'
        }}>
          <div>
            <p className="text-xs text-yellow-300 mb-1">BARIS 2 - Coordinates</p>
            <p className="text-xs font-mono text-white">
              {selectedReseller.latitude?.toFixed(3)}, {selectedReseller.longitude?.toFixed(3)}
            </p>
          </div>
          <div>
            <p className="text-xs text-yellow-300 mb-1">BARIS 2 - Risk Level</p>
            <div className="flex items-center space-x-2">
              <div className={`w-3 h-3 rounded-full ${getRiskColor(selectedReseller.risk_level)}`}></div>
              <span className="capitalize text-white font-semibold text-sm">{selectedReseller.risk_level}</span>
            </div>
          </div>
        </div>
      </div>
      
      {/* Debug info */}
      <div style={{marginTop: '10px', fontSize: '10px', color: 'yellow'}}>
        DEBUG: ID={selectedReseller.bb_id_reseller?.toString().slice(-8)}, 
        Type={selectedReseller.building_type}
      </div>
    </div>
  );
};

export default ResellerProfile;