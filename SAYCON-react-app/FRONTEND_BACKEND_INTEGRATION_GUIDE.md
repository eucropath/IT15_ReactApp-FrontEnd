# SAYCON React Frontend - IT15 Enrollment Backend Integration Guide

## 📋 Overview

This guide explains how the **SAYCON-react-app** (React frontend) connects to the **it15_enrollment_system** (Laravel backend) using RESTful API.

---

## 🚀 Quick Start Setup

### Step 1: Start the Backend Server

```bash
cd c:\Users\ACER\Downloads\it15_enrollment_system

# Install PHP dependencies
composer install

# Create environment file if not exists
copy .env.example .env

# Generate application key
php artisan key:generate

# Run database migrations
php artisan migrate

# (Optional) Seed sample data
php artisan db:seed

# Start Laravel development server on port 8000
php artisan serve --port=8000
```

**Backend will run at:** `http://localhost:8000`  
**API Base URL:** `http://localhost:8000/api`

### Step 2: Configure React Frontend

The frontend `.env.local` already has the correct configuration:

```env
VITE_API_BASE_URL=http://localhost:8000/api
```

No changes needed! The frontend will automatically connect to the backend.

### Step 3: Start React Development Server

```bash
cd c:\Users\ACER\Downloads\SAYCON-react-app

npm install
npm run dev
```

**Frontend will run at:** `http://localhost:5173`

---

## 🔗 API Architecture

### Request Flow

```
React Component
    ↓
enrollmentAPI.js (API Client)
    ↓
Vite Proxy (/api → http://localhost:8000)
    ↓
Laravel Backend (API Routes)
    ↓
Database (MySQL/SQLite)
```

### API Client Locations

1. **Main API Client:** [src/services/enrollmentAPI.js](src/services/enrollmentAPI.js)
   - Students CRUD
   - Courses CRUD
   - Enrollments Management
   - Authentication

2. **Legacy API Service:** [src/services/api.js](src/services/api.js)
   - For other endpoints

---

## 📚 API Endpoints

### Base URL
```
http://localhost:8000/api
```

### Students

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/students` | Get all students |
| GET | `/students/:id` | Get student by ID |
| POST | `/students` | Create new student |
| PUT | `/students/:id` | Update student |
| DELETE | `/students/:id` | Delete student |

**Example - Create Student:**
```javascript
import { studentAPI } from '@/services/enrollmentAPI';

const newStudent = await studentAPI.create({
  student_number: '2024001',
  first_name: 'John',
  last_name: 'Doe',
  email: 'john.doe@example.com'
});
```

### Courses

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/courses` | Get all courses |
| GET | `/courses/:id` | Get course by ID |
| POST | `/courses` | Create new course |
| PUT | `/courses/:id` | Update course |
| DELETE | `/courses/:id` | Delete course |

**Example - Get Courses:**
```javascript
import { courseAPI } from '@/services/enrollmentAPI';

const courses = await courseAPI.getAll();
console.log(courses);
```

### Enrollments

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/enrollments` | Get all enrollments |
| POST | `/enrollments` | Create enrollment |
| DELETE | `/enrollments/:id` | Delete enrollment |

**Example - Enroll Student:**
```javascript
import { enrollmentAPI } from '@/services/enrollmentAPI';

const enrollment = await enrollmentAPI.enroll(
  studentId, 
  courseId
);
```

---

## 💻 React Component Examples

### 1. Display Students List

```jsx
import { useEffect, useState } from 'react';
import { studentAPI } from '@/services/enrollmentAPI';

