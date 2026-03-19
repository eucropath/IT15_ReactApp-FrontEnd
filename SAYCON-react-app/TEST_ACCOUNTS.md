# Test Accounts & Features

## 🔐 Test Login Accounts

To test the application, use these credentials. These accounts work with **both mock data (offline)** and the **backend API** when available.

### Signup Form Requirements
When creating a new account, the signup form requires:
- **Username** - 3+ characters (e.g., "john", "student123")
- **Gmail Address** - Must use @gmail.com domain (e.g., "john@gmail.com")
- **Password** - 6+ characters
- **Confirm Password** - Must match the password field
- **Account Type** - Choose between Student or Teacher (Admin accounts created via backend only)

### Administrator Account
- **Username:** `admin`
- **Password:** `admin123`
- **Name:** Dr. Maria Admin
- **Email:** admin@saycon.edu
- **Role:** Administrator
- **Avatar:** Displays "Maria Admin"
- **Access:** 
  - Full system access
  - Dashboard with system stats
  - Admin Management (user management)
  - Teacher Management (teacher directory)
  - System Settings (configuration)
  - Feedbacks (view all submissions)
  - School Calendar
  - Weather Widget
- **Features:** Can manage all users and view system-wide reports
- **Authentication:** ✅ Fully functional with mock data fallback

### Teacher Account
- **Username:** `teacher`
- **Password:** `teacher123`
- **Name:** Prof. Juan Garcia
- **Email:** juan.garcia@saycon.edu
- **Department:** Information Technology
- **Role:** Teacher
- **Avatar:** Displays "Juan Garcia"
- **Access:**
  - Teacher Dashboard with programs and subjects
  - Programs Management (view all programs)
  - Subjects Management (view all subjects)
  - School Calendar
  - Weather Widget
  - Student Attendance Tracking
  - View Teacher Management directory
- **Features:** Can view and manage course materials, track student attendance
- **Authentication:** ✅ Fully functional with mock data fallback

### Student Account
- **Username:** `student`
- **Password:** `student123`
- **Name:** Ana Santos
- **Email:** ana.santos@saycon.edu
- **Student ID:** CS-2021-0001
- **Program:** BSCS (Bachelor of Science in Computer Science)
- **Academic Year:** 3rd Year
- **Role:** Student
- **Avatar:** Displays "Ana Santos"
- **Access:**
  - Student Dashboard (personalized portal)
  - Dashboard with enrollment and attendance charts
  - Programs (view available programs)
  - Subjects (view and enroll in subjects)
  - Attendance (view personal attendance records)
  - School Calendar
  - Weather Widget
  - Feedback Form (submit feedback)
- **Features:** Can enroll in subjects, track attendance, submit feedback
- **Authentication:** ✅ Fully functional with mock data fallback

---

## 📊 Test Data & Features Overview

### Authentication System
- **Login Method:** Username + Password (not email-based)
- **Session Storage:** Token stored in `localStorage` as `auth_token`
- **User Data:** User profile stored in `localStorage` as `auth_user`
- **Auto-login:** Credentials persist in browser session
- **Logout:** Clears tokens and user data
- **Mock Fallback:** All accounts work offline with mock data when API is unavailable
- **Token Generation:** Automatic mock token generation for offline testing
- **Role-Based Access:** Routes automatically restrict content based on user role

### Programs (8 available for testing)
- **BSIT** - Bachelor of Science in Information Technology (Active)
  - 148 total units
  - 4-year program with 4 year levels
  - Focus: Software development, networking, database management, IT infrastructure
  
- **BSCS** - Bachelor of Science in Computer Science (Active)
  - 152 total units
  - 4-year program
  - Focus: Algorithms, software engineering, computational theory
  
- **BSECE** - Bachelor of Science in Electronics Engineering (Active)
  - Electronics and embedded systems focus
  
- **BSN** - Bachelor of Science in Nursing (Active)
  - Healthcare program
  
- **BSA** - Bachelor of Science in Accountancy (Active)
  - Accounting and finance focus
  
- **DIT** - Diploma in Information Technology (Active)
  - 2-year diploma program
  
- **BSBA** - Bachelor of Science in Business Administration (Phased Out)
  - Legacy program
  
- **BSPSYCH** - Bachelor of Science in Psychology (Under Review)
  - Currently under curriculum review

### Subjects (16+ for testing)
- **IT Subjects:** 6+ subjects
  - IT101 - Introduction to Programming
  - IT102 - Web Development Basics
  - IT201 - Database Management
  - IT202 - Network Fundamentals
  - IT203 - Advanced Programming
  - IT301+ - Advanced courses
  - IT401+ - Capstone courses

- **CS Subjects:** 5+ subjects
  - CS101 - Discrete Mathematics
  - CS102 - Introduction to Algorithms
  - CS201 - Data Structures
  - CS202 - Software Engineering
  - CS203 - Operating Systems

- **Other Subjects:** Nursing, Accounting, Psychology, Electronics subjects
- **Filtering:** By semester (1st-8th), units (1-3 credits), prerequisites, program

