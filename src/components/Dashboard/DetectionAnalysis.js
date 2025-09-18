// components/Dashboard/DetectionAnalysis.js
import React from 'react';
import { AlertTriangle } from 'lucide-react';
import { getConfidenceColor } from '../../utils/dataTransform';

const DetectionAnalysis = ({ selectedReseller }) => {
  if (!selectedReseller) {
    return (
      <div className="h-full bg-gradient-to-r from-red-500/20 to-orange-500/20 backdrop-blur-md rounded-lg p-4 border border-white/10">
        <div className="flex items-center justify-center h-full text-gray-400">
          No detection data
        </div>
      </div>
    );
  }

  return (
    <div className="h-full bg-gradient-to-r from-red-500/20 to-orange-500/20 backdrop-blur-md rounded-lg p-4 border border-white/10">
      <div className="flex items-center justify-between mb-3">
        <h3 className="text-lg font-bold text-red-400">Detection</h3>
        <AlertTriangle className="w-5 h-5 text-red-400" />
      </div>
      
      <div className="space-y-3">
        <div className="text-center">
          <span className={`text-3xl font-bold ${getConfidenceColor(selectedReseller.confidence)}`}>
            {selectedReseller.confidence}%
          </span>
          <p className="text-sm text-gray-400">Confidence</p>
        </div>
        
        <div className="bg-black/30 rounded-lg p-3">
          <p className="text-sm text-gray-300 leading-relaxed">
            {selectedReseller.capacity_reasoning?.slice(0, 120)}...
          </p>
        </div>
      </div>
    </div>
  );
};

export default DetectionAnalysis;