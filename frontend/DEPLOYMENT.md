# Deployment Guide

## Frontend Deployment (Vercel)

### 1. Prepare for Deployment
1. Ensure all dependencies are installed: `npm install`
2. Create a `.env` file with your backend URL:
   ```env
   VITE_BACKEND_URL=https://your-backend-url.onrender.com
   ```

### 2. Deploy to Vercel
1. Push your code to GitHub
2. Connect your repository to Vercel
3. Set environment variables in Vercel dashboard:
   - `VITE_BACKEND_URL`: Your Render backend URL
4. Deploy automatically

### 3. Vercel Configuration
- Framework Preset: Vite
- Build Command: `npm run build`
- Output Directory: `dist`
- Install Command: `npm install`

## Backend Deployment (Render)

### 1. Prepare Backend Files
Create a `requirements.txt` for the backend:
```
Flask==2.3.3
Flask-CORS==4.0.0
scikit-learn==1.2.2
numpy==1.23.5
```

### 2. Deploy to Render
1. Create a new Web Service on Render
2. Connect your GitHub repository
3. Configure the service:
   - Build Command: `pip install -r requirements.txt`
   - Start Command: `python simple_backend.py`
   - Environment: Python 3.8+

### 3. Environment Variables
Set these in Render dashboard:
- `PORT`: 5000 (or let Render assign)
- `FLASK_ENV`: production

## Testing the Deployment

### 1. Test Backend
```bash
curl https://your-backend-url.onrender.com/api/health
```

### 2. Test Frontend
1. Visit your Vercel URL
2. Fill out the property form
3. Submit and verify the API call works

## Troubleshooting

### Common Issues
1. **CORS Errors**: Ensure Flask-CORS is properly configured
2. **Model Loading**: Check if the .pkl file is included in deployment
3. **Environment Variables**: Verify VITE_BACKEND_URL is set correctly

### Debug Steps
1. Check Render logs for backend errors
2. Check Vercel logs for frontend build issues
3. Test API endpoints directly
4. Verify environment variables are set correctly
