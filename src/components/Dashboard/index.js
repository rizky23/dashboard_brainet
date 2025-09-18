// components/Dashboard/index.js

// Export individual dashboard components
import React from 'react';
import { MapPin } from 'lucide-react';
import { AlertTriangle, CheckCircle } from 'lucide-react';
import { Users } from 'lucide-react';
import { Target, DollarSign } from 'lucide-react';
import { Route } from 'lucide-react';
import { getRiskColor, getConfidenceColor, getUserPotentialBreakdown } from '../../utils/dataTransform';

// KOTAK 1: Reseller Profile Component - FIXED TO 2 ROWS
export const ResellerProfile = ({ selectedReseller }) => {
  console.log('=== ResellerProfile from index.js - 2 ROWS VERSION ===');
  
  if (!selectedReseller) {
    return (
      <div className="h-full bg-gradient-to-r from-blue-500/20 to-purple-500/20 backdrop-blur-md rounded-lg p-4 border border-white/10">
        <div className="flex items-center justify-center h-full text-gray-400">
          Select a reseller on the map
        </div>
      </div>
    );
  }

  return (
    <div className="h-full bg-gradient-to-r from-blue-500/20 to-purple-500/20 backdrop-blur-md rounded-lg p-6 border border-white/10">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-lg font-bold text-blue-400">Reseller Profile</h3>
        <MapPin className="w-5 h-5 text-blue-400" />
      </div>
      
      <div className="space-y-8">
        {/* BARIS 1: Reseller ID & Building Type */}
        <div className="grid grid-cols-2 gap-4">
          <div>
            <p className="text-xs text-gray-400 mb-1">Reseller ID</p>
            <p className="text-lg font-mono text-white">
              {selectedReseller.bb_id_reseller?.toString().slice(-8) || 'N/A'}
            </p>
          </div>
          <div>
            <p className="text-xs text-gray-400 mb-1">Building Type</p>
            <p className="text-lg capitalize text-white">
              {selectedReseller.building_type?.replace('_', ' ') || 'Unknown'}
            </p>
          </div>
        </div>
        
        {/* BARIS 2: Coordinates & Risk Level */}
        <div className="grid grid-cols-2 gap-4">
          <div>
            <p className="text-xs text-gray-400 mb-1">Coordinates</p>
            <p className="text-lg font-mono text-white">
              {selectedReseller.latitude?.toFixed(3)}, {selectedReseller.longitude?.toFixed(3)}
            </p>
          </div>
          <div>
            <p className="text-xs text-gray-400 mb-1">Risk Level</p>
            <div className="flex items-center space-x-2">
              <div className={`w-3 h-3 rounded-full ${getRiskColor(selectedReseller.risk_level)}`}></div>
              <span className="capitalize text-white font-semibold text-lg">{selectedReseller.risk_level}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

// KOTAK 2: Detection Analysis Component
export const DetectionAnalysis = ({ selectedReseller }) => {
  if (!selectedReseller) {
    return (
      <div className="col-start-3 row-start-4 bg-gradient-to-r from-blue-500/20 to-purple-500/20 backdrop-blur-md rounded-lg p-4 border border-white/10 h-full flex flex-col justify-between">
        <div className="flex items-center justify-center h-full text-gray-400">
          No detection data
        </div>
      </div>
    );
  }

  return (
    <div className="col-start-3 row-start-4 bg-gradient-to-r from-blue-500/20 to-purple-500/20 backdrop-blur-md rounded-lg p-4 border border-white/10 h-full flex flex-col">
      <div className="flex items-center justify-between mb-3">
        <h3 className="text-lg font-bold text-red-400">Detection</h3>
        <AlertTriangle className="w-5 h-5 text-red-400" />
      </div>
      
      <div className="flex items-start space-x-4 flex-1">
        {/* Kolom kiri - Confidence */}
        <div className="flex-shrink-0 flex items-center">
          <div className="text-center mt-4">
            <span className={`text-6xl font-bold ${getConfidenceColor(selectedReseller.confidence)}`}>
              {selectedReseller.confidence}%
            </span>
            <p className="text-base text-gray-400 mt-2">Confidence</p>
          </div>
        </div>
        
        {/* Kolom kanan - Analysis text */}
        <div className="flex-1 bg-black/30 rounded-lg p-3 h-full overflow-y-auto">
          <p className="text-lg text-gray-300 leading-relaxed">
            {selectedReseller.capacity_reasoning || 'No analysis available'}
          </p>
        </div>
      </div>
    </div>
  );
};

// KOTAK 3: User Potential Component
export const UserPotential = ({ resellers }) => {
  return (
    <div className="col-start-3 row-start-1 bg-gradient-to-br from-blue-500/20 to-purple-500/20 backdrop-blur-md rounded-xl p-4 border border-white/10 h-full flex flex-col">
      <div className="flex items-center justify-between mb-3 flex-shrink-0">
        <h3 className="text-lg font-bold text-green-400">User Potential</h3>
        <Users className="w-5 h-5 text-green-400" />
      </div>
      
      <div className="space-y-1 flex-1 overflow-hidden">
        {/* Info Identitas */}
        <div className="flex justify-between">
          <span className="text-lg text-gray-400">BB_ID/Notel</span>
          <span className="text-lg font-mono text-white">143372101299</span>
        </div>
        <div className="flex justify-between">
          <span className="text-lg text-gray-400">Longitude</span>
          <span className="text-lg font-mono text-white">112.64653</span>
        </div>
        <div className="flex justify-between">
          <span className="text-lg text-gray-400">Latitude</span>
          <span className="text-lg font-mono text-white">-7.9282192</span>
        </div>
        
        {/* Info Lokasi */}
        <div className="flex justify-between">
          <span className="text-lg text-gray-400">Desa</span>
          <span className="text-lg text-white">Tulusrejo</span>
        </div>
        <div className="flex justify-between">
          <span className="text-lg text-gray-400">Kecamatan</span>
          <span className="text-lg text-white">Lowokwaru</span>
        </div>
        <div className="flex justify-between">
          <span className="text-lg text-gray-400">Kabupaten</span>
          <span className="text-lg text-white">Kota Malang</span>
        </div>
        
        {/* Metrics Potensi */}
        <div className="flex justify-between">
          <span className="text-lg text-gray-400">Total Potential</span>
          <span className="text-lg font-bold text-green-400">145</span>
        </div>
        <div className="flex justify-between">
          <span className="text-lg text-gray-400">High Potential</span>
          <span className="text-lg font-bold text-yellow-400">53</span>
        </div>
        <div className="flex justify-between">
          <span className="text-lg text-gray-400">Low Potential</span>
          <span className="text-lg font-bold text-blue-400">92</span>
        </div>
        
        {/* Revenue Data */}
        <div className="flex justify-between">
          <span className="text-lg text-gray-400">ARPU 3 months</span>
          <span className="text-lg font-bold text-green-400">600,000 IDR</span>
        </div>
        <div className="flex justify-between">
          <span className="text-lg text-gray-400">Potential Revenue</span>
          <span className="text-lg font-bold text-purple-400">6,890,000 IDR</span>
        </div>
      </div>
    </div>
  );
};

// KOTAK 4: Product Suggestion Component
export const ProductSuggestion = ({ selectedReseller }) => {
  return (
    <div className="col-start-4 row-start-1 row-end-4 bg-gradient-to-br from-purple-500/20 to-pink-500/20 backdrop-blur-md rounded-xl p-4 border border-white/10 h-full">
      <div className="flex items-center justify-between mb-4 flex-shrink-0">
        <h3 className="text-lg font-bold text-purple-400">Products</h3>
        <Target className="w-5 h-5 text-purple-400" />
      </div>
      
      <div className="flex items-center justify-between p-4 bg-black/30 rounded-lg">
        <div> 
          <p className="font-semibold text-white text-lg">EzNet Wireless</p>
          <p className="text-sm text-gray-400">IDR 130,000 - 10 MBps</p>
        </div>
        <div className="text-right flex items-center space-x-2">
          <p className="text-sm text-purple-400">Available</p>
          <DollarSign className="w-4 h-4 text-green-400" />
        </div>
      </div>
    </div>
  );
};

// KOTAK 5: Acquisition Journey Component
export const AcquisitionJourney = ({ selectedReseller, resellers }) => {
  // Generate journey steps based on selected reseller
  const getJourneySteps = () => {
    if (!selectedReseller) {
      return [
        { step: 'Detection', status: 'completed' },
        { step: 'Analysis', status: 'in-progress' },
        { step: 'Validation', status: 'pending' }
      ];
    }

    const steps = [
      { step: 'Detection', status: 'completed' },
      { step: 'Analysis', status: selectedReseller.analysis_status === 'success' ? 'completed' : 'in-progress' },
      { step: 'Validation', status: selectedReseller.confidence >= 80 ? 'completed' : 'in-progress' }
    ];

    // Add action step if validation is complete
    if (selectedReseller.confidence >= 80) {
      steps.push({ step: 'Action', status: 'pending' });
    }

    return steps.slice(0, 3); // Limit to 3 steps for display
  };

  const steps = getJourneySteps();
  
  // Calculate overall success rate
  const successRate = resellers.length > 0 
    ? Math.round((resellers.filter(r => r.analysis_status === 'success' && r.confidence >= 70).length / resellers.length) * 100)
    : 85;

  return (
    <div className="col-start-4 row-start-4 bg-gradient-to-br from-purple-500/20 to-blue-500/20 backdrop-blur-md rounded-lg p-4 border border-white/10">
      <div className="flex items-center justify-between mb-3">
        <h3 className="text-lg font-bold text-orange-400">Journey</h3>
        <Route className="w-5 h-5 text-orange-400" />
      </div>
      
      <div className="space-y-3">
        {steps.map((item, index) => (
          <div key={index} className="flex items-center space-x-3">
            <div className={`w-3 h-3 rounded-full ${
              item.status === 'completed' ? 'bg-green-400' :
              item.status === 'in-progress' ? 'bg-yellow-400 animate-pulse' :
              'bg-gray-400'
            }`}></div>
            <span className="text-white text-sm flex-1">{item.step}</span>
          </div>
        ))}
        
        <div className="mt-3 p-3 bg-black/30 rounded-lg">
          <div className="flex items-center justify-between">
            <span className="text-gray-400 text-sm">Success Rate</span>
            <span className="text-green-400 font-bold text-lg">{successRate}%</span>
          </div>
        </div>
      </div>
    </div>
  );
};