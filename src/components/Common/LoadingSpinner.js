// components/Common/LoadingSpinner.js
import React from 'react';
import { Zap } from 'lucide-react';

const LoadingSpinner = ({ message = "Loading BRAINET Dashboard..." }) => {
  return (
    <div className="w-screen h-screen bg-gradient-to-br from-gray-950 via-blue-950 to-gray-900 text-white flex items-center justify-center">
      <div className="text-center">
        {/* Animated Logo */}
        <div className="relative mb-6">
          <div className="w-16 h-16 bg-gradient-to-r from-blue-500 to-purple-600 rounded-xl flex items-center justify-center mx-auto animate-pulse">
            <Zap className="w-8 h-8" />
          </div>
          <div className="absolute inset-0 w-16 h-16 border-4 border-blue-400/30 rounded-xl animate-ping mx-auto"></div>
        </div>

        {/* Loading Spinner */}
        <div className="relative mb-4">
          <div className="w-12 h-12 border-4 border-gray-600 border-t-blue-400 rounded-full animate-spin mx-auto"></div>
        </div>

        {/* Loading Text */}
        <h2 className="text-xl font-bold bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent mb-2">
          {message}
        </h2>
        
        {/* Loading Steps */}
        <div className="space-y-1 text-sm text-gray-400">
          <div className="flex items-center justify-center space-x-2">
            <div className="w-2 h-2 bg-blue-400 rounded-full animate-bounce"></div>
            <span>Reading CSV data...</span>
          </div>
          <div className="flex items-center justify-center space-x-2">
            <div className="w-2 h-2 bg-purple-400 rounded-full animate-bounce" style={{animationDelay: '0.1s'}}></div>
            <span>Analyzing reseller locations...</span>
          </div>
          <div className="flex items-center justify-center space-x-2">
            <div className="w-2 h-2 bg-green-400 rounded-full animate-bounce" style={{animationDelay: '0.2s'}}></div>
            <span>Preparing dashboard...</span>
          </div>
        </div>

        {/* Progress Bar */}
        <div className="mt-6 w-64 mx-auto">
          <div className="w-full bg-gray-700 rounded-full h-2">
            <div className="bg-gradient-to-r from-blue-400 to-purple-400 h-2 rounded-full animate-pulse"></div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default LoadingSpinner;