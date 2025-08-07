export interface PropertyBasics {
  id: number;
  title: string;
  price: number;
  location: string;
}

export interface PropertyCharacteristics {
  id: number;
  bedrooms: number;
  bathrooms: number;
  size_sqft: number;
}

export interface PredictionRequest {
  location: string;
  bedrooms: number;
  bathrooms: number;
  area: number;
}

export interface PredictionResponse {
  predicted_price: number;
  location: string;
  area: number;
  bedrooms: number;
  bathrooms: number;
}

export interface FormData {
  location: string;
  bedrooms: number;
  bathrooms: number;
  area: number;
}

export interface ApiError {
  error: string;
}
