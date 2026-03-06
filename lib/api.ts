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
  login: (identifier: string, password: string, faculty?: string) => {
    const payload: any = { identifier, password, action: 'login' }
    if (faculty) {
      payload.faculty = faculty
    }
    return api.post('', payload)
  },
  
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
  
  getUser: () => api.get('?action=user'),
}

// Users API
export const usersAPI = {
  getAll: () => api.get('?action=users'),
  getById: (id: string) => api.get(`?action=user&id=${id}`),
  create: (data: any) => api.post('', { ...data, action: 'create-user' }),
  update: (id: string, data: any) => api.put('', { ...data, id, action: 'update-user' }),
  delete: (id: string) => api.delete(`?action=delete-user&id=${id}`),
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
  getAll: () => api.get('?action=subjects'),
  getById: (id: string) => api.get(`?action=subject&id=${id}`),
  getByDepartment: (departmentId: string) => api.get(`?action=subjects&department_id=${departmentId}`),
  create: (data: any) => api.post('', { ...data, action: 'create-subject' }),
  update: (id: string, data: any) => api.put('', { ...data, id, action: 'update-subject' }),
  delete: (id: string) => api.delete(`?action=delete-subject&id=${id}`),
}

// Modules API
export const modulesAPI = {
  getAll: () => api.get('?action=modules'),
  getById: (id: string) => api.get(`?action=module&id=${id}`),
  getBySubject: (subjectId: string) => api.get(`?action=modules&subject_id=${subjectId}`),
  getActive: () => api.get('?action=modules&active=1'),
  getByLecturer: (lecturerId: string) => api.get(`?action=modules&lecturer_id=${lecturerId}`),
  create: (data: any) => api.post('', { ...data, action: 'create-module' }),
  update: (id: string, data: any) => api.put('', { ...data, id, action: 'update-module' }),
  delete: (id: string) => api.delete(`?action=delete-module&id=${id}`),
  activate: (id: string) => api.post('', { id, action: 'activate-module' }),
  deactivate: (id: string) => api.post('', { id, action: 'deactivate-module' }),
  assignLecturer: (id: string, lecturerId: string) => 
    api.post('', { module_id: id, lecturer_id: lecturerId, action: 'assign-lecturer' }),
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
  getAll: () => api.get('?action=library-resources'),
  getById: (id: string) => api.get(`?action=library-resource&id=${id}`),
  search: (query: string) => api.get(`?action=library-resources&search=${query}`),
  create: (data: any) => api.post('', { ...data, action: 'library-resources' }),
  update: (id: string, data: any) => api.put('', { ...data, id, action: 'update-library-resource' }),
  delete: (id: string) => api.delete(`?action=library-resources&id=${id}`),
}
