# ============================================
# Quick Setup & Run Script for Full Stack
# SAYCON React Frontend + IT15 Laravel Backend
# PowerShell Version
# ============================================

Write-Host ""
Write-Host "============================================" -ForegroundColor Cyan
Write-Host " SAYCON Enrollment System - Full Stack Setup" -ForegroundColor Cyan
Write-Host "============================================" -ForegroundColor Cyan
Write-Host ""

# Get paths
$DOWNLOADS = "$env:USERPROFILE\Downloads"
$BACKEND_DIR = "$DOWNLOADS\it15_enrollment_system"
$FRONTEND_DIR = "$DOWNLOADS\SAYCON-react-app"

# ============================================
# 1. Setup Backend
# ============================================
Write-Host "[1/5] Setting up Backend (Laravel)..." -ForegroundColor Yellow
Write-Host ""

Push-Location $BACKEND_DIR

if (Test-Path "composer.json") {
    Write-Host "✓ composer.json found" -ForegroundColor Green
} else {
    Write-Host "✗ composer.json NOT found" -ForegroundColor Red
    Write-Host "Please ensure backend is in: $BACKEND_DIR"
    Pop-Location
    exit 1
}

Write-Host "Installing PHP dependencies..."
composer install

Write-Host ""
Write-Host "Creating .env file..."
if (-not (Test-Path ".env")) {
    Copy-Item ".env.example" ".env"
    Write-Host "✓ .env created" -ForegroundColor Green
} else {
    Write-Host "✓ .env already exists" -ForegroundColor Green
}

Write-Host ""
Write-Host "Generating app key..."
php artisan key:generate

Write-Host ""
Write-Host "Running database migrations..."
php artisan migrate --force

Write-Host ""
Write-Host "✓ Backend setup complete!" -ForegroundColor Green

# ============================================
# 2. Prepare Frontend
# ============================================
Write-Host ""
Write-Host "[2/5] Preparing Frontend (React)..." -ForegroundColor Yellow
Write-Host ""

Pop-Location
Push-Location $FRONTEND_DIR

if (Test-Path "package.json") {
    Write-Host "✓ package.json found" -ForegroundColor Green
} else {
    Write-Host "✗ package.json NOT found" -ForegroundColor Red
    Write-Host "Please ensure frontend is in: $FRONTEND_DIR"
    Pop-Location
    exit 1
}

if (Test-Path ".env.local") {
    Write-Host "✓ .env.local found" -ForegroundColor Green
    Write-Host "Configuration:" -ForegroundColor Cyan
    Get-Content ".env.local" | Select-String "VITE_API_BASE_URL"
} else {
    Write-Host "ℹ .env.local will be created/verified during setup" -ForegroundColor Yellow
}

# ============================================
# 3. Install Frontend Dependencies
# ============================================
Write-Host ""
Write-Host "[3/5] Installing npm dependencies..." -ForegroundColor Yellow
Write-Host "This may take a moment..."
Write-Host ""

npm install

# ============================================
# 4. Start Backend
# ============================================
Write-Host ""
Write-Host "[4/5] Starting Backend Server..." -ForegroundColor Yellow
Write-Host ""
Write-Host "Launching Laravel backend in new PowerShell window..." -ForegroundColor Cyan

Pop-Location
$backendScript = @"
Set-Location "$BACKEND_DIR"
Write-Host ""
Write-Host "=========================================="
Write-Host " Laravel Backend Server" -ForegroundColor Green
Write-Host "=========================================="
Write-Host ""
Write-Host "Starting on http://localhost:8000" -ForegroundColor Green
Write-Host "Press Ctrl+C to stop"
Write-Host ""
php artisan serve --port=8000
"@

Start-Process powershell -ArgumentList "-NoExit", "-Command", $backendScript

Start-Sleep -Seconds 3

# ============================================
# 5. Start Frontend
# ============================================
Write-Host ""
Write-Host "[5/5] Starting Frontend Server..." -ForegroundColor Yellow
Write-Host ""
Write-Host "Launching React frontend in new PowerShell window..." -ForegroundColor Cyan

Push-Location $FRONTEND_DIR

$frontendScript = @"
Set-Location "$FRONTEND_DIR"
Write-Host ""
Write-Host "=========================================="
Write-Host " React Frontend Development Server" -ForegroundColor Green
Write-Host "=========================================="
Write-Host ""
Write-Host "Starting on http://localhost:5173" -ForegroundColor Green
Write-Host "Press Ctrl+C to stop"
Write-Host ""
npm run dev
"@

Start-Process powershell -ArgumentList "-NoExit", "-Command", $frontendScript

# ============================================
# Done!
# ============================================
Pop-Location

Write-Host ""
Write-Host "============================================" -ForegroundColor Cyan
Write-Host " ✓ Setup Complete!" -ForegroundColor Green
Write-Host "============================================" -ForegroundColor Cyan
Write-Host ""
Write-Host "Your servers are starting in new windows..." -ForegroundColor Yellow
Write-Host ""
Write-Host "BACKEND:  http://localhost:8000" -ForegroundColor Cyan
Write-Host "FRONTEND: http://localhost:5173" -ForegroundColor Cyan
Write-Host ""
Write-Host "API Base: http://localhost:8000/api" -ForegroundColor Cyan
Write-Host ""
Write-Host "[Next Steps]" -ForegroundColor Yellow
Write-Host "1. Wait 5-10 seconds for both servers to fully start"
Write-Host "2. Open your browser and go to: http://localhost:5173"
Write-Host "3. Check browser console (F12) for any errors"
Write-Host "4. Check backend terminal for any issues"
Write-Host ""
Write-Host "[To Stop]" -ForegroundColor Yellow
Write-Host "- Press Ctrl+C in each terminal window to stop the servers"
Write-Host ""

Read-Host "Press Enter to exit"
