# Saycon React App

A comprehensive educational management dashboard built with **React 19 + Vite**, designed for managing programs, subjects, user roles, attendance, feedback, and real-time weather data. Supports **Admin**, **Teacher**, and **Student** user roles with specialized features for each.

## 🚀 Features

### Core Features
- ✅ **Responsive layout** with toggleable sidebar navigation (desktop + mobile)
- ✅ **Role-based authentication** with localStorage token persistence and mock test accounts (Admin, Teacher, Student)
- ✅ **Dashboard charts** (enrollment, course distribution, attendance) with dark theme-friendly text
- ✅ **Fallback mock data** if the API is unavailable (offline-friendly)

### Admin Features
- ✅ **Admin Panel** - Manage programs and subjects with add/remove functionality
- ✅ **Feedbacks Page** - View and manage feedback from students and teachers (read/unread status, search, filter)
- ✅ **Weather Dashboard** - Check real-time weather conditions and 7-day forecast
- ✅ **Settings Page** - System configuration and admin settings

### Teacher Features
- ✅ **Teaching Management** - Apply for subjects and manage class attendance
- ✅ **Subject Application** - Browse and apply to teach available subjects by program
- ✅ **Attendance Tracking** - Mark student attendance for assigned subjects
- ✅ **Class Management** - View applied subjects and student enrollment data

### Student Features
- ✅ **Subject Selection** - Browse and enroll in available subjects across programs
- ✅ **Attendance Mark** - Mark attendance for enrolled subjects (one per day limit)
- ✅ **Weather Widget** - Check weather on dashboard
- ✅ **Dashboard Overview** - View enrolled subjects and attendance statistics
- ✅ **Feedback System** - Send feedback to administrators using email

### Feedback System
- 📧 **Students & Teachers** can send feedback through an in-app form
- 🔐 **Admin-only** Feedbacks page to read all submitted feedback
- 🏷️ Feedback is marked with sender details (name, email, role)
- 📌 Read/unread status tracking for feedback items
- 🔍 Search and filter feedback by sender or subject

## 🧩 Getting Started

### Backend Integration

⚠️ **IMPORTANT**: This frontend is designed to work with the **IT15 Enrollment System** Laravel backend.

📖 **For complete integration instructions**, see [INTEGRATION_GUIDE.md](./INTEGRATION_GUIDE.md)

**Quick Start:**
```bash
# Terminal 1: Start Backend (Laravel)
cd ../SAYCON_IT15_ENROLLMENT_SYSTEM
php artisan serve

# Terminal 2: Start Frontend (React)
cd ../SAYCON-react-app
npm run dev
```

Backend runs on: `http://localhost:8000`  
Frontend runs on: `http://localhost:5173`

### 1) Install dependencies

```bash
npm install
```

### 2) Configure the backend URL

Create a `.env` file in the project root (already included) and set:

```ini
VITE_API_BASE_URL=http://localhost:8000/api
```

If your Laravel backend is running on a different host/port, update this value accordingly.

### 3) Start the dev server

```bash
npm run dev
```

Then open the URL shown in the terminal (usually `http://localhost:5173`).

### 4) Login (Test Accounts)

Use one of the built-in mock credentials:

| Role | Username | Password |
|------|----------|----------|
| **Admin** | `admin` | `password` |
| **Teacher** | `teacher` | `teacher123` |
| **Student** | `student` | `student123` |

> **Note:** These accounts are mock-only and do not require a backend.

## 📋 Role-Based Navigation

### Admin Navigation
- 🏠 Dashboard - Overview of all programs and subjects
- 🛠️ Admin Panel - Manage programs and subjects
- 📚 Programs - View all programs (admin can add/remove)
- 📘 Subjects - View all subjects (admin can add/remove)
- 💬 Feedbacks - Read feedback from students and teachers
- ☀️ Weather - Check weather conditions
- ⚙️ Settings - System configuration
- 📧 Send Feedback - Submit feedback to system

### Teacher Navigation
- 🏠 Dashboard - Overview of teaching assignments
- 👨‍🏫 Teaching - Apply for subjects and manage attendance
- 📘 Subjects - Browse available subjects
- 📧 Send Feedback - Submit feedback about courses/facilities

### Student Navigation
- 🏠 Dashboard - Overview of enrolled subjects
- 📘 Subjects - Browse and enroll in subjects
- 📍 Attendance - Mark attendance for enrolled subjects
- ☀️ Weather - Check weather conditions
- 📧 Send Feedback - Submit feedback about courses/facilities

## 🎯 Key Workflows

### Admin Managing Programs & Subjects
1. Click "Admin Panel" in sidebar
2. Switch between "Programs" and "Subjects" tabs
3. Click "+ Add Program" or "+ Add Subject" to create new items
4. Click "🗑️ Remove Program/Subject" to delete items
5. Changes are saved to localStorage

### Teacher Applying for Subjects
1. Click "Teaching" in sidebar under "Apply for Subjects" tab
2. Select a program from the available programs
3. View subjects for that program
4. Click "Apply for Subject" to apply
5. View your applications in the "My Applications" section

