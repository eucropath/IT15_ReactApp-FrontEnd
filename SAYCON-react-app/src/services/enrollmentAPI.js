// Enrollment System API Client
// Complete RESTful API integration for it15_enrollment_system backend

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:8000/api';

console.log('🔗 API Base URL:', API_BASE_URL);

// ==================== AUTHENTICATION ====================

export const authAPI = {
  // Login endpoint (if implemented in backend)
  login: async (email, password) => {
    try {
      const response = await fetch(`${API_BASE_URL}/login`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password }),
      });
      const data = await response.json();
      
      if (response.ok && data.token) {
        localStorage.setItem('auth_token', data.token);
        localStorage.setItem('auth_user', JSON.stringify(data.user));
        return data;
      }
      throw new Error(data.message || 'Login failed');
    } catch (error) {
      console.error('❌ Login Error:', error);
      throw error;
    }
  },

  // Logout
  logout: () => {
    localStorage.removeItem('auth_token');
    localStorage.removeItem('auth_user');
  },

  // Get current user
  getCurrentUser: () => {
    const user = localStorage.getItem('auth_user');
    return user ? JSON.parse(user) : null;
  },

  // Get auth token
  getToken: () => localStorage.getItem('auth_token'),
};

// ==================== STUDENTS API ====================

export const studentAPI = {
  /**
   * Get all students
   * GET /api/students
   */
  getAll: async () => {
    try {
      const response = await fetch(`${API_BASE_URL}/students`, {
        headers: getAuthHeaders(),
      });
      if (!response.ok) throw new Error(`HTTP ${response.status}`);
      const data = await response.json();
      console.log('✅ Students fetched:', data);
      return data;
    } catch (error) {
      console.error('❌ Get Students Error:', error);
      throw error;
    }
  },

  /**
   * Get single student by ID
   * GET /api/students/:id
   */
  getById: async (id) => {
    try {
      const response = await fetch(`${API_BASE_URL}/students/${id}`, {
        headers: getAuthHeaders(),
      });
      if (!response.ok) throw new Error(`HTTP ${response.status}`);
      const data = await response.json();
      return data;
    } catch (error) {
      console.error(`❌ Get Student ${id} Error:`, error);
      throw error;
    }
  },

  /**
   * Create new student
   * POST /api/students
   */
  create: async (studentData) => {
    try {
      const response = await fetch(`${API_BASE_URL}/students`, {
        method: 'POST',
        headers: getAuthHeaders(),
        body: JSON.stringify(studentData),
      });
      if (!response.ok) {
        const error = await response.json();
        throw new Error(error.message || 'Failed to create student');
      }
      const data = await response.json();
      console.log('✅ Student created:', data);
      return data;
    } catch (error) {
      console.error('❌ Create Student Error:', error);
      throw error;
    }
  },

  /**
   * Update student
   * PUT /api/students/:id
   */
  update: async (id, studentData) => {
    try {
      const response = await fetch(`${API_BASE_URL}/students/${id}`, {
        method: 'PUT',
        headers: getAuthHeaders(),
        body: JSON.stringify(studentData),
      });
      if (!response.ok) throw new Error(`HTTP ${response.status}`);
      const data = await response.json();
      console.log(`✅ Student ${id} updated:`, data);
      return data;
    } catch (error) {
      console.error(`❌ Update Student ${id} Error:`, error);
      throw error;
    }
  },

  /**
   * Delete student
   * DELETE /api/students/:id
   */
  delete: async (id) => {
    try {
      const response = await fetch(`${API_BASE_URL}/students/${id}`, {
        method: 'DELETE',
        headers: getAuthHeaders(),
      });
      if (!response.ok) throw new Error(`HTTP ${response.status}`);
      console.log(`✅ Student ${id} deleted`);
      return { success: true };
    } catch (error) {
      console.error(`❌ Delete Student ${id} Error:`, error);
      throw error;
    }
  },
};

// ==================== COURSES API ====================

