import React from 'react';
import { motion } from 'framer-motion';
import { Ruler, AlertTriangle, CheckCircle, XCircle } from 'lucide-react';

const LengthAnalyzer = ({ subjectLine }) => {
  const length = subjectLine.length;
  const mobileLimit = 30;
  const desktopLimit = 60;
  const maxLimit = 100;

  const getStatus = () => {
    if (length <= mobileLimit) return { type: 'excellent', color: 'green', icon: CheckCircle };
    if (length <= desktopLimit) return { type: 'good', color: 'blue', icon: CheckCircle };
    if (length <= maxLimit) return { type: 'warning', color: 'yellow', icon: AlertTriangle };
    return { type: 'poor', color: 'red', icon: XCircle };
  };

  const status = getStatus();
  const StatusIcon = status.icon;

  const getRecommendation = () => {
    if (length === 0) return 'Enter a subject line to see analysis.';
    if (length <= mobileLimit) return 'Perfect! Works great on all devices.';
    if (length <= desktopLimit) return 'Good length for desktop, may be truncated on mobile.';
    if (length <= maxLimit) return 'Too long - likely to be cut off on most devices.';
    return 'Way too long - significantly truncated everywhere.';
  };

  return (
    <motion.div 
      initial={{ scale: 0.95, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      className="bg-white rounded-xl shadow-lg p-6 border border-blue-100 h-full"
    >
      <div className="flex items-center space-x-3 mb-6">
        <div className="bg-blue-100 p-2 rounded-lg">
          <Ruler className="w-5 h-5 text-blue-600" />
        </div>
        <h3 className="text-lg font-semibold text-gray-800 font-heading">Length Analysis</h3>
      </div>

      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <span className="text-sm font-medium text-gray-600 font-body">Character Count</span>
          <div className="flex items-center space-x-2">
            {length > 0 && <StatusIcon className={`w-4 h-4 text-${status.color}-500`} />}
            <span className={`font-bold ${length > 0 ? `text-${status.color}-600` : 'text-gray-400'} font-body`}>
              {length}
            </span>
          </div>
        </div>

        <div className="space-y-3">
          <div className="flex justify-between text-xs text-gray-500 font-body">
            <span>Mobile (30)</span>
            <span>Desktop (60)</span>
            <span>Max (100)</span>
          </div>
          <div className="relative">
            <div className="w-full bg-gray-200 rounded-full h-3">
              <motion.div 
                initial={{ width: 0 }}
                animate={{ width: `${Math.min((length / maxLimit) * 100, 100)}%` }}
                transition={{ duration: 0.5 }}
                className={`h-3 rounded-full ${length > 0 ? `bg-${status.color}-500` : 'bg-gray-300'}`}
              />
            </div>
            <div className="absolute top-0 left-[30%] w-0.5 h-3 bg-gray-400" />
            <div className="absolute top-0 left-[60%] w-0.5 h-3 bg-gray-400" />
          </div>
        </div>

        <div className={`p-4 rounded-lg ${length > 0 ? `bg-${status.color}-50 border border-${status.color}-200` : 'bg-gray-50 border border-gray-200'}`}>
          <p className={`text-sm ${length > 0 ? `text-${status.color}-700` : 'text-gray-500'} font-body`}>
            {getRecommendation()}
          </p>
        </div>

        <div className="grid grid-cols-2 gap-4 text-sm font-body">
          <div className="text-center p-3 bg-gray-50 rounded-lg">
            <p className="font-medium text-gray-700 mb-1">Mobile Preview</p>
            <p className={`text-xs ${length === 0 ? 'text-gray-400' : length > mobileLimit ? 'text-red-500' : 'text-green-500'}`}>
              {length === 0 ? 'No input' : length > mobileLimit ? 'Truncated' : 'Full Display'}
            </p>
          </div>
          <div className="text-center p-3 bg-gray-50 rounded-lg">
            <p className="font-medium text-gray-700 mb-1">Desktop Preview</p>
            <p className={`text-xs ${length === 0 ? 'text-gray-400' : length > desktopLimit ? 'text-red-500' : 'text-green-500'}`}>
              {length === 0 ? 'No input' : length > desktopLimit ? 'Truncated' : 'Full Display'}
            </p>
          </div>
        </div>
      </div>
    </motion.div>
  );
};

export default LengthAnalyzer;