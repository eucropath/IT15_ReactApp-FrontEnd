# SAYCON Frontend + IT15 Enrollment System Backend Integration Guide

## 📋 Overview

This document provides step-by-step instructions to connect the SAYCON React frontend to the IT15 Enrollment System Laravel backend using RESTful APIs.

---

## 🚀 Quick Start

### Prerequisites
- **Node.js** v18+ (for frontend)
- **PHP** 8.0+ (for backend)
- **Composer** (Laravel package manager)
- **MySQL** 8.0+
- **npm** or **yarn** (for Node.js)

---

## ⚙️ Backend Setup (IT15 Enrollment System)

### Step 1: Start the Laravel Backend Server

```bash
cd c:\Users\ACER\Downloads\SAYCON_IT15_ENROLLMENT_SYSTEM

# Install dependencies (if not already done)
composer install

# Set up environment
copy .env.example .env

# Generate app key
php artisan key:generate

# Run migrations
php artisan migrate

# Seed database (optional)
php artisan db:seed

# Start server
php artisan serve
```

**Expected Output:**
```
Laravel development server started on http://127.0.0.1:8000
```

✅ Backend is now running at: `http://localhost:8000`

---

## 🎨 Frontend Setup (SAYCON React App)

### Step 1: Configure Environment

```bash
cd c:\Users\ACER\Downloads\SAYCON-react-app

# Create .env.local file with backend URL
echo VITE_API_BASE_URL=http://localhost:8000/api > .env.local
```

### Step 2: Install Dependencies

```bash
npm install
```

### Step 3: Start Development Server

```bash
npm run dev
```

**Expected Output:**
```
VITE v4.x.x build 0.00s ready in XXms
➜  Local: http://localhost:5173/
```

✅ Frontend is now running at: `http://localhost:5173`

---

## 🔌 API Integration

### Authentication Flow

#### 1. Register New User

**Request:**
```bash
curl -X POST http://localhost:8000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{
    "name": "John Doe",
    "email": "john@example.com",
    "password": "Password123",
    "password_confirmation": "Password123"
  }'
```

**Response:**
```json
{
  "success": true,
  "message": "User registered successfully",
  "data": {
    "user": {
      "id": 1,
      "name": "John Doe",
      "email": "john@example.com"
    },
    "token": "1|yJcfyAEqo5xNwWfdr5bXPR2..."
  }
}
```

#### 2. Login

The frontend React app automatically handles login. Users enter credentials in the login form, and the app stores the token in localStorage.

```javascript
// Frontend code (api.js)
const login = async (email, password) => {
  const data = await apiRequest('/auth/login', {
    method: 'POST',
    body: { email, password },
  });
  
  localStorage.setItem('auth_token', data.token);
  localStorage.setItem('auth_user', JSON.stringify(data.user));
  return data;
};
```

#### 3. Using Bearer Token

All authenticated requests include the token:

```
Authorization: Bearer {token}
```

---

## 📚 Available API Endpoints

### Authentication (No token required)
```
POST   /api/auth/register    - Register new user
POST   /api/auth/login       - Login user
```

### Students (Token required)
```
GET    /api/students         - Get all students
POST   /api/students         - Create student
GET    /api/students/{id}    - Get student details
PUT    /api/students/{id}    - Update student
DELETE /api/students/{id}    - Delete student
GET    /api/students/{id}/courses     - Get student's courses
GET    /api/students/{id}/enrollments - Get student's enrollments
```

### Courses (Token required)
```
GET    /api/courses         - Get all courses
POST   /api/courses         - Create course
GET    /api/courses/{id}    - Get course details
PUT    /api/courses/{id}    - Update course
DELETE /api/courses/{id}    - Delete course
GET    /api/courses/{id}/students     - Get course's students
GET    /api/courses/{id}/enrollments  - Get course's enrollments
```

### Enrollments (Token required)
```
GET    /api/enrollments      - Get all enrollments
POST   /api/enrollments      - Create enrollment
GET    /api/enrollments/{id} - Get enrollment details
PUT    /api/enrollments/{id} - Update enrollment
DELETE /api/enrollments/{id} - Delete enrollment
```