export const courseAPI = {
  /**
   * Get all courses
   * GET /api/courses
   */
  getAll: async () => {
    try {
      const response = await fetch(`${API_BASE_URL}/courses`, {
        headers: getAuthHeaders(),
      });
      if (!response.ok) throw new Error(`HTTP ${response.status}`);
      const data = await response.json();
      console.log('✅ Courses fetched:', data);
      return data;
    } catch (error) {
      console.error('❌ Get Courses Error:', error);
      throw error;
    }
  },

  /**
   * Get single course by ID
   * GET /api/courses/:id
   */
  getById: async (id) => {
    try {
      const response = await fetch(`${API_BASE_URL}/courses/${id}`, {
        headers: getAuthHeaders(),
      });
      if (!response.ok) throw new Error(`HTTP ${response.status}`);
      const data = await response.json();
      return data;
    } catch (error) {
      console.error(`❌ Get Course ${id} Error:`, error);
      throw error;
    }
  },

  /**
   * Create new course
   * POST /api/courses
   */
  create: async (courseData) => {
    try {
      const response = await fetch(`${API_BASE_URL}/courses`, {
        method: 'POST',
        headers: getAuthHeaders(),
        body: JSON.stringify(courseData),
      });
      if (!response.ok) {
        const error = await response.json();
        throw new Error(error.message || 'Failed to create course');
      }
      const data = await response.json();
      console.log('✅ Course created:', data);
      return data;
    } catch (error) {
      console.error('❌ Create Course Error:', error);
      throw error;
    }
  },

  /**
   * Update course
   * PUT /api/courses/:id
   */
  update: async (id, courseData) => {
    try {
      const response = await fetch(`${API_BASE_URL}/courses/${id}`, {
        method: 'PUT',
        headers: getAuthHeaders(),
        body: JSON.stringify(courseData),
      });
      if (!response.ok) throw new Error(`HTTP ${response.status}`);
      const data = await response.json();
      console.log(`✅ Course ${id} updated:`, data);
      return data;
    } catch (error) {
      console.error(`❌ Update Course ${id} Error:`, error);
      throw error;
    }
  },

  /**
   * Delete course
   * DELETE /api/courses/:id
   */
  delete: async (id) => {
    try {
      const response = await fetch(`${API_BASE_URL}/courses/${id}`, {
        method: 'DELETE',
        headers: getAuthHeaders(),
      });
      if (!response.ok) throw new Error(`HTTP ${response.status}`);
      console.log(`✅ Course ${id} deleted`);
      return { success: true };
    } catch (error) {
      console.error(`❌ Delete Course ${id} Error:`, error);
      throw error;
    }
  },
};

// ==================== ENROLLMENTS API ====================

export const enrollmentAPI = {
  /**
   * Get all enrollments
   * GET /api/enrollments
   */
  getAll: async () => {
    try {
      const response = await fetch(`${API_BASE_URL}/enrollments`, {
        headers: getAuthHeaders(),
      });
      if (!response.ok) throw new Error(`HTTP ${response.status}`);
      const data = await response.json();
      console.log('✅ Enrollments fetched:', data);
      return data;
    } catch (error) {
      console.error('❌ Get Enrollments Error:', error);
      throw error;
    }
  },

  /**
   * Enroll student in course
   * POST /api/enrollments
   * Body: { student_id, course_id }
   */
  enroll: async (studentId, courseId) => {
    try {
      const response = await fetch(`${API_BASE_URL}/enrollments`, {
        method: 'POST',
        headers: getAuthHeaders(),
        body: JSON.stringify({ student_id: studentId, course_id: courseId }),
      });
      if (!response.ok) {
        const error = await response.json();
        throw new Error(error.message || 'Failed to enroll student');
      }
      const data = await response.json();
      console.log('✅ Enrollment created:', data);
      return data;
    } catch (error) {
      console.error('❌ Enroll Error:', error);
      throw error;
    }
  },

  /**
   * Remove enrollment
   * DELETE /api/enrollments/:id
   */
  unenroll: async (enrollmentId) => {
    try {
      const response = await fetch(`${API_BASE_URL}/enrollments/${enrollmentId}`, {
        method: 'DELETE',
        headers: getAuthHeaders(),
      });
      if (!response.ok) throw new Error(`HTTP ${response.status}`);
      console.log(`✅ Enrollment ${enrollmentId} deleted`);
      return { success: true };
    } catch (error) {
      console.error(`❌ Unenroll Error:`, error);
      throw error;
    }
  },
};

// ==================== HELPER FUNCTIONS ====================

/**
 * Get authorization headers with token
 */
function getAuthHeaders() {
  const token = authAPI.getToken();
  return {
    'Content-Type': 'application/json',
    ...(token && { Authorization: `Bearer ${token}` }),
  };
}

/**
 * Handle API errors uniformly
 */
export const handleAPIError = (error) => {
  if (error.response?.status === 401) {
    authAPI.logout();
    window.location.href = '/login';
    return 'Your session has expired. Please log in again.';
  }
  return error.message || 'An error occurred. Please try again.';
};

// ==================== EXPORT SUMMARY ====================
/*
 * USAGE EXAMPLES:
 * 
 * Students:
 *   await studentAPI.getAll()
 *   await studentAPI.getById(1)
 *   await studentAPI.create({ student_number: '2024001', first_name: 'John', last_name: 'Doe', email: 'john@example.com' })
 *   await studentAPI.update(1, { first_name: 'Jane' })
 *   await studentAPI.delete(1)
 * 
 * Courses:
 *   await courseAPI.getAll()
 *   await courseAPI.getById(1)
 *   await courseAPI.create({ course_code: 'CS101', course_name: 'Intro to CS', capacity: 30 })
 *   await courseAPI.update(1, { capacity: 35 })
 *   await courseAPI.delete(1)
 * 
 * Enrollments:
 *   await enrollmentAPI.getAll()
 *   await enrollmentAPI.enroll(1, 1)
 *   await enrollmentAPI.unenroll(1)
 * 
 * Auth:
 *   await authAPI.login('email@example.com', 'password')
 *   authAPI.logout()
 *   authAPI.getCurrentUser()
 *   authAPI.getToken()
 */