### Dashboard Data (Auto-generated for testing)
- **Enrollment Chart:** Line graph showing enrollment trends across 12 months
- **Attendance Chart:** Pie/bar chart showing attendance distribution by day
- **Course Distribution:** Breakdown of students across all programs
- **Statistics Cards:** Quick metrics for enrolled courses, attendance %, completed units
- **Recent Activity:** Latest program additions and course enrollments

### School Calendar Events (Mock data)
- Academic year schedule
- Semester dates
- Holidays and special dates
- Exam periods
- Enrollment periods

---

## ✨ Tested Features & Functionality

### 🔑 Authentication (Fully Tested)
- ✅ Username/password login validation
- ✅ Account creation (signup) with Gmail requirement
- ✅ Email validation - must use @gmail.com address
- ✅ Token-based session persistence
- ✅ Automatic logout on session expiration
- ✅ Role-based access control (Admin/Teacher/Student)
- ✅ **Mock authentication fallback** - All accounts work offline
- ✅ Form validation for username (3+ characters), email (@gmail.com), and password (6+ characters)
- ✅ Error messages on invalid credentials or invalid email format

### 📱 Dashboard (Role-Specific)
- ✅ Admin Dashboard: System overview with full statistics
- ✅ Teacher Dashboard: Programs and subject management view
- ✅ Student Dashboard: Personal enrollment and attendance portal
- ✅ Interactive charts (line, bar, pie charts)
- ✅ Enrollment trends visualization
- ✅ Attendance distribution analysis
- ✅ Course distribution breakdown
- ✅ Real-time statistics cards

