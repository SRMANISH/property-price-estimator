import React from 'react';
import { motion } from 'framer-motion';
import { DollarSign, Home, Bed, Bath, Square, RefreshCw, Printer, Award, TrendingUp } from 'lucide-react';
import { PredictionResponse } from '../types';

interface ResultCardProps {
  result: PredictionResponse;
  onReset: () => void;
}

export const ResultCard: React.FC<ResultCardProps> = ({ result, onReset }) => {
  const formatPrice = (price: number) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0,
    }).format(price);
  };

  const getPriceCategory = (price: number) => {
    if (price < 200000) return { 
      label: 'Budget', 
      color: 'text-green-600', 
      bg: 'bg-green-100',
      border: 'border-green-200',
      icon: '🏠'
    };
    if (price < 500000) return { 
      label: 'Mid-Range', 
      color: 'text-blue-600', 
      bg: 'bg-blue-100',
      border: 'border-blue-200',
      icon: '🏢'
    };
    if (price < 1000000) return { 
      label: 'Luxury', 
      color: 'text-purple-600', 
      bg: 'bg-purple-100',
      border: 'border-purple-200',
      icon: '🏰'
    };
    return { 
      label: 'Ultra-Luxury', 
      color: 'text-orange-600', 
      bg: 'bg-orange-100',
      border: 'border-orange-200',
      icon: '👑'
    };
  };

  const priceCategory = getPriceCategory(result.predicted_price);

  const handlePrint = () => {
    window.print();
  };

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.5 }}
      className="w-full max-w-4xl mx-auto"
    >
      <div className="premium-card p-10 relative overflow-hidden">
        {/* Header Section */}
        <div className="text-center mb-10">
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2, duration: 0.6 }}
            className="flex items-center justify-center gap-4 mb-6"
          >
            <Award className="w-8 h-8 text-blue-600" />
            <h2 className="text-3xl font-bold text-gray-900">Valuation Report</h2>
            <Award className="w-8 h-8 text-blue-600" />
          </motion.div>
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.4, duration: 0.6 }}
            className="text-gray-600 text-lg"
          >
            Professional AI-Powered Property Assessment
          </motion.p>
        </div>

        {/* Price Display Section */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6, duration: 0.6 }}
          className="bg-gradient-to-br from-blue-50 to-indigo-50 rounded-2xl p-8 mb-8 border border-blue-100"
        >
          <div className="text-center space-y-6">
            {/* Price Icon */}
            <div className="flex items-center justify-center">
              <div className="w-20 h-20 bg-gradient-to-br from-blue-500 to-blue-600 rounded-full flex items-center justify-center shadow-lg">
                <DollarSign className="w-10 h-10 text-white" />
              </div>
            </div>
            
            {/* Price Amount */}
            <div className="space-y-4">
              <h1 className="text-5xl md:text-6xl font-bold gradient-text leading-none">
                {formatPrice(result.predicted_price)}
              </h1>
              
              {/* Category Badge */}
              <div className="flex items-center justify-center gap-3">
                <span className="text-2xl">{priceCategory.icon}</span>
                <span className={`px-6 py-3 rounded-full text-lg font-bold ${priceCategory.bg} ${priceCategory.color} ${priceCategory.border} border-2`}>
                  {priceCategory.label} Property
                </span>
                <span className="text-2xl">{priceCategory.icon}</span>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Property Details Grid */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8, duration: 0.6 }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8"
        >
          {/* Location */}
          <div className="bg-gradient-to-br from-blue-50 to-blue-100 rounded-xl p-6 border border-blue-200">
            <div className="flex items-center gap-3 mb-3">
              <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-blue-600 rounded-lg flex items-center justify-center">
                <Home className="w-5 h-5 text-white" />
              </div>
              <h3 className="text-gray-900 font-semibold">Location</h3>
            </div>
            <p className="text-gray-700 text-lg font-medium">{result.location}</p>
          </div>

          {/* Bedrooms */}
          <div className="bg-gradient-to-br from-purple-50 to-purple-100 rounded-xl p-6 border border-purple-200">
            <div className="flex items-center gap-3 mb-3">
              <div className="w-10 h-10 bg-gradient-to-br from-purple-500 to-purple-600 rounded-lg flex items-center justify-center">
                <Bed className="w-5 h-5 text-white" />
              </div>
              <h3 className="text-gray-900 font-semibold">Bedrooms</h3>
            </div>
            <p className="text-gray-700 text-2xl font-bold">{result.bedrooms}</p>
          </div>

          {/* Bathrooms */}
          <div className="bg-gradient-to-br from-green-50 to-green-100 rounded-xl p-6 border border-green-200">
            <div className="flex items-center gap-3 mb-3">
              <div className="w-10 h-10 bg-gradient-to-br from-green-500 to-green-600 rounded-lg flex items-center justify-center">
                <Bath className="w-5 h-5 text-white" />
              </div>
              <h3 className="text-gray-900 font-semibold">Bathrooms</h3>
            </div>
            <p className="text-gray-700 text-2xl font-bold">{result.bathrooms}</p>
          </div>

          {/* Area */}
          <div className="bg-gradient-to-br from-orange-50 to-orange-100 rounded-xl p-6 border border-orange-200">
            <div className="flex items-center gap-3 mb-3">
              <div className="w-10 h-10 bg-gradient-to-br from-orange-500 to-orange-600 rounded-lg flex items-center justify-center">
                <Square className="w-5 h-5 text-white" />
              </div>
              <h3 className="text-gray-900 font-semibold">Area</h3>
            </div>
            <p className="text-gray-700 text-2xl font-bold">{result.area.toLocaleString()} sq ft</p>
          </div>
        </motion.div>

        {/* Features Section */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.0, duration: 0.6 }}
          className="bg-gradient-to-br from-gray-50 to-gray-100 rounded-2xl p-8 mb-8 border border-gray-200"
        >
          <div className="flex items-center gap-3 mb-6">
            <TrendingUp className="w-6 h-6 text-blue-600" />
            <h3 className="text-2xl font-bold text-gray-900">Valuation Features</h3>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="flex items-center gap-3">
              <div className="w-6 h-6 bg-green-500 rounded-full flex items-center justify-center">
                <span className="text-white text-xs">✓</span>
              </div>
              <span className="text-gray-700 font-medium">AI-Powered Analysis</span>
            </div>
            <div className="flex items-center gap-3">
              <div className="w-6 h-6 bg-green-500 rounded-full flex items-center justify-center">
                <span className="text-white text-xs">✓</span>
              </div>
              <span className="text-gray-700 font-medium">Market Data Driven</span>
            </div>
            <div className="flex items-center gap-3">
              <div className="w-6 h-6 bg-green-500 rounded-full flex items-center justify-center">
                <span className="text-white text-xs">✓</span>
              </div>
              <span className="text-gray-700 font-medium">Professional Grade</span>
            </div>
          </div>
        </motion.div>

        {/* Disclaimer */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.2, duration: 0.6 }}
          className="text-center mb-8"
        >
          <div className="bg-gradient-to-r from-amber-50 to-orange-50 rounded-xl p-4 border border-amber-200">
            <div className="flex items-center justify-center gap-2 text-amber-800 text-sm">
              <span>This valuation is based on comprehensive market analysis and AI algorithms. Actual market prices may vary based on specific property conditions and market fluctuations.</span>
            </div>
          </div>
        </motion.div>

        {/* Action Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.4, duration: 0.6 }}
          className="flex flex-col sm:flex-row gap-4"
        >
          <motion.button
            onClick={onReset}
            className="flex-1 btn-primary flex items-center justify-center gap-3 py-5 text-lg"
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
          >
            <RefreshCw className="w-6 h-6" />
            <span>New Valuation</span>
          </motion.button>
          
          <motion.button
            onClick={handlePrint}
            className="btn-secondary flex items-center justify-center gap-3 py-5 px-8 text-lg"
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
          >
            <Printer className="w-6 h-6" />
            <span>Download Report</span>
          </motion.button>
        </motion.div>
      </div>
    </motion.div>
  );
};
