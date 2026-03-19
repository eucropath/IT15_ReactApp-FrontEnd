# SAYCON React App - IT15 Enrollment System Integration Guide

## Overview

This document describes the complete integration between the **SAYCON-react-app** (React frontend) and the **it15_enrollment_system** (Laravel backend).

### Architecture
- **Frontend**: React 19 + Vite (runs on `http://localhost:5173`)
- **Backend**: Laravel 11 + RESTful API with Sanctum authentication (runs on `http://localhost:8000`)
- **Database**: MySQL (`it15_enrollment` database)
- **Authentication**: Token-based using Laravel Sanctum

---

## Prerequisites

### Frontend Requirements
- Node.js >= 18
- npm or yarn

### Backend Requirements
- PHP >= 8.1
- Composer
- MySQL Server
- Laravel 11

---

## Setup Instructions

### 1. Backend Setup (it15_enrollment_system)

#### Step 1.1: Install Dependencies
```bash
cd c:\Users\ACER\Downloads\it15_enrollment_system
composer install
```

#### Step 1.2: Configure Environment
Ensure `.env` file has correct database credentials:
```env
APP_NAME=Laravel
APP_ENV=local
APP_DEBUG=true
APP_URL=http://localhost:8000

DB_CONNECTION=mysql
DB_HOST=127.0.0.1
DB_PORT=3306
DB_DATABASE=it15_enrollment
DB_USERNAME=root
DB_PASSWORD=
```

#### Step 1.3: Generate Application Key
```bash
php artisan key:generate
```

#### Step 1.4: Run Migrations
```bash
php artisan migrate
```

#### Step 1.5: Start the Backend Server
```bash
php artisan serve
```

The backend will be available at: `http://localhost:8000`
The API base URL is: `http://localhost:8000/api`

---

### 2. Frontend Setup (SAYCON-react-app)

#### Step 2.1: Install Dependencies
```bash
cd c:\Users\ACER\Downloads\SAYCON-react-app
npm install
```

#### Step 2.2: Environment Configuration
The `.env` file is pre-configured:
```env
VITE_API_BASE_URL=http://localhost:8000/api
```

No changes needed if running both on localhost with default ports.

#### Step 2.3: Start Development Server
```bash
npm run dev
```

The frontend will be available at: `http://localhost:5173`

---

## API Integration Details

### Response Structure

The Laravel backend returns consistent JSON responses:

#### Success Response
```json
{
  "success": true,
  "message": "Operation successful",
  "data": {
    // Response data
  }
}
```

#### Error Response
```json
{
  "success": false,
  "message": "Error description",
  "errors": {
    // Specific error details
  }
}
```

### Authentication Flow

#### 1. Register New User
**Frontend Function**: `register(email, password, name, role)`

```javascript
import { register } from '@/services/api';

const result = await register(
  'student@example.com',
  'Password123',
  'John Doe',
  'student'
);
// Returns: { user: {...}, token: "...", token_type: "Bearer" }
```

**Bearer token is automatically stored in localStorage** as `auth_token`

#### 2. Login
**Frontend Function**: `login(email, password)`

```javascript
import { login } from '@/services/api';

const result = await login(
  'student@example.com',
  'Password123'
);
// Returns: { user: {...}, token: "...", token_type: "Bearer" }
```

**Bearer token is automatically stored in localStorage** as `auth_token`

#### 3. Protected Requests
All authenticated API calls (after login) automatically include the Bearer token in the Authorization header:

```
Authorization: Bearer {token}
```

---

## Available Endpoints

### Auth Endpoints (Unauthenticated)
| Method | Endpoint | Function | Purpose |
|--------|----------|----------|---------|
| POST | `/auth/register` | `register()` | Register new user |
| POST | `/auth/login` | `login()` | User login |

### Auth Endpoints (Authenticated)
| Method | Endpoint | Function | Purpose |
|--------|----------|----------|---------|
| GET | `/auth/profile` | `getProfile()` | Get current user profile |
| POST | `/auth/logout` | `logout()` | User logout |
| POST | `/auth/refresh` | `refreshToken()` | Refresh authentication token |

### Students Resource (Authenticated)
| Method | Endpoint | Function | Purpose |
|--------|----------|----------|---------|
| GET | `/students` | `getStudents(perPage)` | List all students |
| POST | `/students` | `createStudent(data)` | Create new student |
| GET | `/students/{id}` | `getStudent(id)` | Get student details |
| PUT | `/students/{id}` | `updateStudent(id, data)` | Update student |
| DELETE | `/students/{id}` | `deleteStudent(id)` | Delete student |
| GET | `/students/{id}/courses` | `getStudentCourses(id)` | Get student's courses |
| GET | `/students/{id}/enrollments` | `getStudentEnrollments(id)` | Get student's enrollments |

