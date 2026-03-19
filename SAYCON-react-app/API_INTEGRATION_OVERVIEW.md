# Frontend-Backend Integration - Project Structure

## 📁 Project Layout After Integration

```
SAYCON-react-app/
├── .env.local                                    ← API Configuration
├── vite.config.js                               ← Updated with proxy
├── package.json
├── src/
│   ├── services/
│   │   ├── api.js                               ← Legacy API service
│   │   ├── enrollmentAPI.js                     ← ✨ NEW - Main API Client
│   │   ├── weather.js
│   │   └── ...
│   ├── components/
│   │   ├── ... (existing components)
│   │   └── ... (can use enrollmentAPI here)
│   ├── App.jsx
│   ├── main.jsx
│   └── ...
├── public/
├── INTEGRATION_SETUP_COMPLETE.md                ← ✨ NEW - Quick summary
├── FRONTEND_BACKEND_INTEGRATION_GUIDE.md        ← ✨ NEW - Full guide
├── START_FULL_STACK.bat                         ← ✨ NEW - Auto setup (CMD)
├── START_FULL_STACK.ps1                         ← ✨ NEW - Auto setup (PS)
└── README.md

it15_enrollment_system/  (Backend - Laravel)
├── .env                                         ← Backend configuration
├── routes/
│   ├── api.php                                  ← API Routes
│   └── web.php
├── app/
│   ├── Http/
│   │   └── Controllers/
│   │       ├── StudentController.php            → GET/POST /api/students
│   │       ├── CourseController.php             → GET/POST /api/courses
│   │       └── EnrollmentController.php         → GET/POST /api/enrollments
│   └── Models/
│       ├── Student.php
│       ├── Course.php
│       └── Enrollment.php
├── database/
│   ├── migrations/
│   └── seeders/
├── FRONTEND_INTEGRATION_GUIDE.md                ← Backend integration guide
├── API_DOCUMENTATION.md
├── SETUP_GUIDE.md
└── composer.json
```

---

## ✨ What Was Added

### 1. **src/services/enrollmentAPI.js** (NEW)
**The main API client library**

Provides functions for:
- **Students CRUD** - Create, Read, Update, Delete students
- **Courses CRUD** - Manage course information
- **Enrollments** - Enroll/unenroll students in courses
- **Authentication** - Login, logout, token management

```javascript
// Import in any component
import { studentAPI, courseAPI, enrollmentAPI, authAPI } from '@/services/enrollmentAPI';

// Use in components
const students = await studentAPI.getAll();
const newStudent = await studentAPI.create({ ... });
```

### 2. **.env.local** (UPDATED)
**Environment configuration**

```ini
VITE_API_BASE_URL=http://localhost:8000/api
VITE_APP_NAME=EduTrack Enrollment System
VITE_APP_URL=http://localhost:5173
VITE_API_TIMEOUT=30000
```

### 3. **vite.config.js** (UPDATED)
**Development server proxy**

Now proxies `/api` requests to `http://localhost:8000`

```javascript
proxy: {
  '/api': {
    target: 'http://localhost:8000',
    changeOrigin: true,
  }
}
```

### 4. **FRONTEND_BACKEND_INTEGRATION_GUIDE.md** (NEW)
**Complete integration documentation**

Includes:
- Backend setup instructions
- All API endpoints
- React component examples
- Authentication flow
- Troubleshooting guide
- Deployment instructions

### 5. **INTEGRATION_SETUP_COMPLETE.md** (NEW)
**Quick reference guide**

Includes:
- Setup summary
- Quick start (3 steps)
- API functions reference
- Common issues & solutions

### 6. **START_FULL_STACK.bat** (NEW)
**Automated setup for Windows CMD**

One-click setup that:
1. Installs backend dependencies (Composer)
2. Sets up Laravel database
3. Installs frontend dependencies (npm)
4. Starts both servers in separate windows

Usage:
```bash
cd c:\Users\ACER\Downloads\SAYCON-react-app
START_FULL_STACK.bat
```

### 7. **START_FULL_STACK.ps1** (NEW)
**Automated setup for Windows PowerShell**

Same as .bat but for PowerShell

Usage:
```powershell
cd c:\Users\ACER\Downloads\SAYCON-react-app
.\START_FULL_STACK.ps1
```

---

## 🔄 Connection Flow

```
┌─────────────────────┐
│   React Component   │
│  (e.g., Dashboard)  │
└──────────┬──────────┘
           │ imports
           ↓
┌──────────────────────────┐
│ enrollmentAPI.js         │ ← NEW API Client
│ - studentAPI             │
│ - courseAPI              │
│ - enrollmentAPI          │
│ - authAPI                │
└──────────┬───────────────┘
           │ calls
           ↓
┌──────────────────────────────┐
│ Vite Dev Server              │
│ http://localhost:5173/api/*  │ ← Proxy
└──────────┬───────────────────┘
           │ forwards to
           ↓
┌──────────────────────────────┐
│ Laravel Backend              │
│ http://localhost:8000/api/*  │ ← API Server
└──────────┬───────────────────┘
           │ queries
           ↓
┌──────────────────────────────┐
│ MySQL/SQLite Database        │
│ db name: it15_enrollment     │
└──────────────────────────────┘
```