export default function StudentList() {
  const [students, setStudents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchStudents = async () => {
      try {
        const data = await studentAPI.getAll();
        setStudents(data);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchStudents();
  }, []);

  if (loading) return <p>Loading students...</p>;
  if (error) return <p>Error: {error}</p>;

  return (
    <div>
      <h2>Students</h2>
      <table>
        <thead>
          <tr>
            <th>ID</th>
            <th>Student Number</th>
            <th>Name</th>
            <th>Email</th>
          </tr>
        </thead>
        <tbody>
          {students.map(student => (
            <tr key={student.id}>
              <td>{student.id}</td>
              <td>{student.student_number}</td>
              <td>{student.first_name} {student.last_name}</td>
              <td>{student.email}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
```

### 2. Enroll Student in Course

```jsx
import { useState } from 'react';
import { enrollmentAPI } from '@/services/enrollmentAPI';

export default function EnrollStudent({ studentId, courses }) {
  const [selectedCourse, setSelectedCourse] = useState('');
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState('');

  const handleEnroll = async () => {
    if (!selectedCourse) {
      setMessage('Please select a course');
      return;
    }

    setLoading(true);
    try {
      await enrollmentAPI.enroll(studentId, parseInt(selectedCourse));
      setMessage('✅ Student enrolled successfully!');
      setSelectedCourse('');
    } catch (error) {
      setMessage(`❌ Error: ${error.message}`);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div>
      <h3>Enroll Student</h3>
      <select 
        value={selectedCourse}
        onChange={(e) => setSelectedCourse(e.target.value)}
      >
        <option value="">Select a course</option>
        {courses.map(course => (
          <option key={course.id} value={course.id}>
            {course.course_code} - {course.course_name}
          </option>
        ))}
      </select>
      <button onClick={handleEnroll} disabled={loading}>
        {loading ? 'Enrolling...' : 'Enroll'}
      </button>
      {message && <p>{message}</p>}
    </div>
  );
}
```

### 3. Create Student Form

```jsx
import { useState } from 'react';
import { studentAPI } from '@/services/enrollmentAPI';

export default function CreateStudent({ onSuccess }) {
  const [formData, setFormData] = useState({
    student_number: '',
    first_name: '',
    last_name: '',
    email: ''
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    try {
      await studentAPI.create(formData);
      alert('Student created successfully!');
      onSuccess?.();
      setFormData({
        student_number: '',
        first_name: '',
        last_name: '',
        email: ''
      });
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit}>
      <h3>Create New Student</h3>
      {error && <p style={{ color: 'red' }}>{error}</p>}
      
      <input
        type="text"
        name="student_number"
        placeholder="Student Number"
        value={formData.student_number}
        onChange={handleChange}
        required
      />
      
      <input
        type="text"
        name="first_name"
        placeholder="First Name"
        value={formData.first_name}
        onChange={handleChange}
        required
      />
      
      <input
        type="text"
        name="last_name"
        placeholder="Last Name"
        value={formData.last_name}
        onChange={handleChange}
        required
      />
      
      <input
        type="email"
        name="email"
        placeholder="Email"
        value={formData.email}
        onChange={handleChange}
        required
      />
      
      <button type="submit" disabled={loading}>
        {loading ? 'Creating...' : 'Create Student'}
      </button>
    </form>
  );
}
```

---

## 🔐 Authentication

### Login Flow

```javascript
import { authAPI } from '@/services/enrollmentAPI';

// Login
const user = await authAPI.login('john@example.com', 'password');
// Token is automatically saved to localStorage

// Get current user
const currentUser = authAPI.getCurrentUser();

// Logout
authAPI.logout();
```

### Token Management

Tokens are automatically included in all API requests via the `Authorization` header:

```javascript
Authorization: Bearer <token>
```

---

## ⚙️ Configuration

### Environment Variables

Located in `.env.local`:

```env
# Backend API Configuration
VITE_API_BASE_URL=http://localhost:8000/api

# App Configuration
VITE_APP_NAME=EduTrack Enrollment System
VITE_APP_URL=http://localhost:5173

# API Timeouts
VITE_API_TIMEOUT=30000
```

### Production Configuration

For production, update `.env.production`:

```env
VITE_API_BASE_URL=https://api.yourdomain.com/api
VITE_APP_URL=https://yourdomain.com
```

---

## 🐛 Troubleshooting

### Issue: CORS Error in Browser Console

**Error:** `Access to XMLHttpRequest at 'http://localhost:8000/api/students' from origin 'http://localhost:5173' has been blocked by CORS policy`

**Solution 1: Check Backend CORS Config**

Laravel backend already has CORS enabled. Verify in `config/cors.php`:

```php
'allowed_origins' => ['*'],
```

**Solution 2: Use Vite Proxy (Recommended for Development)**

Vite automatically proxies `/api` requests to the backend. Make sure `vite.config.js` has:

```javascript
proxy: {
  '/api': {
    target: 'http://localhost:8000',
    changeOrigin: true,
  },
}
```

### Issue: 401 Unauthorized Error

**Solution:**
1. Check if authentication token is valid
2. Token should be in `localStorage` as `auth_token`
3. Re-login if token expired
4. Check backend logs: `php artisan logs:tail`

### Issue: Backend Not Responding

**Check if Laravel server is running:**
```bash
# Terminal should show:
# Laravel development server started at http://127.0.0.1:8000
```

**If not running:**
```bash
cd it15_enrollment_system
php artisan serve --port=8000
```

### Issue: Database Migration Errors

**Solution:**
```bash
cd it15_enrollment_system

# First, drop all tables
php artisan migrate:reset

# Then run migrations again
php artisan migrate

# Optional: Seed test data
php artisan db:seed
```

---

## 📊 Data Models

### Student
```json
{
  "id": 1,
  "student_number": "2024001",
  "first_name": "John",
  "last_name": "Doe",
  "email": "john.doe@example.com",
  "created_at": "2026-03-19T...",
  "updated_at": "2026-03-19T..."
}
```

### Course
```json
{
  "id": 1,
  "course_code": "CS101",
  "course_name": "Introduction to Computer Science",
  "capacity": 30,
  "created_at": "2026-03-19T...",
  "updated_at": "2026-03-19T..."
}
```

### Enrollment
```json
{
  "id": 1,
  "student_id": 1,
  "course_id": 1,
  "enrollment_date": "2026-03-19",
  "created_at": "2026-03-19T...",
  "updated_at": "2026-03-19T..."
}
```

---

## 📱 Testing with Browser DevTools

### 1. Open DevTools (F12)
### 2. Go to Network tab
### 3. Perform an action (e.g., load students)
### 4. Look for API request (e.g., `students`)
### 5. Check:
   - **Request URL:** Should be `http://localhost:5173/api/students`
   - **Status:** Should be `200` for success
   - **Response:** Should contain student data

---

## 🚀 Deployment

### Backend Deployment (Laravel)

```bash
# Build for production
cd it15_enrollment_system
php artisan config:cache
php artisan route:cache

# Update CORS for production domains
# Edit config/cors.php and add your domain
```

### Frontend Deployment (React)

```bash
# Build production bundle
cd SAYCON-react-app
npm run build

# Deploy dist/ folder to web server
# Update VITE_API_BASE_URL in .env.production
```

---

## 📞 Support

For issues:
1. Check backend logs: `php artisan logs:tail`
2. Check browser DevTools Network tab
3. Verify `.env.local` configuration
4. Check database connection in `.env`

---

## ✅ Verification Checklist

- [ ] Backend running on `http://localhost:8000`
- [ ] Frontend running on `http://localhost:5173`
- [ ] `.env.local` has correct `VITE_API_BASE_URL`
- [ ] Database migrations completed
- [ ] No CORS errors in browser console
- [ ] Can fetch students list without errors
- [ ] Can create/update/delete data
- [ ] Authentication token working
- [ ] API responses visible in Network tab

---

**Last Updated:** March 19, 2026  
**Status:** ✅ Integration Complete