### Courses Resource (Authenticated)
| Method | Endpoint | Function | Purpose |
|--------|----------|----------|---------|
| GET | `/courses` | `getCourses(perPage)` | List all courses |
| POST | `/courses` | `createCourse(data)` | Create new course |
| GET | `/courses/{id}` | `getCourse(id)` | Get course details |
| PUT | `/courses/{id}` | `updateCourse(id, data)` | Update course |
| DELETE | `/courses/{id}` | `deleteCourse(id)` | Delete course |
| GET | `/courses/{id}/students` | `getCourseStudents(id)` | Get course students |
| GET | `/courses/{id}/enrollments` | `getCourseEnrollments(id)` | Get course enrollments |

### Enrollments Resource (Authenticated)
| Method | Endpoint | Function | Purpose |
|--------|----------|----------|---------|
| GET | `/enrollments` | `getEnrollments(perPage)` | List all enrollments |
| POST | `/enrollments` | `createEnrollment(data)` | Create enrollment |
| GET | `/enrollments/{id}` | `getEnrollment(id)` | Get enrollment details |
| PUT | `/enrollments/{id}` | `updateEnrollment(id, data)` | Update enrollment |
| DELETE | `/enrollments/{id}` | `deleteEnrollment(id)` | Delete enrollment |

---

## CORS Configuration

The backend is configured to accept requests from the React development server:

**Allowed Origins:**
- `http://localhost:5173`
- `http://localhost:3000`
- `http://localhost:8080`
- `http://127.0.0.1:5173`
- `http://127.0.0.1:3000`
- `http://127.0.0.1:8080`

**Configuration File**: `it15_enrollment_system/config/cors.php`

### For Production
Update the CORS configuration to include your production domain:
```php
'allowed_origins' => [
    'https://yourdomain.com',
    'https://www.yourdomain.com',
],
```

---

## Usage Examples

### Example 1: Student Login and Fetch Profile

```javascript
import { login, getProfile } from '@/services/api';

async function studentLogin() {
  try {
    // Login
    const loginResult = await login(
      'student@example.com',
      'Password123'
    );
    console.log('Logged in as:', loginResult.user.name);

    // Fetch profile (token is automatically added to header)
    const profile = await getProfile();
    console.log('Profile:', profile);
  } catch (error) {
    console.error('Login failed:', error.message);
  }
}
```

### Example 2: Fetch and Display Students

```javascript
import { getStudents } from '@/services/api';

async function loadStudents() {
  try {
    const response = await getStudents(15); // per_page = 15
    console.log('Students:', response);
    // response.data contains the students array
    // response.meta contains pagination info
  } catch (error) {
    console.error('Failed to fetch students:', error);
  }
}
```

### Example 3: Enroll Student in Course

```javascript
import { createEnrollment } from '@/services/api';

async function enrollStudent(studentId, courseId) {
  try {
    const enrollment = await createEnrollment({
      student_id: studentId,
      course_id: courseId,
      enrollment_date: new Date().toISOString(),
    });
    console.log('Enrollment created:', enrollment);
  } catch (error) {
    console.error('Enrollment failed:', error);
  }
}
```

---

## Running Both Services

### Terminal 1: Backend
```bash
cd c:\Users\ACER\Downloads\it15_enrollment_system
php artisan serve
```

### Terminal 2: Frontend
```bash
cd c:\Users\ACER\Downloads\SAYCON-react-app
npm run dev
```

Then open your browser to: `http://localhost:5173`

---

## Troubleshooting

### Issue: CORS Error
**Solution**: Ensure backend is running on port 8000 and frontend on port 5173

### Issue: 401 Unauthorized
**Solution**: Token may have expired. Clear localStorage and login again:
```javascript
localStorage.removeItem('auth_token');
localStorage.removeItem('auth_user');
```

### Issue: Cannot Connect to API
**Solution**: Verify backend is running:
```bash
php artisan serve
```

### Issue: Database Connection Error
**Solution**: Ensure MySQL is running and database credentials are correct in `.env`

---

## API Response Data Access

### With Pagination (Students List)
```javascript
const response = await getStudents();
// response.data → array of students
// response.meta → pagination info (current_page, total, etc.)
```

### Single Entity
```javascript
const student = await getStudent(1);
// student is the student object directly
```

### Auth Response
```javascript
const result = await login(email, password);
// result.user → user object
// result.token → authentication token
// result.token_type → "Bearer"
```

---

## Security Notes

1. **Token Storage**: Tokens are stored in localStorage (consider using httpOnly cookies for production)
2. **HTTPS**: Use HTTPS in production
3. **Environment Variables**: Never commit `.env` files with sensitive data
4. **Token Expiration**: Implement token refresh mechanism for long sessions
5. **Input Validation**: Always validate user input on both frontend and backend

---

## Additional Resources

- [Frontend API Service](./src/services/api.js)
- [Backend API Documentation](../it15_enrollment_system/API_DOCUMENTATION.md)
- [Laravel Documentation](https://laravel.com/docs)
- [React Documentation](https://react.dev)

---

## Support

For issues or questions about the integration:
1. Check the troubleshooting section above
2. Review API documentation in both frontend and backend
3. Check browser console for error messages
4. Verify both services are running on correct ports

---

**Last Updated**: March 18, 2026
**Status**: Fully Integrated and Tested
