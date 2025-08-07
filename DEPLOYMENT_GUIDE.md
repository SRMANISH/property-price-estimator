# 🚀 Deployment Guide: Railway (Backend) + Vercel (Frontend)

## 📁 Project Structure
```
estimator/
├── backend/          # Railway deployment
│   ├── simple_backend.py
│   ├── backend-requirements.txt
│   ├── real_price_model.pkl
│   ├── railway.json
│   └── Procfile
└── frontend/         # Vercel deployment
    ├── src/
    ├── package.json
    ├── vercel.json
    └── ...
```

## 🔧 Backend Deployment (Railway)

### Step 1: Prepare Backend
```bash
cd backend
```

### Step 2: Deploy to Railway
1. **Install Railway CLI:**
   ```bash
   npm install -g @railway/cli
   ```

2. **Login to Railway:**
   ```bash
   railway login
   ```

3. **Initialize Railway project:**
   ```bash
   railway init
   ```

4. **Deploy:**
   ```bash
   railway up
   ```

5. **Get your backend URL:**
   ```bash
   railway domain
   ```
   This will give you something like: `https://your-app-name.railway.app`

### Step 3: Set Environment Variables (if needed)
```bash
railway variables set CORS_ORIGIN=https://your-frontend-domain.vercel.app
```

## 🌐 Frontend Deployment (Vercel)

### Step 1: Prepare Frontend
```bash
cd frontend
```

### Step 2: Update Environment Variables
Create `.env.production` file:
```env
VITE_BACKEND_URL=https://your-railway-app.railway.app
```

### Step 3: Deploy to Vercel
1. **Install Vercel CLI:**
   ```bash
   npm install -g vercel
   ```

2. **Login to Vercel:**
   ```bash
   vercel login
   ```

3. **Deploy:**
   ```bash
   vercel --prod
   ```

4. **Set environment variable in Vercel dashboard:**
   - Go to your project settings
   - Add environment variable: `VITE_BACKEND_URL`
   - Value: `https://your-railway-app.railway.app`

## 🔄 Alternative: Render (Backend)

If you prefer Render over Railway:

### Step 1: Create render.yaml
```yaml
services:
  - type: web
    name: property-estimator-backend
    env: python
    buildCommand: pip install -r backend-requirements.txt
    startCommand: python simple_backend.py
    envVars:
      - key: PYTHON_VERSION
        value: 3.8
```

### Step 2: Deploy to Render
1. Connect your GitHub repository
2. Select the `backend` folder
3. Deploy

## 🛠️ Local Development

### Backend (Local)
```bash
cd backend
python simple_backend.py
```

### Frontend (Local)
```bash
cd frontend
npm install
npm run dev
```

### Environment Variables (Local)
Create `.env` in frontend folder:
```env
VITE_BACKEND_URL=http://localhost:5000
```

## 🔍 Testing Deployment

### Test Backend
```bash
curl https://your-railway-app.railway.app/api/health
```

### Test Frontend
Visit: `https://your-vercel-app.vercel.app`

## 📝 Important Notes

1. **CORS**: Backend is configured to accept requests from any origin
2. **Port**: Backend uses `PORT` environment variable (Railway sets this automatically)
3. **Model**: `real_price_model.pkl` is included in the backend deployment
4. **Environment Variables**: Frontend needs `VITE_BACKEND_URL` to connect to backend

## 🚨 Troubleshooting

### Backend Issues
- Check Railway logs: `railway logs`
- Verify model file is included in deployment
- Check if all dependencies are in `backend-requirements.txt`

### Frontend Issues
- Verify `VITE_BACKEND_URL` is set correctly
- Check Vercel build logs
- Ensure all dependencies are in `package.json`

### Connection Issues
- Test backend health endpoint
- Check CORS settings
- Verify URLs are correct (no trailing slashes)

## 💰 Cost Considerations

- **Railway**: Free tier available, then pay-as-you-go
- **Vercel**: Free tier available, then pay-as-you-go
- **Render**: Free tier available, then $7/month

## 🎯 Recommended Setup

1. **Railway** for backend (excellent Python support)
2. **Vercel** for frontend (perfect for React/Vite)
3. **Separate repositories** for cleaner deployment
4. **Environment variables** for configuration
