// API service for connecting to Laravel backend
const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:8000/api';

console.log('API Base URL:', API_BASE_URL);

// Helper function to get auth token
const getAuthToken = () => localStorage.getItem('auth_token');

// Helper function to make authenticated requests
const apiRequest = async (endpoint, options = {}) => {
  const url = `${API_BASE_URL}${endpoint}`;
  const token = getAuthToken();

  const config = {
    method: options.method || 'GET',
    headers: {
      'Content-Type': 'application/json',
      ...(token && { Authorization: `Bearer ${token}` }),
      ...options.headers,
    },
    ...(options.body && { body: JSON.stringify(options.body) }),
    ...options,
  };

  try {
    const response = await fetch(url, config);
    
    // Try to parse JSON response
    let jsonResponse;
    try {
      jsonResponse = await response.json();
    } catch (parseError) {
      // If JSON parsing fails, throw an error about the response
      throw new Error(`Invalid response from server: ${response.statusText || 'Unknown error'}`);
    }

    if (!response.ok) {
      if (response.status === 401) {
        localStorage.removeItem('auth_token');
        localStorage.removeItem('auth_user');
        window.location.href = '/login';
        throw new Error('Unauthorized');
      }
      // Laravel validation errors come back as { errors: { field: [...] } }
      // Surface the first validation message if present
      if (jsonResponse.errors) {
        const firstField = Object.keys(jsonResponse.errors)[0];
        const firstMessage = jsonResponse.errors[firstField][0];
        throw new Error(firstMessage);
      }
      throw new Error(jsonResponse.message || `API Error: ${response.status} ${response.statusText}`);
    }

    // Laravel API returns { success, message, data }
    return jsonResponse.data || jsonResponse;
  } catch (error) {
    console.error('API Request Error:', error);
    throw error;
  }
};

export { apiRequest };

// Mock user data for testing
const mockUsers = {
  admin: {
    id: 1,
    username: 'admin',
    password: 'admin123',
    name: 'Dr. Maria Admin',
    email: 'admin@saycon.edu',
    role: 'admin',
    avatar: 'https://ui-avatars.com/api/?name=Maria+Admin&background=ff6b6b&color=fff'
  },
  teacher: {
    id: 2,
    username: 'teacher',
    password: 'teacher123',
    name: 'Prof. Juan Garcia',
    email: 'juan.garcia@saycon.edu',
    role: 'teacher',
    department: 'Information Technology',
    avatar: 'https://ui-avatars.com/api/?name=Juan+Garcia&background=4ecdc4&color=fff'
  },
  student: {
    id: 3,
    username: 'student',
    password: 'student123',
    name: 'Ana Santos',
    email: 'ana.santos@saycon.edu',
    role: 'student',
    studentId: 'CS-2021-0001',
    program: 'BSCS',
    year: '3rd Year',
    avatar: 'https://ui-avatars.com/api/?name=Ana+Santos&background=95e1d3&color=fff'
  }
};

// Helper to generate mock token
const generateMockToken = (username) => {
  const timestamp = Date.now();
  return `mock_token_${username}_${timestamp}_${Math.random().toString(36).substr(2, 9)}`;
};

// Authentication endpoints

// Login with username (not email) - with mock data fallback
export const login = async (username, password) => {
  // First, try API authentication
  try {
    const response = await apiRequest('/auth/login', {
      method: 'POST',
      body: { username, password },
    });

    // Response structure: { user: {...}, token: "...", token_type: "Bearer" }
    if (response && response.user && response.token) {
      localStorage.setItem('auth_token', response.token);
      localStorage.setItem('auth_user', JSON.stringify(response.user));
      return response;
    } else if (response && response.user) {
      // If we have a user but no token, use mock token
      const token = generateMockToken(username);
      localStorage.setItem('auth_token', token);
      localStorage.setItem('auth_user', JSON.stringify(response.user));
      return {
        user: response.user,
        token: token,
        token_type: 'Bearer'
      };
    } else {
      throw new Error('Invalid response from server');
    }
  } catch (apiError) {
    console.warn('API authentication failed, attempting mock authentication...', apiError.message);
    
    // Mock authentication fallback
    const mockUser = mockUsers[username];
    if (mockUser && mockUser.password === password) {
      const token = generateMockToken(username);
      const userWithoutPassword = { ...mockUser };
      delete userWithoutPassword.password;
      
      localStorage.setItem('auth_token', token);
      localStorage.setItem('auth_user', JSON.stringify(userWithoutPassword));
      
      console.log('✓ Mock authentication successful for:', username);
      return {
        user: userWithoutPassword,
        token: token,
        token_type: 'Bearer',
        isMock: true
      };
    }
    
    // If both API and mock fail, throw error
    throw new Error('Invalid username or password');
  }
};

