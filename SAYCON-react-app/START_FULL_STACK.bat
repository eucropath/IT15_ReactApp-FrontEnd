@echo off
REM ============================================
REM Quick Setup & Run Script for Full Stack
REM SAYCON React Frontend + IT15 Laravel Backend
REM ============================================

echo.
echo ============================================
echo  SAYCON Enrollment System - Full Stack Setup
echo ============================================
echo.

REM Get the Downloads folder path
set DOWNLOADS=%USERPROFILE%\Downloads

REM Backend directory
set BACKEND_DIR=%DOWNLOADS%\it15_enrollment_system

REM Frontend directory
set FRONTEND_DIR=%DOWNLOADS%\SAYCON-react-app

REM ============================================
REM 1. Setup Backend
REM ============================================
echo.
echo [1/5] Setting up Backend (Laravel)...
echo.

cd /d "%BACKEND_DIR%"

echo Checking for composer.json...
if exist composer.json (
    echo ✓ composer.json found
) else (
    echo ✗ composer.json NOT found
    echo Please ensure you're in the correct backend directory: %BACKEND_DIR%
    pause
    exit /b 1
)

echo Installing PHP dependencies...
composer install

echo.
echo Creating .env file...
if not exist .env (
    copy .env.example .env
    echo ✓ .env created
) else (
    echo ✓ .env already exists
)

echo.
echo Generating app key...
php artisan key:generate

echo.
echo Running database migrations...
php artisan migrate --force

echo.
echo Database setup complete!

REM ============================================
REM 2. Verify Frontend Setup
REM ============================================
echo.
echo [2/5] Preparing Frontend (React)...
echo.

cd /d "%FRONTEND_DIR%"

echo Checking for package.json...
if exist package.json (
    echo ✓ package.json found
) else (
    echo ✗ package.json NOT found
    echo Please ensure you're in the correct frontend directory: %FRONTEND_DIR%
    pause
    exit /b 1
)

echo Checking for .env.local...
if exist .env.local (
    echo ✓ .env.local found
    echo Configuration:
    findstr "VITE_API_BASE_URL" .env.local
) else (
    echo ! .env.local not found - it may be created during npm install
)

REM ============================================
REM 3. Install Frontend Dependencies
REM ============================================
echo.
echo [3/5] Installing npm dependencies...
echo This may take a moment...
npm install

REM ============================================
REM 4. Start Backend
REM ============================================
echo.
echo [4/5] Starting Backend Server...
echo.
echo Creating new terminal for Backend (Laravel)...
echo.

cd /d "%BACKEND_DIR%"

start cmd /k "echo. && echo ========================================== && echo Laravel Backend Server && echo ========================================== && echo. && echo Starting on http://localhost:8000 && echo Close this window to stop the server && echo. && php artisan serve --port=8000"

timeout /t 3 /nobreak

REM ============================================
REM 5. Start Frontend
REM ============================================
echo.
echo [5/5] Starting Frontend Server...
echo.
echo Creating new terminal for Frontend (React)...
echo.

cd /d "%FRONTEND_DIR%"

start cmd /k "echo. && echo ========================================== && echo React Frontend Development Server && echo ========================================== && echo. && echo Starting on http://localhost:5173 && echo Close this window to stop the server && echo. && npm run dev"

timeout /t 3 /nobreak

REM ============================================
REM Done!
REM ============================================
echo.
echo ============================================
echo  ✓ Setup Complete!
echo ============================================
echo.
echo Your servers should be starting in new windows...
echo.
echo BACKEND:  http://localhost:8000
echo FRONTEND: http://localhost:5173
echo.
echo API Base: http://localhost:8000/api
echo.
echo [Next Steps]
echo 1. Wait 5-10 seconds for both servers to fully start
echo 2. Open your browser and go to: http://localhost:5173
echo 3. Check browser console (F12) for any errors
echo 4. Check backend terminal for any issues
echo.
echo [To Stop]
echo - Close the terminal windows for backend and frontend
echo.
pause
