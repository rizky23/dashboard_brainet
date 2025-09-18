// components/Dashboard/AcquisitionJourney.js
import React from 'react';
import { Route, CheckCircle } from 'lucide-react';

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
    <div className="col-start-4 row-start-4 bg-gradient-to-br from-orange-500/20 to-yellow-500/20 backdrop-blur-md rounded-lg p-4 border border-white/10">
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
            {item.status === 'completed' && <CheckCircle className="w-4 h-4 text-green-400" />}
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

export default AcquisitionJourney;