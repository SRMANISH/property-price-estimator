import { PredictionRequest, PredictionResponse, ApiError } from '../types';

const BACKEND_URL = import.meta.env.VITE_BACKEND_URL || 'http://localhost:5000';

export class ApiService {
  static async predictPrice(data: PredictionRequest): Promise<PredictionResponse> {
    try {
      const response = await fetch(`${BACKEND_URL}/api/predict`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(data),
      });

      if (!response.ok) {
        const errorData: ApiError = await response.json();
        throw new Error(errorData.error || 'Failed to predict price');
      }

      return await response.json();
    } catch (error) {
      console.error('API Error:', error);
      throw error;
    }
  }

  static async getLocations(): Promise<string[]> {
    try {
      const response = await fetch(`${BACKEND_URL}/api/locations`);
      
      if (!response.ok) {
        throw new Error('Failed to fetch locations');
      }

      const data = await response.json();
      return data.locations || [];
    } catch (error) {
      console.error('API Error:', error);
      throw error;
    }
  }

  static async healthCheck(): Promise<{ status: string; model_loaded: boolean }> {
    try {
      const response = await fetch(`${BACKEND_URL}/api/health`);
      
      if (!response.ok) {
        throw new Error('Backend health check failed');
      }

      return await response.json();
    } catch (error) {
      console.error('Health check error:', error);
      throw error;
    }
  }
}
