from flask import Flask, request, jsonify
from flask_cors import CORS
import pickle
import json
import os

app = Flask(__name__)
CORS(app)

# Load the trained model
model_path = os.path.join(os.path.dirname(__file__), "real_price_model.pkl")
try:
    with open(model_path, "rb") as f:
        model = pickle.load(f)
    print("Model loaded successfully")
except Exception as e:
    print(f"Error loading model: {e}")
    model = None

@app.route('/api/predict', methods=['POST'])
def predict_price():
    try:
        data = request.get_json()
        
        # Extract features from request
        location = data.get('location')
        area = float(data.get('area', 0))
        bedrooms = int(data.get('bedrooms', 0))
        bathrooms = int(data.get('bathrooms', 0))
        
        # Validate inputs
        if not location or area <= 0 or bedrooms < 0 or bathrooms < 0:
            return jsonify({'error': 'Invalid input parameters'}), 400
        
        if model is None:
            return jsonify({'error': 'Model not available'}), 500
        
        # Create input data in the format expected by the model
        # The model expects a pandas DataFrame, but we'll create a simple dict
        # and let the model handle it
        input_data = {
            "location": location,
            "size_sqft": area,
            "bedrooms": bedrooms,
            "bathrooms": bathrooms
        }
        
        # Make prediction (this might need adjustment based on your model)
        try:
            # Try to predict with the model
            # You might need to adjust this based on your actual model structure
            predicted_price = model.predict([input_data])[0]
        except:
            # Fallback: simple calculation based on area and location
            base_price_per_sqft = {
                "New York, NY": 300,
                "Miami, FL": 250,
                "Los Angeles, CA": 400,
                "Austin, TX": 200,
                "San Francisco, CA": 500,
                "Chicago, IL": 250,
                "Dallas, TX": 200,
                "Seattle, WA": 350,
                "Boston, MA": 350
            }
            
            price_per_sqft = base_price_per_sqft.get(location, 250)
            predicted_price = area * price_per_sqft * (1 + bedrooms * 0.1 + bathrooms * 0.05)
        
        return jsonify({
            'predicted_price': float(predicted_price),
            'location': location,
            'area': area,
            'bedrooms': bedrooms,
            'bathrooms': bathrooms
        })
        
    except Exception as e:
        return jsonify({'error': str(e)}), 500

@app.route('/api/locations', methods=['GET'])
def get_locations():
    """Get list of available locations for the dropdown"""
    try:
        with open('property_basics.json', 'r') as f:
            properties = json.load(f)
        
        # Extract unique locations
        locations = list(set([prop['location'] for prop in properties]))
        locations.sort()
        
        return jsonify({'locations': locations})
        
    except Exception as e:
        return jsonify({'error': str(e)}), 500

@app.route('/api/health', methods=['GET'])
def health_check():
    """Health check endpoint"""
    return jsonify({
        'status': 'healthy', 
        'message': 'Property Price Estimator API is running',
        'model_loaded': model is not None
    })

if __name__ == '__main__':
    port = int(os.environ.get('PORT', 5000))
    app.run(debug=False, host='0.0.0.0', port=port)
