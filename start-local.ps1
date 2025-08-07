# Start Local Development Script
Write-Host "🚀 Starting Property Price Estimator..." -ForegroundColor Green

# Start Backend
Write-Host "🔧 Starting Backend..." -ForegroundColor Yellow
Start-Process powershell -ArgumentList "-NoExit", "-Command", "cd backend; python simple_backend.py"

# Wait a moment for backend to start
Start-Sleep -Seconds 3

# Start Frontend
Write-Host "🌐 Starting Frontend..." -ForegroundColor Yellow
Start-Process powershell -ArgumentList "-NoExit", "-Command", "cd frontend; npm run dev"

Write-Host "✅ Both services started!" -ForegroundColor Green
Write-Host "📱 Frontend: http://localhost:3000" -ForegroundColor Cyan
Write-Host "🔧 Backend: http://localhost:5000" -ForegroundColor Cyan
Write-Host "🏥 Health Check: http://localhost:5000/api/health" -ForegroundColor Cyan
Write-Host "" -ForegroundColor White
Write-Host "💡 Tip: Use PowerShell syntax: cd backend; python simple_backend.py" -ForegroundColor Yellow