### Teacher Managing Class Attendance
1. Click "Teaching" in sidebar
2. Switch to "My Classes & Attendance" tab
3. For each applied subject, mark student attendance
4. Click student name to toggle attendance status
5. Attendance is saved to localStorage

### Student Marking Attendance
1. Click "Attendance" in sidebar
2. View your enrolled subjects
3. Click "📍 Mark Attendance Now" for each subject
4. Each subject can be marked once per day
5. View today's attendance count at the top

### Sending & Reading Feedback
**For Students/Teachers:**
1. Click "Send Feedback" in sidebar navigation
2. Fill in subject and detailed message
3. Click "Send Feedback"
4. Feedback is saved with your details (name, email, role)

**For Admins:**
1. Click "Feedbacks" in sidebar
2. View feedback list with unread indicator (blue dot)
3. Click on feedback item to view full details
4. Use search box to find specific feedback
5. Use filter dropdown to view: "Unread Only", "All Feedbacks", or "Read Only"
6. Click "🗑️ Delete" to remove feedback

## 🧪 Building for Production

```bash
npm run build
```

## 🛠️ Project Structure

```
src/
├── components/
│   ├── dashboard/
│   │   ├── Dashboard.jsx          # Main dashboard with charts
│   │   ├── EnrollmentChart.jsx    # Enrollment visualization
│   │   ├── AttendanceChart.jsx    # Attendance visualization
│   │   └── CourseDistributionsChart.jsx
│   ├── pages/
│   │   ├── AdminManagement.jsx    # Admin panel for managing programs/subjects
│   │   ├── TeacherManagement.jsx  # Teacher subject application & attendance
│   │   ├── StudentAttendance.jsx  # Student attendance marking
│   │   ├── Feedbacks.jsx          # Admin feedback viewer
│   │   ├── Weather.jsx            # Weather dashboard
│   │   └── Settings.jsx           # Admin settings
│   ├── auth/
│   │   ├── login.jsx              # Login form
│   │   └── signup.jsx             # Registration form
│   ├── common/
│   │   ├── Navbar.jsx             # Navigation sidebar
│   │   ├── ErrorBoundary.jsx      # Error handling
│   │   ├── LoadingSpinner.jsx     # Loading indicator
│   │   ├── Skeleton.jsx           # Skeleton loading
│   │   └── Toast.jsx              # Toast notifications
│   ├── FeedbackForm.jsx           # Feedback submission modal
│   ├── SubjectList.jsx            # Subject browsing & enrollment
│   ├── SubjectCard.jsx            # Subject card component
│   ├── SubjectDetails.jsx         # Subject detail modal
│   ├── ProgramL.jsx               # Program list view
│   ├── ProgramC.jsx               # Program card component
│   ├── ProgramDetails.jsx         # Program detail modal
│   └── FilterBar.jsx              # Filtering component
├── services/
│   ├── api.js                     # API service & authentication
│   └── weather.js                 # Weather service
├── hooks/
│   └── useAsyncData.js            # Data fetching hook
├── data/
│   ├── mockData.js                # Mock data definitions
│   ├── programs.json              # Programs data
│   └── subjects.json              # Subjects data
├── App.jsx                        # Main app component
├── main.jsx                       # React entry point
├── App.css                        # App styling
└── index.css                      # Global styles
```

## 💾 Data Storage

The app uses **localStorage** for data persistence:

- `auth_token` - JWT authentication token
- `auth_user` - Current logged-in user info
- `programs` - Program list data
- `subjects` - Subject list data
- `feedbacks` - All submitted feedbacks
- `user_{id}_subjects` - Student's enrolled subjects
- `teacher_{id}_applied_subjects` - Teacher's applied subjects
- `teacher_{id}_attendance` - Teacher's attendance records
- `student_{id}_attendance` - Student's attendance records
- `registered_users` - New user registrations

## 🎨 Theme & Styling

The app uses a **dark theme** with CSS custom properties for easy customization:

```css
--bg: #0a0e27
--surface: #141829
--surface2: #1e2139
--accent: #4f8ef7
--accent2: #7c5cfc
--text: #e8ecf8
--muted: #888da8
--border: #2d3548
--green: #3ecf8e
--red: #ef4444
```

## ✅ Tips

- Sidebar toggle works on both **desktop and mobile**
- Charts are styled for dark themes with white text for visibility
- All data is stored in browser localStorage (no backend required for demo)
- Feedback form validates email from user profile
- Attendance can only be marked once per subject per day
- Teacher can apply for multiple subjects from different programs

## 🔐 Authentication

The app supports:
- **Mock accounts** (for development/testing)
- **Registered users** (stored in localStorage)
- **Real API integration** (when backend is available)

Credentials from the .env file are used to connect to Laravel backend. Without a backend, the app falls back to mock data and localStorage.

## 📝 Notes

- This is a **frontend-only** React application
- All data modifications (add/remove programs, subjects, feedback) are persisted to localStorage
- For production use, connect to a Laravel or similar backend API
- The app is fully responsive and works on mobile, tablet, and desktop devices

---

For any issues or feature requests, please refer to the project documentation or contact the development team!