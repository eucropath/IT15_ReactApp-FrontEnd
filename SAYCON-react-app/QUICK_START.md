# Quick Start Guide - Frontend Backend Integration

## Quick Setup (5 minutes)

### Prerequisites
- MySQL Server running
- Node.js installed
- PHP 8.1+ installed

### Step 1: Start Backend (Terminal 1)
```bash
cd c:\Users\ACER\Downloads\it15_enrollment_system
php artisan serve
```
✅ Backend running at: `http://localhost:8000/api`

### Step 2: Start Frontend (Terminal 2)
```bash
cd c:\Users\ACER\Downloads\SAYCON-react-app
npm install    # Only first time
npm run dev
```
✅ Frontend running at: `http://localhost:5173`

## That's it! 🎉

### Test the Connection
1. Open `http://localhost:5173` in browser
2. Try to register/login using the auth forms
3. Check browser console (F12) for any errors

## Key Information

| Component | URL | Database |
|-----------|-----|----------|
| Frontend Vite | `http://localhost:5173` | - |
| Backend API | `http://localhost:8000/api` | MySQL: `it15_enrollment` |

## Configurations Already Done

✅ Frontend `.env` configured to point to backend
✅ CORS configured to accept frontend requests
✅ API service updated to properly handle Laravel responses
✅ Authentication tokens automatically managed

## Common Tasks

### View Logs
**Frontend**: Check browser console (F12)
**Backend**: Terminal output shows errors

### Reset Database
```bash
cd c:\Users\ACER\Downloads\it15_enrollment_system
php artisan migrate:fresh --seed
```

### Check API Endpoints
See [FRONTEND_BACKEND_INTEGRATION.md](./FRONTEND_BACKEND_INTEGRATION.md) for full API reference

## Issues?

1. **CORS Error**: Ensure backend is running on port 8000
2. **Cannot login**: Check MySQL is running with `it15_enrollment` database
3. **Cannot connect**: Restart both services

For detailed troubleshooting, see [FRONTEND_BACKEND_INTEGRATION.md](./FRONTEND_BACKEND_INTEGRATION.md)
