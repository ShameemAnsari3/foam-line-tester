import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Monitor, Smartphone, Tablet } from 'lucide-react';
import { emailClients } from '../utils/emailPreviewData';

const EmailPreview = ({ subjectLine }) => {
  const [selectedClient, setSelectedClient] = useState('gmail');
  const [selectedDevice, setSelectedDevice] = useState('desktop');

  const currentClient = emailClients[selectedClient];
  const deviceConfig = currentClient.devices[selectedDevice];

  const truncateSubject = (text, maxLength) => {
    if (text.length <= maxLength) return text;
    return text.substring(0, maxLength) + '...';
  };

  const getDeviceIcon = (device) => {
    switch (device) {
      case 'mobile': return Smartphone;
      case 'tablet': return Tablet;
      default: return Monitor;
    }
  };

  return (
    <motion.div 
      initial={{ scale: 0.95, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      className="bg-white rounded-xl shadow-lg p-6 border border-blue-100"
    >
      <div className="space-y-4">
        <h3 className="text-lg font-semibold text-gray-800 font-heading">Email Client Preview</h3>
        
        <div className="space-y-3">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2 font-body">Email Client</label>
            <div className="grid grid-cols-3 gap-2">
              {Object.entries(emailClients).map(([key, client]) => (
                <button
                  key={key}
                  onClick={() => setSelectedClient(key)}
                  className={`p-2 rounded-lg border text-sm font-medium transition-all duration-200 font-body ${
                    selectedClient === key
                      ? 'bg-blue-500 text-white border-blue-500'
                      : 'bg-gray-50 text-gray-700 border-gray-200 hover:bg-gray-100'
                  }`}
                >
                  {client.name}
                </button>
              ))}
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2 font-body">Device</label>
            <div className="grid grid-cols-3 gap-2">
              {Object.entries(currentClient.devices).map(([device, config]) => {
                const DeviceIcon = getDeviceIcon(device);
                return (
                  <button
                    key={device}
                    onClick={() => setSelectedDevice(device)}
                    className={`p-2 rounded-lg border text-sm font-medium transition-all duration-200 flex items-center justify-center space-x-1 font-body ${
                      selectedDevice === device
                        ? 'bg-blue-500 text-white border-blue-500'
                        : 'bg-gray-50 text-gray-700 border-gray-200 hover:bg-gray-100'
                    }`}
                  >
                    <DeviceIcon className="w-4 h-4" />
                    <span className="capitalize">{device}</span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        <motion.div 
          key={`${selectedClient}-${selectedDevice}`}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="border-2 border-gray-200 rounded-lg overflow-hidden"
        >
          <div className={`p-4 ${currentClient.headerBg}`}>
            <div className="flex items-center space-x-2">
              <div className={`w-3 h-3 rounded-full ${currentClient.accentColor}`} />
              <span className="text-sm font-medium text-gray-600 font-body">{currentClient.name}</span>
            </div>
          </div>
          
          <div className="p-4 bg-white">
            <div className="space-y-2">
              <div className="flex items-center space-x-3">
                <div className="w-8 h-8 bg-blue-500 rounded-full flex items-center justify-center">
                  <span className="text-white text-xs font-bold font-body">S</span>
                </div>
                <div className="flex-1">
                  <div className="flex items-center space-x-2">
                    <span className="text-sm font-medium text-gray-800 font-body">Sender Name</span>
                    <span className="text-xs text-gray-500 font-body">sender@company.com</span>
                  </div>
                  <div className="mt-1">
                    <p className={`font-medium ${deviceConfig.subjectClass} font-body`}>
                      {truncateSubject(subjectLine || 'Your subject line preview...', deviceConfig.maxLength)}
                    </p>
                    <p className="text-xs text-gray-500 mt-1 font-body">
                      {truncateSubject('Email preview text appears here...', deviceConfig.previewLength)}
                    </p>
                  </div>
                </div>
                <div className="text-xs text-gray-400 font-body">2m</div>
              </div>
            </div>
          </div>
        </motion.div>

        <div className="bg-gray-50 p-3 rounded-lg">
          <div className="grid grid-cols-2 gap-4 text-sm font-body">
            <div>
              <span className="font-medium text-gray-700">Max Subject Length:</span>
              <span className="ml-2 text-blue-600">{deviceConfig.maxLength} chars</span>
            </div>
            <div>
              <span className="font-medium text-gray-700">Preview Length:</span>
              <span className="ml-2 text-blue-600">{deviceConfig.previewLength} chars</span>
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  );
};

export default EmailPreview;