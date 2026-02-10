import type {
  User,
  Department,
  Subject,
  Module,
  Class,
  ClassEnrollment,
  Note,
  Assignment,
  AssignmentSubmission,
  Test,
  LibraryResource,
} from "./types"

export const mockUsers: User[] = [
  {
    id: "1",
    ecNumber: "HOD001",
    name: "Dr. James Moyo",
    email: "j.moyo@college.edu",
    role: "hod",
    department: "Computer Science",
  },
  {
    id: "2",
    ecNumber: "LEC001",
    name: "Mr. Peter Ncube",
    email: "p.ncube@college.edu",
    role: "lecturer",
    department: "Computer Science",
  },
  {
    id: "3",
    ecNumber: "LEC002",
    name: "Mrs. Sarah Dube",
    email: "s.dube@college.edu",
    role: "lecturer",
    department: "Computer Science",
  },
  {
    id: "4",
    ecNumber: "STU001",
    name: "Tendai Musara",
    email: "t.musara@student.edu",
    role: "student",
    department: "Computer Science",
  },
  {
    id: "5",
    ecNumber: "STU002",
    name: "Grace Chikwanda",
    email: "g.chikwanda@student.edu",
    role: "student",
    department: "Computer Science",
  },
  {
    id: "6",
    ecNumber: "STU003",
    name: "Brian Mutasa",
    email: "b.mutasa@student.edu",
    role: "student",
    department: "Computer Science",
  },
  {
    id: "7",
    ecNumber: "LIB001",
    name: "Ms. Ruth Banda",
    email: "r.banda@college.edu",
    role: "librarian",
  },
]

export const mockDepartments: Department[] = [
  { id: "1", name: "Computer Science", hodId: "1" },
  { id: "2", name: "Mathematics", hodId: "2" },
  { id: "3", name: "Physics", hodId: "3" },
]

export const mockSubjects: Subject[] = [
  { id: "1", name: "Introduction to Programming", code: "CS101", departmentId: "1" },
  { id: "2", name: "Database Systems", code: "CS201", departmentId: "1" },
  { id: "3", name: "Web Development", code: "CS301", departmentId: "1" },
  { id: "4", name: "Data Structures", code: "CS202", departmentId: "1" },
]

export const mockModules: Module[] = [
  { id: "1", name: "Python Basics", code: "CS101-M1", subjectId: "1", lecturerId: "2" },
  { id: "2", name: "SQL Fundamentals", code: "CS201-M1", subjectId: "2", lecturerId: "2" },
  { id: "3", name: "Frontend Development", code: "CS301-M1", subjectId: "3", lecturerId: "3" },
  { id: "4", name: "Backend Development", code: "CS301-M2", subjectId: "3", lecturerId: "3" },
  { id: "5", name: "Arrays and Lists", code: "CS202-M1", subjectId: "4" },
]

export const mockClasses: Class[] = [
  {
    id: "1",
    name: "Python Programming 2024",
    code: "PY2024A",
    moduleId: "1",
    lecturerId: "2",
    description: "Learn Python programming from scratch",
    createdAt: "2024-01-15",
  },
  {
    id: "2",
    name: "SQL Mastery",
    code: "SQL2024",
    moduleId: "2",
    lecturerId: "2",
    description: "Master database queries and design",
    createdAt: "2024-01-20",
  },
  {
    id: "3",
    name: "React Fundamentals",
    code: "REACT24",
    moduleId: "3",
    lecturerId: "3",
    description: "Build modern web applications with React",
    createdAt: "2024-02-01",
  },
]

export const mockEnrollments: ClassEnrollment[] = [
  { id: "1", classId: "1", studentId: "4", enrolledAt: "2024-01-16" },
  { id: "2", classId: "1", studentId: "5", enrolledAt: "2024-01-17" },
  { id: "3", classId: "2", studentId: "4", enrolledAt: "2024-01-21" },
  { id: "4", classId: "3", studentId: "5", enrolledAt: "2024-02-02" },
  { id: "5", classId: "3", studentId: "6", enrolledAt: "2024-02-03" },
]

export const mockNotes: Note[] = [
  {
    id: "1",
    classId: "1",
    title: "Introduction to Python",
    content: "Python is a high-level programming language known for its simplicity and readability...",
    createdAt: "2024-01-18",
  },
  {
    id: "2",
    classId: "1",
    title: "Variables and Data Types",
    content: "In Python, variables are containers for storing data values...",
    createdAt: "2024-01-25",
  },
  {
    id: "3",
    classId: "2",
    title: "SQL SELECT Statement",
    content: "The SELECT statement is used to select data from a database...",
    createdAt: "2024-01-22",
  },
]

export const mockAssignments: Assignment[] = [
  {
    id: "1",
    classId: "1",
    title: "Python Calculator",
    description: "Create a simple calculator that can perform basic arithmetic operations",
    dueDate: "2024-02-15",
    totalMarks: 100,
    createdAt: "2024-01-20",
  },
  {
    id: "2",
    classId: "1",
    title: "Python String Manipulation",
    description: "Write programs to manipulate strings including reversing, counting characters, etc.",
    dueDate: "2024-02-28",
    totalMarks: 50,
    createdAt: "2024-02-01",
  },
  {
    id: "3",
    classId: "2",
    title: "Database Design Project",
    description: "Design a database schema for a library management system",
    dueDate: "2024-03-01",
    totalMarks: 100,
    createdAt: "2024-02-05",
  },
]

export const mockSubmissions: AssignmentSubmission[] = [
  {
    id: "1",
    assignmentId: "1",
    studentId: "4",
    fileUrl: "/submissions/calc_tendai.py",
    submittedAt: "2024-02-14",
    grade: 85,
    feedback: "Good work! Consider adding error handling.",
  },
  {
    id: "2",
    assignmentId: "1",
    studentId: "5",
    fileUrl: "/submissions/calc_grace.py",
    submittedAt: "2024-02-15",
    grade: 92,
    feedback: "Excellent implementation!",
  },
]

export const mockTests: Test[] = [
  {
    id: "1",
    classId: "1",
    title: "Python Basics Quiz",
    description: "Test your knowledge of Python fundamentals",
    duration: 30,
    totalMarks: 50,
    startTime: "2024-02-20T09:00:00",
    endTime: "2024-02-20T10:00:00",
    questions: [
      {
        id: "q1",
        question: "What is the output of print(2 ** 3)?",
        type: "multiple_choice",
        options: ["6", "8", "9", "5"],
        correctAnswer: "8",
        marks: 10,
      },
      {
        id: "q2",
        question: "Python is a compiled language.",
        type: "true_false",
        correctAnswer: "false",
        marks: 10,
      },
      {
        id: "q3",
        question: "What keyword is used to define a function in Python?",
        type: "short_answer",
        correctAnswer: "def",
        marks: 10,
      },
    ],
  },
]

export const mockLibraryResources: LibraryResource[] = [
  {
    id: "1",
    title: "Introduction to Algorithms",
    author: "Thomas H. Cormen",
    type: "book",
    category: "Computer Science",
    available: true,
  },
  {
    id: "2",
    title: "Database System Concepts",
    author: "Abraham Silberschatz",
    type: "book",
    category: "Computer Science",
    available: true,
  },
  {
    id: "3",
    title: "Clean Code",
    author: "Robert C. Martin",
    type: "book",
    category: "Software Engineering",
    available: false,
  },
  {
    id: "4",
    title: "Machine Learning: A Probabilistic Perspective",
    author: "Kevin P. Murphy",
    type: "book",
    category: "Artificial Intelligence",
    available: true,
  },
]
