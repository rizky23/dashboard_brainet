// components/Dashboard/DashboardLayout.js
import React, { useState } from 'react';
import { useResellers } from '../../hooks/useResellers';
import InteractiveMap from '../Map/InteractiveMap';
import { ResellerProfile, DetectionAnalysis, UserPotential, ProductSuggestion, AcquisitionJourney } from './index';
import LoadingSpinner from '../Common/LoadingSpinner';

// Custom Logo Component
const BrainetLogo = () => (
  <div className="w-14 h-14 flex items-center justify-center mt-3">
    <img 
      src="/logo-brainet.png" 
      alt="BraiNet Logo" 
      className="w-12 h-12 object-contain"
    />
  </div>
);

const DashboardLayout = () => {
  const {
    resellers,
    selectedReseller,
    loading,
    error,
    dataSource,
    selectReseller,
    searchByCoordinates,
    getDashboardStats
  } = useResellers();

  const [searchCoords, setSearchCoords] = useState('');
  const [mapZoom, setMapZoom] = useState(9);

  // Handle coordinate search
  const handleSearchSubmit = (coordString) => {
    const found = searchByCoordinates(coordString);
    if (!found) {
      alert('No reseller found at those coordinates');
    }
  };

  // Handle map zoom
  const handleZoomChange = (newZoom) => {
    setMapZoom(newZoom);
  };

  // Get dashboard statistics
  const stats = getDashboardStats();

  if (loading) {
    return <LoadingSpinner />;
  }

  return (
    <div className="w-screen h-screen bg-gradient-to-br from-gray-950 via-blue-950 to-gray-900 text-white overflow-hidden flex flex-col">
      {/* Header */}
      <div className="h-14 bg-black/20 backdrop-blur-md border-b border-white/10 px-6 flex items-center justify-between flex-shrink-0">
        <div className="flex items-center space-x-3">
          <BrainetLogo />
          <div>
            <h1 className="text-2xl font-bold bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent">
              BRAINET
            </h1>
            <p className="text-xs text-gray-400">Illegal Reseller Detection System</p>
          </div>
        </div>
        <div className="flex items-center space-x-6">
          <div className="text-center">
            <p className="text-xs text-gray-400">Active Partners</p>
            <p className="text-lg font-bold text-green-400">{stats.activePartners}</p>
          </div>
          <div className="text-center">
            <p className="text-xs text-gray-400">Detected Today</p>
            <p className="text-lg font-bold text-yellow-400">{stats.detectedToday}</p>
          </div>
          <div className="text-center">
            <p className="text-xs text-gray-400">High Risk</p>
            <p className="text-lg font-bold text-red-400">{stats.highRisk}</p>
          </div>
        </div>
      </div>

      {/* Error Banner */}
      {error && (
        <div className="bg-yellow-500/20 border-b border-yellow-500/30 px-6 py-2 flex-shrink-0">
          <p className="text-yellow-300 text-sm">
            ⚠️ {error} | Data source: {dataSource === 'csv' ? 'CSV File' : 'Demo Data'}
          </p>
        </div>
      )}

      {/* Main Content Grid */}
      <div className="flex-1 p-1 grid grid-cols-4 grid-rows-4 gap-2 min-h-0">
        
        {/* MAP Component */}
        <div className="col-start-1 col-end-4 row-start-1 row-end-4 relative bg-gradient-to-br from-slate-800 to-slate-900 rounded-xl overflow-hidden border border-white/10 shadow-xl">
          <InteractiveMap
            className="w-full h-full"
            resellers={resellers}
            selectedReseller={selectedReseller}
            onResellerSelect={selectReseller}
            searchCoords={searchCoords}
            onSearchChange={setSearchCoords}
            onSearchSubmit={handleSearchSubmit}
            mapZoom={mapZoom}
            onZoomChange={handleZoomChange}
          />
        </div>

        {/* User Potential */}
        <div className="col-start-4 row-start-1 row-end-3">
          <UserPotential resellers={resellers} />
        </div>
        
        {/* Product Suggestion */}
        <div className="col-start-4 row-start-3">
          <ProductSuggestion selectedReseller={selectedReseller} />
        </div>
        
        {/* Reseller Profile - 1 kolom saja */}
        <div className="col-start-1 col-end-2 row-start-4">
          <ResellerProfile selectedReseller={selectedReseller} />
        </div>
        
        {/* Detection Analysis - 2 kolom */}
        <div className="col-start-2 col-end-4 row-start-4">
          <DetectionAnalysis selectedReseller={selectedReseller} />
        </div>
        
        {/* Acquisition Journey */}
        <div className="col-start-4 row-start-4">
          <AcquisitionJourney 
            selectedReseller={selectedReseller} 
            resellers={resellers} 
          />
        </div>
      </div>
    </div>
  );
};

export default DashboardLayout;