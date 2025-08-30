import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { AlertCircle, CheckCircle } from 'lucide-react';
import SpamScoreCard from './SpamScoreCard';
import LengthAnalyzer from './LengthAnalyzer';
import { analyzeSpamScore } from '../utils/spamChecker';

const SubjectLineTester = () => {
  const [subjectLine, setSubjectLine] = useState('');
  const [analysis, setAnalysis] = useState(null);
  const [isAnalyzing, setIsAnalyzing] = useState(false);

  const handleAnalyze = async () => {
    setIsAnalyzing(true);
    try {
      const result = await analyzeSpamScore(subjectLine);
      setAnalysis(result);
    } catch (error) {
      console.error('Analysis failed:', error);
    } finally {
      setIsAnalyzing(false);
    }
  };

  useEffect(() => {
    if (subjectLine) {
      const timer = setTimeout(() => {
        handleAnalyze();
      }, 500);
      return () => clearTimeout(timer);
    } else {
      setAnalysis(null);
    }
  }, [subjectLine]);

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-sky-100 py-8 px-4">
      <div className="max-w-6xl mx-auto space-y-8">
        <motion.div 
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          className="text-center space-y-4"
        >
          <h1 className="text-4xl font-bold text-gray-800 font-heading">Email Subject Line Tester</h1>
          <p className="text-lg text-gray-600 font-body max-w-2xl mx-auto">
            Test your email subject lines for length and spam score to optimize deliverability and engagement.
          </p>
        </motion.div>

        <motion.div 
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.1 }}
          className="bg-white rounded-xl shadow-lg p-6 border border-blue-100"
        >
          <div className="space-y-4">
            <label className="block text-sm font-medium text-gray-700 font-body">
              Enter your email subject line
            </label>
            <div className="relative">
              <input
                type="text"
                value={subjectLine}
                onChange={(e) => setSubjectLine(e.target.value)}
                placeholder="Enter your subject line here..."
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200 font-body"
                maxLength={150}
              />
              <div className="absolute right-3 top-3">
                {isAnalyzing ? (
                  <motion.div 
                    animate={{ rotate: 360 }}
                    transition={{ duration: 1, repeat: Infinity, ease: 'linear' }}
                  >
                    <AlertCircle className="w-5 h-5 text-blue-500" />
                  </motion.div>
                ) : analysis && (
                  <CheckCircle className="w-5 h-5 text-green-500" />
                )}
              </div>
            </div>
          </div>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <motion.div 
            initial={{ x: -20, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            transition={{ delay: 0.2 }}
          >
            <LengthAnalyzer subjectLine={subjectLine} />
          </motion.div>
          
          <motion.div 
            initial={{ x: 20, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            transition={{ delay: 0.3 }}
          >
            <SpamScoreCard analysis={analysis} subjectLine={subjectLine} />
          </motion.div>
        </div>
      </div>
    </div>
  );
};

export default SubjectLineTester;