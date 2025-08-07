# Railway Deployment Guide

## Quick Deploy Steps

1. **Go to [railway.app](https://railway.app)** and create an account
2. **Install Railway CLI** (optional but recommended):
   ```bash
   npm install -g @railway/cli
   ```
3. **Login to Railway**:
   ```bash
   railway login
   ```
4. **Deploy your project**:
   ```bash
   railway up
   ```

## Alternative: Web Dashboard Deployment

1. **Go to [railway.app](https://railway.app)**
2. **Click "New Project"**
3. **Select "Deploy from GitHub repo"**
4. **Choose your repository**
5. **Railway will automatically detect it's a Python project**
6. **Set the root directory to `backend`**
7. **Deploy!**

## Configuration Details

Your `railway.json` is already configured with:
- **Start Command**: `python simple_backend.py`
- **Health Check**: `/api/health`
- **Auto-restart**: On failure
- **Builder**: Nixpacks (automatic Python detection)

## Environment Variables

Railway will automatically set:
- `PORT` - Railway assigns this automatically
- `RAILWAY_STATIC_URL` - For static files (if needed)

## After Deployment

1. **Get your Railway URL** from the dashboard
2. **Test your backend**: `https://your-app-name.railway.app/api/health`
3. **Update your Vercel frontend**:
   - Go to Vercel dashboard → Settings → Environment Variables
   - Set `VITE_BACKEND_URL` = `https://your-app-name.railway.app`
4. **Redeploy your frontend** on Vercel

## Railway CLI Commands

```bash
# Deploy to Railway
railway up

# View logs
railway logs

# Open in browser
railway open

# Check status
railway status
```

## Advantages of Railway

- ✅ Automatic Python detection
- ✅ Built-in health checks
- ✅ Auto-restart on failure
- ✅ Easy environment variable management
- ✅ Good free tier
- ✅ Fast deployments

## Troubleshooting

- If deployment fails, check Railway logs
- Make sure all files are in the `backend` directory
- Verify `requirements.txt` has all dependencies
- Check that `simple_backend.py` is the main file
