import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Home, Bed, Bath, Square, Send, Calculator } from 'lucide-react';
import { FormData } from '../types';
import { bedroomOptions, bathroomOptions, getSizeRange } from '../data/propertyData';
import { ApiService } from '../services/api';

interface PropertyFormProps {
  onSubmit: (data: FormData) => void;
  loading: boolean;
}

export const PropertyForm: React.FC<PropertyFormProps> = ({ onSubmit, loading }) => {
  const [formData, setFormData] = useState<FormData>({
    location: '',
    bedrooms: 0,
    bathrooms: 0,
    area: 0,
  });

  const [locations, setLocations] = useState<string[]>([]);
  const [locationsLoading, setLocationsLoading] = useState(true);
  const sizeRange = getSizeRange();

  // Fetch locations from backend on component mount
  useEffect(() => {
    const fetchLocations = async () => {
      try {
        const locationsData = await ApiService.getLocations();
        setLocations(locationsData);
      } catch (error) {
        console.error('Failed to fetch locations:', error);
        // Fallback locations if API fails
        setLocations(['New York, NY', 'Miami, FL', 'Los Angeles, CA', 'Austin, TX', 'San Francisco, CA']);
      } finally {
        setLocationsLoading(false);
      }
    };

    fetchLocations();
  }, []);

  const handleInputChange = (field: keyof FormData, value: string | number) => {
    setFormData(prev => ({
      ...prev,
      [field]: value
    }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (formData.location && formData.bedrooms > 0 && formData.bathrooms > 0 && formData.area > 0) {
      onSubmit(formData);
    }
  };

  const isFormValid = formData.location && formData.bedrooms > 0 && formData.bathrooms > 0 && formData.area > 0;

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
      className="w-full max-w-3xl mx-auto"
    >
      <div className="premium-card p-8 relative overflow-hidden">
        {/* Form Header */}
        <div className="text-center mb-8">
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="flex items-center justify-center gap-3 mb-4"
          >
            <Calculator className="w-6 h-6 text-blue-600" />
            <h3 className="text-2xl font-bold text-gray-900">Property Details</h3>
            <Calculator className="w-6 h-6 text-blue-600" />
          </motion.div>
          <p className="text-gray-600">Enter your property specifications for accurate valuation</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-8">
          {/* Location */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="space-y-3"
          >
            <label className="flex items-center gap-3 text-lg font-semibold text-gray-700">
              <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-blue-600 rounded-xl flex items-center justify-center">
                <Home className="w-5 h-5 text-white" />
              </div>
              Location
            </label>
            <select
              value={formData.location}
              onChange={(e) => handleInputChange('location', e.target.value)}
              className="input-field w-full"
              required
              disabled={locationsLoading}
            >
              <option value="">
                {locationsLoading ? 'Loading locations...' : 'Select a location'}
              </option>
              {locations.map((location) => (
                <option key={location} value={location}>
                  {location}
                </option>
              ))}
            </select>
          </motion.div>

          {/* Bedrooms and Bathrooms Row */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="grid grid-cols-1 md:grid-cols-2 gap-6"
          >
            <div className="space-y-3">
              <label className="flex items-center gap-3 text-lg font-semibold text-gray-700">
                <div className="w-10 h-10 bg-gradient-to-br from-purple-500 to-purple-600 rounded-xl flex items-center justify-center">
                  <Bed className="w-5 h-5 text-white" />
                </div>
                Bedrooms
              </label>
              <input
                type="number"
                value={formData.bedrooms || ''}
                onChange={(e) => handleInputChange('bedrooms', parseInt(e.target.value) || 0)}
                placeholder="Number of bedrooms"
                className="input-field w-full"
                required
              />
            </div>

            <div className="space-y-3">
              <label className="flex items-center gap-3 text-lg font-semibold text-gray-700">
                <div className="w-10 h-10 bg-gradient-to-br from-green-500 to-green-600 rounded-xl flex items-center justify-center">
                  <Bath className="w-5 h-5 text-white" />
                </div>
                Bathrooms
              </label>
              <input
                type="number"
                value={formData.bathrooms || ''}
                onChange={(e) => handleInputChange('bathrooms', parseInt(e.target.value) || 0)}
                placeholder="Number of bathrooms"
                className="input-field w-full"
                required
              />
            </div>
          </motion.div>

          {/* Area */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.5 }}
            className="space-y-3"
          >
            <label className="flex items-center gap-3 text-lg font-semibold text-gray-700">
              <div className="w-10 h-10 bg-gradient-to-br from-orange-500 to-orange-600 rounded-xl flex items-center justify-center">
                <Square className="w-5 h-5 text-white" />
              </div>
              Size (sq ft)
            </label>
            <input
              type="number"
              value={formData.area || ''}
              onChange={(e) => handleInputChange('area', parseInt(e.target.value) || 0)}
              placeholder="Enter size in square feet"
              className="input-field w-full"
              required
            />
          </motion.div>

          {/* Submit Button */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.6 }}
            className="pt-4"
          >
            <motion.button
              type="submit"
              disabled={!isFormValid || loading}
              className={`w-full flex items-center justify-center gap-3 py-5 px-8 rounded-xl font-bold text-lg ${
                !isFormValid || loading 
                  ? 'bg-gray-400 text-gray-600 cursor-not-allowed' 
                  : 'btn-primary'
              }`}
              whileHover={isFormValid && !loading ? { scale: 1.02 } : {}}
              whileTap={isFormValid && !loading ? { scale: 0.98 } : {}}
            >
              {loading ? (
                <>
                  <motion.div
                    animate={{ rotate: 360 }}
                    transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
                    className="w-6 h-6 border-3 border-white border-t-transparent rounded-full"
                  />
                  <span>Analyzing Market Data...</span>
                </>
              ) : (
                <>
                  <Send className="w-6 h-6" />
                  <span>Get Professional Valuation</span>
                </>
              )}
            </motion.button>
          </motion.div>
        </form>
      </div>
    </motion.div>
  );
};