// Register new user with username, email (Gmail required), password and role
export const register = async (username, email, password, role = 'student') => {
  // First, try API registration
  try {
    const response = await apiRequest('/auth/register', {
      method: 'POST',
      body: {
        username,
        email,
        password,
        role,
      },
    });

    // Response structure: { user: {...}, token: "...", token_type: "Bearer" }
    if (response && response.user && response.token) {
      localStorage.setItem('auth_token', response.token);
      localStorage.setItem('auth_user', JSON.stringify(response.user));
      return response;
    } else if (response && response.user) {
      // If we have a user but no token, use mock token
      const token = generateMockToken(username);
      localStorage.setItem('auth_token', token);
      localStorage.setItem('auth_user', JSON.stringify(response.user));
      return {
        user: response.user,
        token: token,
        token_type: 'Bearer'
      };
    } else {
      throw new Error('Invalid response from server');
    }
  } catch (apiError) {
    console.warn('API registration failed, attempting mock registration...', apiError.message);
    
    // Mock registration fallback - create a simple user object
    const newUser = {
      id: Math.floor(Math.random() * 10000) + 100,
      username: username,
      email: email,
      name: username.charAt(0).toUpperCase() + username.slice(1),
      role: role,
      avatar: `https://ui-avatars.com/api/?name=${username}&background=random&color=fff`
    };
    
    const token = generateMockToken(username);
    localStorage.setItem('auth_token', token);
    localStorage.setItem('auth_user', JSON.stringify(newUser));
    
    console.log('✓ Mock registration successful for:', username);
    return {
      user: newUser,
      token: token,
      token_type: 'Bearer',
      message: 'Account created successfully (mock mode)',
      isMock: true
    };
  }
};

export const logout = async () => {
  try {
    await apiRequest('/auth/logout', { method: 'POST' });
  } finally {
    localStorage.removeItem('auth_token');
    localStorage.removeItem('auth_user');
    window.location.href = '/login';
  }
};

export const getProfile = async () => {
  return apiRequest('/auth/profile');
};

export const refreshToken = async () => {
  try {
    const response = await apiRequest('/auth/refresh', { method: 'POST' });
    if (response.token) {
      localStorage.setItem('auth_token', response.token);
    }
    return response;
  } catch (error) {
    console.error('Token refresh error:', error);
    throw error;
  }
};

// Student endpoints
export const getStudents = async (perPage = 15) => {
  return apiRequest(`/students?per_page=${perPage}`);
};

export const getStudent = async (id) => {
  return apiRequest(`/students/${id}`);
};

export const createStudent = async (studentData) => {
  return apiRequest('/students', {
    method: 'POST',
    body: studentData,
  });
};

export const updateStudent = async (id, studentData) => {
  return apiRequest(`/students/${id}`, {
    method: 'PUT',
    body: studentData,
  });
};

export const deleteStudent = async (id) => {
  return apiRequest(`/students/${id}`, { method: 'DELETE' });
};

export const getStudentCourses = async (id) => {
  return apiRequest(`/students/${id}/courses`);
};

export const getStudentEnrollments = async (id) => {
  return apiRequest(`/students/${id}/enrollments`);
};

// Course endpoints
export const getCourses = async (perPage = 15) => {
  return apiRequest(`/courses?per_page=${perPage}`);
};

export const getCourse = async (id) => {
  return apiRequest(`/courses/${id}`);
};

export const createCourse = async (courseData) => {
  return apiRequest('/courses', {
    method: 'POST',
    body: courseData,
  });
};

export const updateCourse = async (id, courseData) => {
  return apiRequest(`/courses/${id}`, {
    method: 'PUT',
    body: courseData,
  });
};

export const deleteCourse = async (id) => {
  return apiRequest(`/courses/${id}`, { method: 'DELETE' });
};

export const getCourseStudents = async (id) => {
  return apiRequest(`/courses/${id}/students`);
};

export const getCourseEnrollments = async (id) => {
  return apiRequest(`/courses/${id}/enrollments`);
};

// Enrollment endpoints
export const getEnrollments = async (perPage = 15) => {
  return apiRequest(`/enrollments?per_page=${perPage}`);
};

export const getEnrollment = async (id) => {
  return apiRequest(`/enrollments/${id}`);
};

export const createEnrollment = async (enrollmentData) => {
  return apiRequest('/enrollments', {
    method: 'POST',
    body: enrollmentData,
  });
};

export const updateEnrollment = async (id, enrollmentData) => {
  return apiRequest(`/enrollments/${id}`, {
    method: 'PUT',
    body: enrollmentData,
  });
};

export const deleteEnrollment = async (id) => {
  return apiRequest(`/enrollments/${id}`, { method: 'DELETE' });
};

export const fetchPrograms = async () => {
  try {
    return await apiRequest('/programs');
  } catch (error) {
    console.warn('API unavailable, using mock data:', error.message);
    const { programs } = await import('../data/mockData');
    return programs;
  }
};