---

## 🎯 How to Use the New API Client

### Example 1: Get All Students in a Component

```jsx
import { useEffect, useState } from 'react';
import { studentAPI } from '@/services/enrollmentAPI';

export default function StudentsList() {
  const [students, setStudents] = useState([]);
  const [error, setError] = useState(null);

  useEffect(() => {
    async function loadStudents() {
      try {
        const data = await studentAPI.getAll();
        setStudents(data);
      } catch (err) {
        setError(err.message);
      }
    }
    loadStudents();
  }, []);

  return (
    <div>
      <h2>Students</h2>
      {error && <p>Error: {error}</p>}
      <ul>
        {students.map(student => (
          <li key={student.id}>
            {student.first_name} {student.last_name}
          </li>
        ))}
      </ul>
    </div>
  );
}
```

### Example 2: Enroll a Student

```jsx
import { enrollmentAPI } from '@/services/enrollmentAPI';

async function enrollStudent(studentId, courseId) {
  try {
    const enrollment = await enrollmentAPI.enroll(studentId, courseId);
    console.log('✓ Enrolled:', enrollment);
    return enrollment;
  } catch (error) {
    console.error('✗ Enrollment failed:', error);
  }
}
```

### Example 3: Create a New Course

```jsx
import { courseAPI } from '@/services/enrollmentAPI';

async function createNewCourse() {
  const courseData = {
    course_code: 'CS101',
    course_name: 'Introduction to Computer Science',
    capacity: 30
  };

  try {
    const course = await courseAPI.create(courseData);
    console.log('✓ Course created:', course);
    return course;
  } catch (error) {
    console.error('✗ Failed to create course:', error);
  }
}
```

---

## 🔧 Configuration Options

### Development (.env.local)
```env
VITE_API_BASE_URL=http://localhost:8000/api
VITE_APP_URL=http://localhost:5173
VITE_DEBUG_MODE=true
```

### Production (.env.production)
```env
VITE_API_BASE_URL=https://api.yourdomain.com/api
VITE_APP_URL=https://yourdomain.com
VITE_DEBUG_MODE=false
```

---

## 📊 API Endpoints Available

All endpoints require authentication (Bearer token in Authorization header)

### Students
| Method | Endpoint | Function |
|--------|----------|----------|
| GET | `/api/students` | `studentAPI.getAll()` |
| GET | `/api/students/:id` | `studentAPI.getById(id)` |
| POST | `/api/students` | `studentAPI.create(data)` |
| PUT | `/api/students/:id` | `studentAPI.update(id, data)` |
| DELETE | `/api/students/:id` | `studentAPI.delete(id)` |

### Courses
| Method | Endpoint | Function |
|--------|----------|----------|
| GET | `/api/courses` | `courseAPI.getAll()` |
| GET | `/api/courses/:id` | `courseAPI.getById(id)` |
| POST | `/api/courses` | `courseAPI.create(data)` |
| PUT | `/api/courses/:id` | `courseAPI.update(id, data)` |
| DELETE | `/api/courses/:id` | `courseAPI.delete(id)` |

### Enrollments
| Method | Endpoint | Function |
|--------|----------|----------|
| GET | `/api/enrollments` | `enrollmentAPI.getAll()` |
| POST | `/api/enrollments` | `enrollmentAPI.enroll(studentId, courseId)` |
| DELETE | `/api/enrollments/:id` | `enrollmentAPI.unenroll(id)` |

---

## ✅ What's Ready to Use

✨ **Out of the box, you can:**
- Fetch students, courses, and enrollments
- Create new records
- Update existing records
- Delete records
- Authenticate users
- Handle errors gracefully
- Log API activities

✨ **Next steps:**
1. Update existing components to use `enrollmentAPI` instead of mock data
2. Replace mock data in `src/data/mockData.js` with real API calls
3. Update forms to submit data to backend
4. Add proper error messages to UI
5. Test all CRUD operations

---

## 🚀 Quick Start Command

**One command to set up everything:**

Windows CMD:
```bash
cd c:\Users\ACER\Downloads\SAYCON-react-app && START_FULL_STACK.bat
```

Windows PowerShell:
```powershell
cd c:\Users\ACER\Downloads\SAYCON-react-app; .\START_FULL_STACK.ps1
```

---

**Created:** March 19, 2026  
**Status:** ✅ Integration Complete
