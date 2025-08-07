# 🏠 Property Price Estimator

A professional AI-powered property price estimation tool with a modern React frontend and Python Flask backend.

## 📁 Project Structure

```
estimator/
├── backend/                    # Python Flask API
│   ├── simple_backend.py      # Main Flask application
│   ├── backend-requirements.txt # Python dependencies
│   ├── real_price_model.pkl   # Trained ML model
│   ├── property_basics.json   # Location data
│   ├── property_characteristics.json # Property features
│   ├── railway.json          # Railway deployment config
│   └── Procfile              # Railway Procfile
│
├── frontend/                   # React + Vite application
│   ├── src/                   # React source code
│   ├── package.json           # Node.js dependencies
│   ├── vercel.json           # Vercel deployment config
│   └── ...                   # Other frontend files
│
├── DEPLOYMENT_GUIDE.md        # Complete deployment instructions
├── start-local.ps1           # Local development script
└── README.md                 # This file
```

## 🚀 Quick Start

### Option 1: Use the Start Script (Windows)
```powershell
.\start-local.ps1
```

### Option 2: Manual Start

**Backend:**
```bash
cd backend
python simple_backend.py
```

**Frontend (new terminal):**
```bash
cd frontend
npm install
npm run dev
```

## 🌐 Access Points

- **Frontend**: http://localhost:3000
- **Backend API**: http://localhost:5000
- **Health Check**: http://localhost:5000/api/health

## 🎯 Features

### Frontend
- ✅ Modern React + TypeScript + Vite
- ✅ Professional Tailwind CSS design
- ✅ Smooth Framer Motion animations
- ✅ Location dropdown (from data)
- ✅ Free-form number inputs (no restrictions)
- ✅ Mobile responsive
- ✅ Real-time price predictions

### Backend
- ✅ Flask REST API
- ✅ Pre-trained ML model (`real_price_model.pkl`)
- ✅ CORS enabled for frontend
- ✅ Health check endpoint
- ✅ Error handling and fallback predictions

## 🚀 Deployment

### Recommended: Railway + Vercel
- **Backend**: Deploy to Railway (excellent Python support)
- **Frontend**: Deploy to Vercel (perfect for React)

See [DEPLOYMENT_GUIDE.md](./DEPLOYMENT_GUIDE.md) for detailed instructions.

### Alternative: Render + Vercel
- **Backend**: Deploy to Render (good free tier)
- **Frontend**: Deploy to Vercel

## 🔧 API Endpoints

- `POST /api/predict` - Get price prediction
- `GET /api/locations` - Get available locations
- `GET /api/health` - Health check

## 📊 Model Information

- **Model**: `real_price_model.pkl`
- **Type**: Scikit-learn pipeline with Linear Regression
- **Features**: Location, bedrooms, bathrooms, area
- **Training Data**: Based on `property_basics.json` and `property_characteristics.json`

## 🛠️ Development

### Prerequisites
- Python 3.8+
- Node.js 16+
- npm or yarn

### Backend Development
```bash
cd backend
pip install -r backend-requirements.txt
python simple_backend.py
```

### Frontend Development
```bash
cd frontend
npm install
npm run dev
```

### Environment Variables
Create `.env` in frontend folder:
```env
VITE_BACKEND_URL=http://localhost:5000
```

## 📝 Notes

- ✅ Amenities functionality removed as requested
- ✅ No input restrictions on numbers
- ✅ Location dropdown with predefined cities
- ✅ Professional, premium-quality UI
- ✅ Ready for production deployment

## 🚨 Troubleshooting

### Backend Issues
- Check if all dependencies are installed
- Verify `real_price_model.pkl` exists
- Check port 5000 is available

### Frontend Issues
- Verify `VITE_BACKEND_URL` is set correctly
- Check if backend is running
- Ensure all npm dependencies are installed

### Connection Issues
- Test backend health endpoint
- Check browser console for CORS errors
- Verify URLs are correct

## 📄 License

This project is for educational and demonstration purposes.