export const fetchSubjects = async () => {
  try {
    return await apiRequest('/subjects');
  } catch (error) {
    console.warn('API unavailable, using mock data:', error.message);
    const { subjects } = await import('../data/mockData');
    return subjects;
  }
};

export const fetchEnrollmentData = async () => {
  try {
    return await apiRequest('/enrollments/chart');
  } catch (error) {
    console.warn('API unavailable, using mock data:', error.message);
    return [
      { month: 'Jan', enrollments: 120 },
      { month: 'Feb', enrollments: 150 },
      { month: 'Mar', enrollments: 180 },
      { month: 'Apr', enrollments: 200 },
      { month: 'May', enrollments: 220 },
      { month: 'Jun', enrollments: 250 },
      { month: 'Jul', enrollments: 270 },
      { month: 'Aug', enrollments: 300 },
      { month: 'Sep', enrollments: 280 },
      { month: 'Oct', enrollments: 320 },
      { month: 'Nov', enrollments: 350 },
      { month: 'Dec', enrollments: 380 },
    ];
  }
};

export const fetchAttendanceData = async () => {
  try {
    return await apiRequest('/attendance/chart');
  } catch (error) {
    console.warn('API unavailable, using mock data:', error.message);
    return [
      { day: 'Mon', attendance: 85 },
      { day: 'Tue', attendance: 90 },
      { day: 'Wed', attendance: 88 },
      { day: 'Thu', attendance: 92 },
      { day: 'Fri', attendance: 95 },
      { day: 'Sat', attendance: 70 },
      { day: 'Sun', attendance: 60 },
    ];
  }
};

export const fetchCourseDistribution = async () => {
  try {
    return await apiRequest('/courses/distribution');
  } catch (error) {
    console.warn('API unavailable, using mock data:', error.message);
    return [
      { name: 'BSIT', value: 150 },
      { name: 'BSCS', value: 120 },
      { name: 'BSN', value: 100 },
      { name: 'BSA', value: 80 },
      { name: 'BSECE', value: 60 },
      { name: 'BSPSYCH', value: 40 },
      { name: 'DIT', value: 30 },
      { name: 'Others', value: 20 },
    ];
  }
};

// Calendar API endpoints
export const fetchCalendarEvents = async () => {
  try {
    return await apiRequest('/calendar/events');
  } catch (error) {
    console.warn('Calendar API unavailable, using mock data:', error.message);
    return [];
  }
};

export const createCalendarEvent = async (eventData) => {
  try {
    return await apiRequest('/calendar/events', {
      method: 'POST',
      body: eventData,
    });
  } catch (error) {
    console.warn('Failed to create event:', error.message);
    throw error;
  }
};

export const updateCalendarEvent = async (eventId, eventData) => {
  try {
    return await apiRequest(`/calendar/events/${eventId}`, {
      method: 'PUT',
      body: eventData,
    });
  } catch (error) {
    console.warn('Failed to update event:', error.message);
    throw error;
  }
};

export const deleteCalendarEvent = async (eventId) => {
  try {
    return await apiRequest(`/calendar/events/${eventId}`, {
      method: 'DELETE',
    });
  } catch (error) {
    console.warn('Failed to delete event:', error.message);
    throw error;
  }
};

export const searchCalendarEvents = async (query) => {
  try {
    return await apiRequest(`/calendar/events/search?q=${encodeURIComponent(query)}`);
  } catch (error) {
    console.warn('Search failed:', error.message);
    return [];
  }
};

export const fetchStudentMarks = async (studentId) => {
  try {
    return await apiRequest(`/calendar/marks/${studentId}`);
  } catch (error) {
    console.warn('Failed to fetch marks:', error.message);
    return [];
  }
};

export const recordMark = async (markData) => {
  try {
    return await apiRequest('/calendar/marks', {
      method: 'POST',
      body: markData,
    });
  } catch (error) {
    console.warn('Failed to record mark:', error.message);
    throw error;
  }
};

// School Day endpoints
export const getSchoolDays = async (perPage = 15) => {
  return apiRequest(`/school-days?per_page=${perPage}`);
};

export const getSchoolDay = async (id) => {
  return apiRequest(`/school-days/${id}`);
};

export const createSchoolDay = async (schoolDayData) => {
  return apiRequest('/school-days', {
    method: 'POST',
    body: schoolDayData,
  });
};

export const updateSchoolDay = async (id, schoolDayData) => {
  return apiRequest(`/school-days/${id}`, {
    method: 'PUT',
    body: schoolDayData,
  });
};

export const deleteSchoolDay = async (id) => {
  return apiRequest(`/school-days/${id}`, { method: 'DELETE' });
};

export const getSchoolDaysByRange = async (startDate, endDate) => {
  return apiRequest('/school-days/by-range', {
    method: 'GET',
    body: { start_date: startDate, end_date: endDate },
  });
};

export const getActiveSchoolDays = async () => {
  return apiRequest('/school-days/active/days');
};