---

## 🧪 Testing the Integration

### Test 1: Register a New User

```bash
curl -X POST http://localhost:8000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{
    "name": "Test User",
    "email": "test@example.com",
    "password": "TestPass123",
    "password_confirmation": "TestPass123"
  }'
```

✅ You should receive a token and user data.

### Test 2: Login and Get Token

```bash
curl -X POST http://localhost:8000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{
    "email": "test@example.com",
    "password": "TestPass123"
  }'
```

✅ Copy the token from the response.

### Test 3: Access Protected Resources

```bash
curl -X GET http://localhost:8000/api/students \
  -H "Authorization: Bearer YOUR_TOKEN_HERE"
```

✅ You should get a list of students.

### Test 4: Frontend Login

1. Open `http://localhost:5173/` in browser
2. Go to Login page
3. Register new account or login with test credentials
4. Navigate to Dashboard
5. Click on "Students", "Programs", or "Courses" tabs
6. Data should now come from the Laravel backend! ✅

---

## 🔧 Frontend Code Changes (Already Configured)

The frontend `api.js` is already configured to work with the backend:

### Environment Variable
```javascript
const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:8000/api';
```

### API Request Helper
```javascript
const apiRequest = async (endpoint, options = {}) => {
  const url = `${API_BASE_URL}${endpoint}`;
  const token = localStorage.getItem('auth_token');

  const config = {
    method: options.method || 'GET',
    headers: {
      'Content-Type': 'application/json',
      ...(token && { Authorization: `Bearer ${token}` }),
      ...options.headers,
    },
    body: options.body ? JSON.stringify(options.body) : undefined,
  };

  const response = await fetch(url, config);
  
  if (!response.ok) {
    if (response.status === 401) {
      localStorage.removeItem('auth_token');
      window.location.href = '/login';
    }
    throw new Error('API Error');
  }

  return await response.json();
};
```

---

## ⚠️ CORS Configuration (If Needed)

If you get CORS errors, ensure the Laravel backend has CORS enabled.

**File: `config/cors.php`**
```php
'allowed_origins' => ['http://localhost:5173'],
'supports_credentials' => true,
```

---

## 🐛 Troubleshooting

### Issue: "Cannot connect to backend"

**Solution:**
1. Verify backend is running: `php artisan serve`
2. Check `.env.local` has correct URL: `VITE_API_BASE_URL=http://localhost:8000/api`
3. Restart frontend: `npm run dev`

### Issue: "CORS Error"

**Solution:**
1. Install CORS package: `composer require fruitcake/laravel-cors`
2. Add to `config/cors.php`: `'allowed_origins' => ['http://localhost:5173']`
3. Restart backend server

### Issue: "401 Unauthorized"

**Solution:**
1. Token might be expired - logout and login again
2. Check backend migrations: `php artisan migrate`
3. Verify Laravel Sanctum is installed and configured

### Issue: "Database Connection Error"

**Solution:**
1. Check MySQL is running
2. Update `.env` with correct DB credentials
3. Run: `php artisan migrate`

---

## 📊 Testing Checklist

- [ ] Backend Laravel server started successfully
- [ ] Frontend dev server running
- [ ] User can register new account
- [ ] User can login
- [ ] Dashboard displays data from backend
- [ ] Can create, read, update, delete students
- [ ] Can create, read, update, delete courses
- [ ] Can create, read, update, delete enrollments
- [ ] Token refresh works after expiration
- [ ] Logout clears token and redirects to login

---

## 📝 Additional Resources

- **Laravel Documentation**: https://laravel.com/docs
- **Laravel API Documentation**: https://laravel.com/docs/routing#api-resource-routes
- **React Documentation**: https://react.dev
- **Vite Documentation**: https://vitejs.dev

---

## 🎯 Next Steps

1. ✅ Backend running on Port 8000
2. ✅ Frontend running on Port 5173
3. ✅ API integration enabled
4. 📋 Customize API endpoints as needed
5. 📋 Add more features to backend (Grades, Attendance, etc.)
6. 📋 Deploy to production

---

**Integration Status**: ✅ **READY** - Frontend and Backend are successfully connected via RESTful API
