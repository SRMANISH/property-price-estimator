# Property Price Estimator Frontend

A professional, premium-quality React frontend for AI-powered property price estimation.

## 🚀 Quick Start

### Prerequisites
- Node.js (v16 or higher)
- npm or yarn
- Python backend running (see Backend Setup below)

### Frontend Setup

1. **Install dependencies:**
   ```bash
   cd property-estimator-frontend
   npm install
   ```

2. **Create environment file:**
   Create a `.env` file in the frontend directory:
   ```env
   VITE_BACKEND_URL=http://localhost:5000
   ```

3. **Start development server:**
   ```bash
   npm run dev
   ```

4. **Open in browser:**
   Navigate to `http://localhost:3000`

## 🔧 Backend Setup & Activation

### Option 1: Local Development

1. **Navigate to backend directory:**
   ```bash
   cd ..  # Go back to main project directory
   ```

2. **Install Python dependencies:**
   ```bash
   pip install -r backend-requirements.txt
   ```

3. **Start the Flask backend:**
   ```bash
   python simple_backend.py
   ```

4. **Verify backend is running:**
   - Backend should start on `http://localhost:5000`
   - You should see: "Model loaded successfully"
   - Test with: `curl http://localhost:5000/api/health`

### Option 2: Render Deployment

If your backend is deployed on Render:

1. **Update environment variable:**
   ```env
   VITE_BACKEND_URL=https://your-render-app.onrender.com
   ```

2. **Restart frontend:**
   ```bash
   npm run dev
   ```

## 📁 Project Structure

```
property-estimator-frontend/
├── src/
│   ├── components/
│   │   ├── PropertyForm.tsx    # Main form component
│   │   └── ResultCard.tsx      # Results display
│   ├── services/
│   │   └── api.ts             # API communication
│   ├── data/
│   │   └── propertyData.ts    # Data utilities
│   ├── types.ts               # TypeScript interfaces
│   ├── App.tsx                # Main app component
│   ├── main.tsx               # Entry point
│   └── index.css              # Global styles
├── property_basics.json       # Location data
├── property_characteristics.json # Property features
└── package.json
```

## 🎨 Features

- **Modern UI**: Clean, professional design with Tailwind CSS
- **Responsive**: Mobile-first responsive design
- **Animations**: Smooth transitions with Framer Motion
- **Type Safety**: Full TypeScript support
- **Real-time**: Instant price predictions
- **No Amenities**: Simplified form as requested

## 🔗 API Endpoints

The frontend connects to these backend endpoints:

- `POST /api/predict` - Get price prediction
- `GET /api/locations` - Get available locations
- `GET /api/health` - Health check

## 🚀 Deployment

### Vercel Deployment

1. **Build the project:**
   ```bash
   npm run build
   ```

2. **Deploy to Vercel:**
   - Connect your GitHub repository
   - Set environment variable: `VITE_BACKEND_URL`
   - Deploy

### Environment Variables

- `VITE_BACKEND_URL`: Backend API URL (default: http://localhost:5000)

## 🛠️ Troubleshooting

### Backend Connection Issues

1. **Check if backend is running:**
   ```bash
   curl http://localhost:5000/api/health
   ```

2. **Verify environment variable:**
   ```bash
   echo $VITE_BACKEND_URL
   ```

3. **Check CORS settings** in backend

### Common Issues

- **"Failed to fetch"**: Backend not running or wrong URL
- **"Model not available"**: Backend dependencies not installed
- **Port conflicts**: Change ports in `vite.config.ts` or `simple_backend.py`

## 📝 Notes

- Amenities functionality has been removed as requested
- Uses `real_price_model.pkl` for predictions
- Backend includes fallback calculation if model fails to load
- Frontend is optimized for Vercel deployment
- Backend is optimized for Render deployment
