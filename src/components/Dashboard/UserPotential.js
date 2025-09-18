// components/Dashboard/UserPotential.js
import React from 'react';
import { Users } from 'lucide-react';
import { getUserPotentialBreakdown } from '../../utils/dataTransform';

const UserPotential = ({ resellers }) => {
  const { low, mid, high, acquisitionPotential } = getUserPotentialBreakdown(resellers);

  return (
    <div className="col-start-4 row-start-1 bg-gradient-to-br from-green-500/20 to-teal-500/20 backdrop-blur-md rounded-xl p-4 pb-0 border border-white/10">
      <div className="flex items-center justify-between mb-3">
        <h3 className="text-lg font-bold text-green-400">User Potential</h3>
        <Users className="w-5 h-5 text-green-400" />
      </div>
      
      <div className="space-y-3">
        <div className="grid grid-cols-3 gap-2">
          <div className="text-center p-2 bg-black/30 rounded-lg">
            <p className="text-lg font-bold text-green-400">{low}</p>
            <p className="text-xs text-gray-400">Low</p>
          </div>
          <div className="text-center p-2 bg-black/30 rounded-lg">
            <p className="text-lg font-bold text-yellow-400">{mid}</p>
            <p className="text-xs text-gray-400">Mid</p>
          </div>
          <div className="text-center p-2 bg-black/30 rounded-lg">
            <p className="text-lg font-bold text-purple-400">{high}</p>
            <p className="text-xs text-gray-400">High</p>
          </div>
        </div>
        
        <div className="bg-black/30 rounded-lg p-3">
          <div className="flex items-center justify-between mb-1">
            <span className="text-xs text-gray-400">Acquisition Potential</span>
            <span className="text-green-400 font-bold text-sm">{acquisitionPotential}%</span>
          </div>
          <div className="w-full bg-gray-700 rounded-full h-2">
            <div 
              className="bg-gradient-to-r from-green-400 to-blue-400 h-2 rounded-full" 
              style={{width: `${acquisitionPotential}%`}}
            ></div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default UserPotential;