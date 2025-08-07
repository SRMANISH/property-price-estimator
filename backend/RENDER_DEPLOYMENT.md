# Render Deployment Guide

## Quick Deploy Steps

1. **Go to Render.com** and create an account
2. **Create New Web Service**
3. **Connect your GitHub repository**
4. **Configure settings:**
   - Name: `property-estimator-backend`
   - Environment: `Python 3`
   - Build Command: `./build.sh`
   - Start Command: `python simple_backend.py`
   - Root Directory: `backend`
5. **Add Environment Variable:**
   - Key: `PORT`
   - Value: `10000`
6. **Deploy!**

## Important Notes

- Root Directory must be set to `backend` since your Flask app is in the backend folder
- Render will automatically assign a URL like: `https://your-app-name.onrender.com`
- The free tier has some limitations but is perfect for testing

## After Deployment

1. Test your backend: `https://your-app-name.onrender.com/api/health`
2. Update your Vercel frontend environment variable:
   - `VITE_BACKEND_URL` = `https://your-app-name.onrender.com`
3. Redeploy your frontend on Vercel

## Troubleshooting

- If build fails, check that all files are in the correct location
- Make sure `requirements.txt` and `build.sh` are in the backend directory
- Check Render logs for any Python import errors
