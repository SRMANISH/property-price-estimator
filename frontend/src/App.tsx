import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { PropertyForm } from './components/PropertyForm';
import { ResultCard } from './components/ResultCard';
import { ApiService } from './services/api';
import { FormData, PredictionResponse } from './types';
import { Sparkles, TrendingUp, Shield, Zap, Award } from 'lucide-react';

function App() {
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<PredictionResponse | null>(null);
  const [error, setError] = useState<string | null>(null);

  const handleFormSubmit = async (formData: FormData) => {
    setLoading(true);
    setError(null);
    
    try {
      const prediction = await ApiService.predictPrice(formData);
      setResult(prediction);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to estimate price');
    } finally {
      setLoading(false);
    }
  };

  const handleReset = () => {
    setResult(null);
    setError(null);
  };

  return (
    <div className="min-h-screen hero-gradient">
      {/* Header */}
      <header className="bg-white/80 backdrop-blur-sm shadow-sm border-b border-gray-200/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="text-center">
            <motion.div
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              className="flex items-center justify-center gap-3 mb-4"
            >
              <Award className="w-8 h-8 text-blue-600" />
              <h1 className="text-4xl md:text-5xl font-bold gradient-text">
                Property Price Estimator
              </h1>
              <Award className="w-8 h-8 text-blue-600" />
            </motion.div>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="text-xl text-gray-600 font-medium"
            >
              Professional Grade AI-Powered Real Estate Valuation
            </motion.p>
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8, delay: 0.4 }}
              className="flex items-center justify-center gap-4 mt-6"
            >
              <span className="inline-flex items-center px-3 py-1 rounded-full text-sm font-semibold bg-blue-100 text-blue-800">
                <Sparkles className="w-4 h-4 mr-1" />
                AI-Powered
              </span>
              <span className="inline-flex items-center px-3 py-1 rounded-full text-sm font-semibold bg-purple-100 text-purple-800">
                <TrendingUp className="w-4 h-4 mr-1" />
                Real-Time
              </span>
              <span className="inline-flex items-center px-3 py-1 rounded-full text-sm font-semibold bg-green-100 text-green-800">
                <Shield className="w-4 h-4 mr-1" />
                Accurate
              </span>
            </motion.div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <AnimatePresence mode="wait">
          {!result ? (
            <motion.div
              key="form"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.5 }}
            >
              {/* Hero Section */}
              <div className="text-center mb-16">
                <motion.h2
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.8, delay: 0.2 }}
                  className="text-5xl md:text-6xl font-bold text-gray-900 mb-6"
                >
                  Get Instant Property
                  <span className="block gradient-text">Valuations</span>
                </motion.h2>
                <motion.p
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.8, delay: 0.4 }}
                  className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed"
                >
                  Our advanced AI model analyzes comprehensive market data to provide 
                  <span className="text-blue-600 font-semibold"> accurate price estimates </span>
                  for your property with industry-leading precision.
                </motion.p>
              </div>

              {/* Error Display */}
              {error && (
                <motion.div
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="mb-8 p-6 bg-red-50 border border-red-200 rounded-2xl"
                >
                  <p className="text-red-800 font-medium">{error}</p>
                </motion.div>
              )}

              {/* Form */}
              <PropertyForm onSubmit={handleFormSubmit} loading={loading} />

              {/* Features Grid */}
              <motion.div
                initial={{ opacity: 0, y: 50 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.6 }}
                className="mt-20 grid grid-cols-1 md:grid-cols-3 gap-8"
              >
                <div className="feature-card text-center">
                  <div className="w-16 h-16 bg-gradient-to-br from-blue-500 to-blue-600 rounded-2xl flex items-center justify-center mx-auto mb-6">
                    <Zap className="w-8 h-8 text-white" />
                  </div>
                  <h3 className="text-xl font-bold text-gray-900 mb-3">Instant Results</h3>
                  <p className="text-gray-600">Get accurate price estimates in seconds with our lightning-fast AI engine</p>
                </div>
                
                <div className="feature-card text-center">
                  <div className="w-16 h-16 bg-gradient-to-br from-purple-500 to-purple-600 rounded-2xl flex items-center justify-center mx-auto mb-6">
                    <TrendingUp className="w-8 h-8 text-white" />
                  </div>
                  <h3 className="text-xl font-bold text-gray-900 mb-3">Market Intelligence</h3>
                  <p className="text-gray-600">Advanced machine learning algorithms trained on millions of property data points</p>
                </div>
                
                <div className="feature-card text-center">
                  <div className="w-16 h-16 bg-gradient-to-br from-green-500 to-green-600 rounded-2xl flex items-center justify-center mx-auto mb-6">
                    <Shield className="w-8 h-8 text-white" />
                  </div>
                  <h3 className="text-xl font-bold text-gray-900 mb-3">Professional Grade</h3>
                  <p className="text-gray-600">Trusted by real estate professionals and investors worldwide</p>
                </div>
              </motion.div>
            </motion.div>
          ) : (
            <motion.div
              key="result"
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              transition={{ duration: 0.5 }}
            >
              <ResultCard result={result} onReset={handleReset} />
            </motion.div>
          )}
        </AnimatePresence>
      </main>
    </div>
  );
}

export default App;
