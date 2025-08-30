import React from 'react';
import { Mail, TestTube } from 'lucide-react';
import { motion } from 'framer-motion';

const Navbar = () => {
  return (
    <motion.nav 
      initial={{ y: -20, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      className="bg-white shadow-lg border-b border-blue-100"
    >
      <div className="container mx-auto px-4 py-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <div className="bg-blue-600 p-2 rounded-lg">
              <Mail className="w-6 h-6 text-white" />
            </div>
            <div>
              <h1 className="text-xl font-bold text-gray-800 font-heading">Subject Line Tester</h1>
              <p className="text-sm text-gray-500 font-body">Optimize your email campaigns</p>
            </div>
          </div>
          <div className="flex items-center space-x-2 text-blue-600">
            <TestTube className="w-5 h-5" />
            <span className="font-medium font-body">Email Testing Tool</span>
          </div>
        </div>
      </div>
    </motion.nav>
  );
};

export default Navbar;