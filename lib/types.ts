export type UserRole = "hod" | "lecturer" | "student" | "librarian"

// User interface with all properties
export interface User {
  id: string
  studentId?: string // For students only
  ecNumber?: string // For lecturers, HODs, librarians
  name: string
  email: string
  role: UserRole
  faculty?: string // For lecturers and HODs
  department?: string
  subject?: string // For Secondary faculty staff
  avatar?: string
}

export interface Department {
  id: string
  name: string
  hodId: string
}

export interface Subject {
  id: string
  name: string
  code: string
  departmentId: string
}

export interface Module {
  id: string
  name: string
  code: string
  description?: string
  subjectId: string
  lecturerId?: string
  isActive: boolean // HOD must activate before lecturer can use
  activatedAt?: string
  activatedBy?: string // HOD who activated
}

export interface Class {
  id: string
  name: string
  code: string
  moduleId: string
  lecturerId: string
  description?: string
  createdAt: string
}

export interface ClassEnrollment {
  id: string
  classId: string
  studentId: string
  enrolledAt: string
}

export interface Note {
  id: string
  classId: string
  title: string
  content: string
  fileUrl?: string
  createdAt: string
}

export interface Assignment {
  id: string
  classId: string
  title: string
  description: string
  dueDate: string
  totalMarks: number
  fileUrl?: string
  createdAt: string
}

export interface AssignmentSubmission {
  id: string
  assignmentId: string
  studentId: string
  fileUrl: string
  submittedAt: string
  grade?: number
  feedback?: string
}

export interface Test {
  id: string
  classId: string
  title: string
  description: string
  duration: number // in minutes
  totalMarks: number
  startTime: string
  endTime: string
  questions: TestQuestion[]
}

export interface TestQuestion {
  id: string
  question: string
  type: "multiple_choice" | "true_false" | "short_answer"
  options?: string[]
  correctAnswer: string
  marks: number
}

export interface TestSubmission {
  id: string
  testId: string
  studentId: string
  answers: { questionId: string; answer: string }[]
  submittedAt: string
  score?: number
}

export interface LibraryResource {
  id: string
  title: string
  author: string
  type: "book" | "journal" | "thesis" | "other"
  category: string
  available: boolean
  fileUrl?: string
}