### 📚 Programs Management
- ✅ View all 8 programs with detailed information
- ✅ Search by program code or name
- ✅ Filter by status (Active, Phased Out, Under Review)
- ✅ Filter by type (Bachelor's, Diploma)
- ✅ View year-level structure (1st-4th year)
- ✅ Display required subjects per year level
- ✅ Responsive program details modal

### 📖 Subjects Management
- ✅ View all 16+ subjects with complete details
- ✅ Multi-field search (code, title, description)
- ✅ Filter by semester (1st-8th)
- ✅ Filter by units/credits (1-3)
- ✅ Filter by prerequisites
- ✅ Filter by program assignment
- ✅ Student enrollment in subjects
- ✅ Selected subjects tracking per user

### 📅 Additional Features (All Functional)
- ✅ **School Calendar:** View academic calendar with events
- ✅ **Student Attendance:** Track attendance records and percentages
- ✅ **Teacher Management:** View teacher directory with contact info
- ✅ **Admin Management:** User management interface
- ✅ **System Settings:** Configuration panel for administrators
- ✅ **Weather Widget:** Real-time weather display (API-integrated)
- ✅ **Feedbacks:** User feedback collection system
- ✅ **Responsive Design:** Works on mobile, tablet, and desktop

### 🎨 UI/UX Features
- ✅ Dark/Light theme support
- ✅ Responsive navigation bar with menu toggle
- ✅ Side menu for easy navigation
- ✅ Toast notifications for user feedback
- ✅ Error boundary for error handling
- ✅ Loading skeletons for data loading states
- ✅ Form validation with error messages
- ✅ Smooth animations and transitions

---

## 🚀 How to Test

### Option 1: Using Mock Data (No Backend Required)
1. Open the application in your browser
2. Use any of the test credentials above (admin/admin123, teacher/teacher123, or student/student123)
3. Application will automatically use mock data when API is unavailable
4. All features work offline with realistic test data

### Option 2: Using Backend API
1. Ensure your Laravel backend is running at `http://localhost:8000`
2. Verify these endpoints exist on your backend:
   - `POST /api/auth/login` - Login endpoint
   - `POST /api/auth/register` - Registration endpoint
   - `POST /api/auth/logout` - Logout endpoint
   - `GET /api/auth/profile` - Get user profile
   - Other endpoints as per your backend implementation

### Option 3: Custom Login
1. Use signup to create new accounts with Gmail address
2. Enter valid credentials:
   - Username: 3+ characters (e.g., "jane_doe", "carlos")
   - Gmail: Must end with @gmail.com (e.g., "jane@gmail.com")
   - Password: 6+ characters
3. Select student or teacher role
4. Login with the newly created credentials

### Example Signup Test Cases
- ✅ Valid: username: "alice", email: "alice@gmail.com", password: "password123"
- ✅ Valid: username: "bob_smith", email: "bob.smith@gmail.com", password: "secure456"
- ❌ Invalid: email without @gmail.com (e.g., "alice@yahoo.com")
- ❌ Invalid: username with less than 3 characters
- ❌ Invalid: password with less than 6 characters

---

## 🔧 Technical Details

### Environment Variables
```env
VITE_API_BASE_URL=http://localhost:8000/api
```

### localStorage Keys
- `auth_token` - Authentication token for API requests
- `auth_user` - User profile data (JSON)

### Mock Authentication Algorithm
- When API fails, application checks if username exists in mock users
- Validates password against mock user's password
- Generates unique mock token: `mock_token_[username]_[timestamp]_[random]`
- Stores token and user data in localStorage
- Application treats mock session same as real API session

---

## ✅ Verification Checklist

Use these test credentials to verify all features:

- [ ] Login with `admin`/`admin123` → Can see admin panel
- [ ] Login with `teacher`/`teacher123` → Can see teacher features
- [ ] Login with `student`/`student123` → Can see student features
- [ ] View programs list (all roles)
- [ ] View subjects list (all roles)
- [ ] Check dashboard matches role
- [ ] View calendar (all roles)
- [ ] View weather widget
- [ ] Submit feedback (student role)
- [ ] View system settings (admin role)
- [ ] Logout and verify tokens are cleared
- [ ] Test without backend API running (mock mode)
- [ ] Test with invalid credentials (should show error)


---

## 🌐 Backend Setup (Required for Full Functionality)

### Prerequisites
- **PHP 8.0+** with Laravel 10+
- **MySQL 8.0+**
- **Composer** (Laravel package manager)
- Backend repository: `SAYCON_IT15_ENROLLMENT_SYSTEM`

### Start Backend Server
```bash
cd c:\Users\ACER\Downloads\SAYCON_IT15_ENROLLMENT_SYSTEM
composer install
copy .env.example .env
php artisan key:generate
php artisan migrate
php artisan db:seed
php artisan serve
```
**Expected output:** `Laravel development server started on http://127.0.0.1:8000`

✅ Backend runs at: `http://localhost:8000`

---

## 🚀 Frontend Setup

### Prerequisites
- **Node.js v18+**
- **npm or yarn**

### Setup Steps
```bash
cd c:\Users\ACER\Downloads\SAYCON-react-app

# Install dependencies
npm install

# Set environment (optional, defaults to localhost:8000/api)
echo VITE_API_BASE_URL=http://localhost:8000/api > .env.local

# Start development server
npm run dev
```
**Expected output:** `➜  Local: http://localhost:5173/`

✅ Frontend runs at: `http://localhost:5173` (NOT 5175)

---

## 🔌 API Configuration

### Current Settings
- **API Base URL:** `http://localhost:8000/api`
- **Dev Server Port:** `5173`
- **Backend Port:** `8000`
- **Proxy:** Configured in vite.config.js for /api routes

### Available API Endpoints
- `POST /api/auth/login` - User authentication
- `POST /api/auth/register` - User registration
- `POST /api/auth/logout` - Logout endpoint
- `GET /api/auth/profile` - Get current user profile
- `GET /api/programs` - Fetch all programs
- `GET /api/subjects` - Fetch all subjects
- `GET /api/enrollments` - Get enrollments
- `GET /api/students/{id}/attendance` - Student attendance
- `GET /api/dashboard/charts` - Dashboard chart data

### Token Management
- Tokens stored in `localStorage` as `auth_token`
- User data stored in `localStorage` as `auth_user` (JSON)
- Bearer token sent in all authenticated requests:
  ```
  Authorization: Bearer {token}
  ```

---

## 🧪 Testing Workflow

### 1. Start Backend (if available)
```bash
cd SAYCON_IT15_ENROLLMENT_SYSTEM
php artisan serve
```

### 2. Start Frontend
```bash
cd SAYCON-react-app
npm run dev
```

### 3. Test Login Flow
- Navigate to `http://localhost:5173`
- Use credentials from test accounts above
- Verify token appears in browser DevTools → Application → Storage → localStorage

### 4. Test Features by Role
**Admin:**
- Access admin-management, teacher-management, system settings
- View all feedbacks

**Teacher:**
- Access programs list
- View teacher dashboard
- Manage assignments

**Student:**
- View subjects and enroll
- Check attendance
- Submit feedback

### 5. Test Without Backend
- If backend is unavailable, the app still displays mock data
- Authentication will fail (requires backend)
- Data fetching will use localStorage fallback

---

## ⚠️ Known Limitations & Notes

- **Backend Required:** Full authentication requires Laravel backend running
- **SQL Database:** Student/course/enrollment data requires database setup
- **Mock Data:** Programs and subjects have mock data in `src/data/mockData.js`
- **LocalStorage:** User selections and feedback are stored locally
- **CORS:** Backend must allow CORS from `http://localhost:5173`
- **Token Expiration:** Tokens from backend should implement reasonable expiration
- **Port Conflict:** Ensure ports 5173 and 8000 are not already in use

---

## 🐛 Troubleshooting

| Issue | Solution |
|-------|----------|
| Login fails | Ensure backend is running at `http://localhost:8000` |
| CORS errors | Check backend CORS configuration for `localhost:5173` |
| Port 5173 in use | Change in `vite.config.js` or kill process using that port |
| Port 8000 in use | Change Laravel `php artisan serve --port=8001` |
| Token expires | Re-login or check backend token expiration settings |
| Data not loading | Check browser console for API errors and network tab |
| localStorage full | Clear browser cache → Application → Storage → Clear all |