import React from 'react';
import { motion } from 'framer-motion';
import { Shield, AlertTriangle, CheckCircle, XCircle } from 'lucide-react';

const SpamScoreCard = ({ analysis, subjectLine }) => {
  // Always show the component structure
  const defaultAnalysis = {
    score: 0,
    risk: 'low',
    triggers: [],
    suggestions: subjectLine ? [] : ['Enter a subject line to see spam analysis']
  };

  const currentAnalysis = analysis || defaultAnalysis;
  const { score, risk, triggers, suggestions } = currentAnalysis;

  const getRiskConfig = () => {
    if (risk === 'low') return { color: 'green', icon: CheckCircle, bg: 'bg-green-50', border: 'border-green-200' };
    if (risk === 'medium') return { color: 'yellow', icon: AlertTriangle, bg: 'bg-yellow-50', border: 'border-yellow-200' };
    return { color: 'red', icon: XCircle, bg: 'bg-red-50', border: 'border-red-200' };
  };

  const riskConfig = getRiskConfig();
  const RiskIcon = riskConfig.icon;

  return (
    <motion.div 
      initial={{ scale: 0.95, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      className="bg-white rounded-xl shadow-lg p-6 border border-blue-100 h-full"
    >
      <div className="flex items-center space-x-3 mb-6">
        <div className="bg-blue-100 p-2 rounded-lg">
          <Shield className="w-5 h-5 text-blue-600" />
        </div>
        <h3 className="text-lg font-semibold text-gray-800 font-heading">Spam Score Analysis</h3>
      </div>

      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <span className="text-sm font-medium text-gray-600 font-body">Spam Risk Level</span>
          <div className="flex items-center space-x-2">
            <RiskIcon className={`w-4 h-4 text-${riskConfig.color}-500`} />
            <span className={`font-bold text-${riskConfig.color}-600 capitalize font-body`}>{risk}</span>
          </div>
        </div>

        <div className="space-y-3">
          <div className="flex justify-between text-xs text-gray-500 font-body">
            <span>Safe (0-30)</span>
            <span>Caution (31-70)</span>
            <span>High Risk (71-100)</span>
          </div>
          <div className="relative">
            <div className="w-full bg-gray-200 rounded-full h-3">
              <motion.div 
                initial={{ width: 0 }}
                animate={{ width: `${score}%` }}
                transition={{ duration: 0.8 }}
                className="h-3 rounded-full bg-gradient-to-r from-green-400 via-yellow-400 to-red-500"
                style={{ width: `${score}%` }}
              />
            </div>
          </div>
          <div className="text-center">
            <span className={`text-lg font-bold text-${riskConfig.color}-600 font-body`}>{score}/100</span>
          </div>
        </div>

        {triggers.length > 0 && (
          <div className={`p-4 rounded-lg ${riskConfig.bg} ${riskConfig.border} border`}>
            <h4 className={`font-medium text-${riskConfig.color}-800 mb-2 font-heading`}>Spam Triggers Detected:</h4>
            <ul className="space-y-1">
              {triggers.map((trigger, index) => (
                <li key={index} className={`text-sm text-${riskConfig.color}-700 flex items-center space-x-2 font-body`}>
                  <span className="w-1 h-1 bg-current rounded-full flex-shrink-0" />
                  <span>{trigger}</span>
                </li>
              ))}
            </ul>
          </div>
        )}

        {suggestions.length > 0 && (
          <div className="p-4 rounded-lg bg-blue-50 border border-blue-200">
            <h4 className="font-medium text-blue-800 mb-2 font-heading">Recommendations:</h4>
            <ul className="space-y-1">
              {suggestions.map((suggestion, index) => (
                <li key={index} className="text-sm text-blue-700 flex items-center space-x-2 font-body">
                  <CheckCircle className="w-3 h-3 text-blue-500 flex-shrink-0" />
                  <span>{suggestion}</span>
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>
    </motion.div>
  );
};

export default SpamScoreCard;