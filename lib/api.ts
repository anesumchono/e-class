import axios from 'axios'

const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:8000/api'

// Create axios instance with default config
export const api = axios.create({
  baseURL: API_URL,
  headers: {
    'Content-Type': 'application/json',
    'Accept': 'application/json',
  },
  withCredentials: true, // For Laravel Sanctum
})

// Request interceptor for adding auth token
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('auth_token')
    if (token) {
      config.headers.Authorization = `Bearer ${token}`
    }
    return config
  },
  (error) => Promise.reject(error)
)

// Response interceptor for handling errors
api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      localStorage.removeItem('auth_token')
      window.location.href = '/'
    }
    return Promise.reject(error)
  }
)

// Auth API
export const authAPI = {
  login: (identifier: string, password: string, faculty?: string) =>
    api.post('', { identifier, password, faculty, action: 'login' }),
  
  register: (data: {
    name: string
    email: string
    password: string
    password_confirmation: string
    role: 'hod' | 'lecturer' | 'student' | 'librarian'
    department?: string
    student_id?: string // Required for students
    date_of_birth?: string // Required for students
    intake?: string // Required for students
    id_number?: string // Required for staff
    ec_number?: string // Required for staff
    faculty?: string // Required for staff
  }) => api.post('', { ...data, action: 'register' }),
  
  logout: () => api.post('', { action: 'logout' }),
  
  getUser: () => api.get('?action=user'),
}

// Users API
export const usersAPI = {
  getAll: () => api.get('/users'),
  getById: (id: string) => api.get(`/users/${id}`),
  create: (data: any) => api.post('/users', data),
  update: (id: string, data: any) => api.put(`/users/${id}`, data),
  delete: (id: string) => api.delete(`/users/${id}`),
}

// Departments API
export const departmentsAPI = {
  getAll: () => api.get('/departments'),
  getById: (id: string) => api.get(`/departments/${id}`),
  create: (data: any) => api.post('/departments', data),
  update: (id: string, data: any) => api.put(`/departments/${id}`, data),
  delete: (id: string) => api.delete(`/departments/${id}`),
}

// Subjects API
export const subjectsAPI = {
  getAll: () => api.get('/subjects'),
  getById: (id: string) => api.get(`/subjects/${id}`),
  getByDepartment: (departmentId: string) => api.get(`/departments/${departmentId}/subjects`),
  create: (data: any) => api.post('/subjects', data),
  update: (id: string, data: any) => api.put(`/subjects/${id}`, data),
  delete: (id: string) => api.delete(`/subjects/${id}`),
}

// Modules API
export const modulesAPI = {
  getAll: () => api.get('/modules'),
  getById: (id: string) => api.get(`/modules/${id}`),
  getBySubject: (subjectId: string) => api.get(`/subjects/${subjectId}/modules`),
  getActive: () => api.get('/modules/active'), // Get only active modules
  getByLecturer: (lecturerId: string) => api.get(`/lecturers/${lecturerId}/modules`), // Lecturer's active modules
  create: (data: any) => api.post('/modules', data),
  update: (id: string, data: any) => api.put(`/modules/${id}`, data),
  delete: (id: string) => api.delete(`/modules/${id}`),
  activate: (id: string) => api.post(`/modules/${id}/activate`), // HOD activates module
  deactivate: (id: string) => api.post(`/modules/${id}/deactivate`), // HOD deactivates module
  assignLecturer: (id: string, lecturerId: string) => 
    api.post(`/modules/${id}/assign-lecturer`, { lecturer_id: lecturerId }),
}

// Classes API
export const classesAPI = {
  getAll: () => api.get('/classes'),
  getById: (id: string) => api.get(`/classes/${id}`),
  getByLecturer: (lecturerId: string) => api.get(`/lecturers/${lecturerId}/classes`),
  getByStudent: (studentId: string) => api.get(`/students/${studentId}/classes`),
  getStudents: (classId: string) => api.get(`/classes/${classId}/students`), // Get enrolled students
  create: (data: any) => api.post('/classes', data),
  update: (id: string, data: any) => api.put(`/classes/${id}`, data),
  delete: (id: string) => api.delete(`/classes/${id}`),
}

// Enrollments API
export const enrollmentsAPI = {
  enroll: (classId: string, studentId: string) => 
    api.post('/enrollments', { class_id: classId, student_id: studentId }),
  unenroll: (id: string) => api.delete(`/enrollments/${id}`),
  getByClass: (classId: string) => api.get(`/classes/${classId}/enrollments`),
}

// Notes API
export const notesAPI = {
  getByClass: (classId: string) => api.get(`/classes/${classId}/notes`),
  getById: (id: string) => api.get(`/notes/${id}`),
  create: (data: any) => api.post('/notes', data),
  update: (id: string, data: any) => api.put(`/notes/${id}`, data),
  delete: (id: string) => api.delete(`/notes/${id}`),
}

// Assignments API
export const assignmentsAPI = {
  getByClass: (classId: string) => api.get(`/classes/${classId}/assignments`),
  getById: (id: string) => api.get(`/assignments/${id}`),
  create: (data: any) => api.post('/assignments', data),
  update: (id: string, data: any) => api.put(`/assignments/${id}`, data),
  delete: (id: string) => api.delete(`/assignments/${id}`),
}

// Assignment Submissions API
export const submissionsAPI = {
  getByAssignment: (assignmentId: string) => api.get(`/assignments/${assignmentId}/submissions`),
  getByStudent: (studentId: string) => api.get(`/students/${studentId}/submissions`),
  submit: (data: any) => api.post('/submissions', data),
  grade: (id: string, grade: number, feedback: string) => 
    api.put(`/submissions/${id}/grade`, { grade, feedback }),
}

// Tests API
export const testsAPI = {
  getByClass: (classId: string) => api.get(`/classes/${classId}/tests`),
  getById: (id: string) => api.get(`/tests/${id}`),
  create: (data: any) => api.post('/tests', data),
  update: (id: string, data: any) => api.put(`/tests/${id}`, data),
  delete: (id: string) => api.delete(`/tests/${id}`),
}

// Test Submissions API
export const testSubmissionsAPI = {
  getByTest: (testId: string) => api.get(`/tests/${testId}/submissions`),
  submit: (data: any) => api.post('/test-submissions', data),
  grade: (id: string, score: number) => api.put(`/test-submissions/${id}/grade`, { score }),
}

// Library Resources API
export const libraryAPI = {
  getAll: () => api.get('/library-resources'),
  getById: (id: string) => api.get(`/library-resources/${id}`),
  search: (query: string) => api.get(`/library-resources/search?q=${query}`),
  create: (data: any) => api.post('/library-resources', data),
  update: (id: string, data: any) => api.put(`/library-resources/${id}`, data),
  delete: (id: string) => api.delete(`/library-resources/${id}`),
}
