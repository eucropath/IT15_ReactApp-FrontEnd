# Quick Start Guide - Full Stack Setup (5 minutes)

## Step 1: Prepare Backend (1 minute)

```bash
# Open PowerShell in the backend folder
cd C:\Users\ACER\Downloads\it15_enrollment_system

# Install dependencies (if first time)
composer install

# Set up database
php artisan migrate:fresh --seed

# Start the server
php artisan serve
```

**Expected Output:**
```
INFO  Server running on [http://127.0.0.1:8000]
```

---

## Step 2: Prepare Frontend (1 minute)

```bash
# Open new PowerShell window
cd C:\Users\ACER\Downloads\SAYCON-react-app

# Install dependencies (if first time)
npm install

# Start the dev server
npm run dev
```

**Expected Output:**
```
  VITE v7.3.1  ready in XXX ms

  ➜  Local:   http://localhost:5173/
```

---

## Step 3: Test the Integration

1. **Open Frontend:** http://localhost:5173
2. **Login/Register** with credentials
3. **Test Features:**
   - View students/courses
   - Create, edit, delete records
   - Enroll students
   - Manage school days

---

## Available Test Accounts

### Demo Login Credentials
```
Username: demo
Password: demo123
```

### Or Create New Account
- Go to Register page
- Fill in username, email, password
- Account will be created in the system

---

## API Endpoints Summary

```
Backend: http://localhost:8000
API Base: http://localhost:8000/api

Public:
  POST /auth/login         - Login
  POST /auth/register      - Register

Protected (with token):
  GET  /students           - List students
  POST /students           - Add student
  GET  /courses            - List courses
  POST /courses            - Add course
  POST /enrollments        - Enroll student
  GET  /school-days        - List school days
  POST /school-days        - Add school day
```

---

## Quick Troubleshooting

| Issue | Solution |
|-------|----------|
| Port 8000 in use | `php artisan serve --port=8001` |
| Port 5173 in use | `npm run dev -- --port 5174` |
| Database error | Run `php artisan migrate:fresh --seed` |
| Dependencies missing | Run `composer install` and `npm install` |
| CORS errors | Already configured ✓ |
| Token errors | Clear localStorage and login again |

---

## Stopping the Servers

- **Backend:** Press `Ctrl+C` in backend terminal
- **Frontend:** Press `Ctrl+C` in frontend terminal

---

## Next: For Full Details

See `FULL_STACK_INTEGRATION_GUIDE.md` for:
- Complete API reference
- Data models
- All endpoints
- Advanced troubleshooting

---

**Ready to develop!** 🚀
