<?php
// Simple API Router for E-Classroom
// This file handles API requests without Laravel

// Disable all caching
header('Cache-Control: no-store, no-cache, must-revalidate, max-age=0');
header('Cache-Control: post-check=0, pre-check=0', false);
header('Pragma: no-cache');

header('Access-Control-Allow-Origin: http://localhost:3000');
header('Access-Control-Allow-Methods: GET, POST, PUT, DELETE, OPTIONS');
header('Access-Control-Allow-Headers: Content-Type, Authorization, Accept');
header('Access-Control-Allow-Credentials: true');
header('Content-Type: application/json');

// Clear OPcache for this file
if (function_exists('opcache_invalidate')) {
    opcache_invalidate(__FILE__, true);
}

// Handle preflight requests
if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
    http_response_code(200);
    exit();
}

// Database connection
$host = '127.0.0.1';
$dbname = 'e_classroom_db';
$username = 'root';
$password = ''; // Empty for XAMPP default

try {
    $pdo = new PDO("mysql:host=$host;dbname=$dbname;charset=utf8mb4", $username, $password);
    $pdo->setAttribute(PDO::ATTR_ERRMODE, PDO::ERRMODE_EXCEPTION);
} catch (PDOException $e) {
    http_response_code(500);
    echo json_encode(['error' => 'Database connection failed: ' . $e->getMessage()]);
    exit();
}

// Get request method and path
$method = $_SERVER['REQUEST_METHOD'];

// Get request body
$input = json_decode(file_get_contents('php://input'), true);

// Get action from input, POST, or query string (FormData sends via POST)
$action = $input['action'] ?? $_POST['action'] ?? $_GET['action'] ?? '';

// Merge POST data with input for FormData requests
if (!empty($_POST)) {
    $input = array_merge($input ?? [], $_POST);
}

// Route handling based on action
switch ($action) {
    case 'register':
        if ($method === 'POST') {
            handleRegister($pdo, $input);
        }
        break;
    
    case 'login':
        if ($method === 'POST') {
            handleLogin($pdo, $input);
        }
        break;
    
    case 'user':
    case 'users':
        if ($method === 'GET') {
            handleGetUsers($pdo);
        }
        break;
    
    case 'modules':
        if ($method === 'GET') {
            handleGetModules($pdo);
        }
        break;
    
    case 'subjects':
        if ($method === 'GET') {
            handleGetSubjects($pdo);
        }
        break;
    
    case 'assign-lecturer':
        if ($method === 'POST') {
            handleAssignLecturer($pdo, $input);
        }
        break;
    
    case 'library-resources':
        if ($method === 'GET') {
            handleGetLibraryResources($pdo);
        } elseif ($method === 'POST') {
            handleCreateLibraryResource($pdo, $input);
        } elseif ($method === 'DELETE') {
            handleDeleteLibraryResource($pdo, $_GET['id'] ?? null);
        }
        break;
    
    case 'upload-file':
        if ($method === 'POST') {
            handleFileUpload();
        }
        break;
    
    case 'check-student':
        if ($method === 'POST') {
            handleCheckStudent($pdo, $input);
        }
        break;
    
    case 'departments':
        if ($method === 'GET') {
            handleGetDepartments($pdo);
        }
        break;
    
    case 'create-module':
        if ($method === 'POST') {
            handleCreateModule($pdo, $input);
        }
        break;
    
    case 'classes':
        if ($method === 'GET') {
            handleGetClasses($pdo);
        } elseif ($method === 'POST') {
            handleCreateClass($pdo, $input);
        }
        break;
    
    case 'enroll-class':
        if ($method === 'POST') {
            handleEnrollClass($pdo, $input);
        }
        break;
    
    case 'class-students':
        if ($method === 'GET') {
            handleGetClassStudents($pdo);
        }
        break;
    
    case 'assignments':
        if ($method === 'GET') {
            handleGetAssignments($pdo);
        } elseif ($method === 'POST') {
            handleCreateAssignment($pdo, $input);
        } elseif ($method === 'DELETE') {
            handleDeleteAssignment($pdo, $_GET['id'] ?? null);
        }
        break;
    
    case 'submit-assignment':
        if ($method === 'POST') {
            handleSubmitAssignment($pdo, $input);
        }
        break;
    
    case 'grade-submission':
        if ($method === 'POST') {
            handleGradeSubmission($pdo, $input);
        }
        break;
    
    case 'submissions':
        if ($method === 'GET') {
            handleGetSubmissions($pdo);
        }
        break;
    
    case 'download-file':
        if ($method === 'GET') {
            handleDownloadFile();
        }
        break;
    
    default:
        http_response_code(404);
        echo json_encode(['error' => 'Endpoint not found', 'action' => $action, 'method' => $method]);
        break;
}

// Registration handler
function handleRegister($pdo, $input) {
    try {
        // Validate required fields
        if (empty($input['name']) || empty($input['email']) || empty($input['password'])) {
            http_response_code(422);
            echo json_encode(['message' => 'Name, email, and password are required']);
            return;
        }

        // Check if email exists
        $stmt = $pdo->prepare("SELECT id FROM users WHERE email = ?");
        $stmt->execute([$input['email']]);
        if ($stmt->fetch()) {
            http_response_code(422);
            echo json_encode(['message' => 'The email has already been taken.']);
            return;
        }

        // Hash password
        $hashedPassword = password_hash($input['password'], PASSWORD_BCRYPT);

        // Prepare data
        $role = $input['role'] ?? 'student';
        $studentId = $input['student_id'] ?? null;
        $idNumber = $input['id_number'] ?? null;
        $ecNumber = isset($input['ec_number']) ? strtoupper($input['ec_number']) : null;
        $faculty = isset($input['faculty']) ? ucwords(strtolower($input['faculty'])) : null;
        $dateOfBirth = $input['date_of_birth'] ?? null;
        $intake = $input['intake'] ?? null;
        $department = $input['department'] ?? null;
        $subject = $input['subject'] ?? null;

        // Check for duplicate student_id
        if ($studentId) {
            $stmt = $pdo->prepare("SELECT id FROM users WHERE student_id = ?");
            $stmt->execute([$studentId]);
            if ($stmt->fetch()) {
                http_response_code(422);
                echo json_encode(['message' => 'The student id has already been taken.']);
                return;
            }
        }

        // Check for duplicate id_number
        if ($idNumber) {
            $stmt = $pdo->prepare("SELECT id FROM users WHERE id_number = ?");
            $stmt->execute([$idNumber]);
            if ($stmt->fetch()) {
                http_response_code(422);
                echo json_encode(['message' => 'The ID number has already been taken.']);
                return;
            }
        }

        // Check for duplicate ec_number + faculty combination
        if ($ecNumber && $faculty) {
            $stmt = $pdo->prepare("SELECT id FROM users WHERE LOWER(ec_number) = LOWER(?) AND LOWER(faculty) = LOWER(?)");
            $stmt->execute([$ecNumber, $faculty]);
            if ($stmt->fetch()) {
                http_response_code(422);
                echo json_encode(['message' => 'This EC Number and Faculty combination already exists']);
                return;
            }
        }

        // Enforce one HOD per faculty+department (and per subject for Secondary)
        if ($role === 'hod' && $faculty) {
            if (strtolower($faculty) === 'secondary' && $subject) {
                $stmt = $pdo->prepare("SELECT id FROM users WHERE role = 'hod' AND LOWER(faculty) = LOWER(?) AND LOWER(subject) = LOWER(?)");
                $stmt->execute([$faculty, $subject]);
            } else {
                $stmt = $pdo->prepare("SELECT id FROM users WHERE role = 'hod' AND LOWER(faculty) = LOWER(?) AND LOWER(department) = LOWER(?)");
                $stmt->execute([$faculty, $department]);
            }
            if ($stmt->fetch()) {
                http_response_code(422);
                echo json_encode(['message' => 'An HOD already exists for this faculty/department. Only one HOD is allowed per department.']);
                return;
            }
        }

        // Insert user
        $stmt = $pdo->prepare("
            INSERT INTO users (student_id, id_number, ec_number, faculty, name, email, password, role, department, subject, date_of_birth, intake, is_registered, created_at, updated_at)
            VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, 1, NOW(), NOW())
        ");
        
        $stmt->execute([
            $studentId,
            $idNumber,
            $ecNumber,
            $faculty,
            $input['name'],
            $input['email'],
            $hashedPassword,
            $role,
            $department,
            $subject,
            $dateOfBirth,
            $intake
        ]);

        $userId = $pdo->lastInsertId();

        // Get created user
        $stmt = $pdo->prepare("SELECT id, student_id, id_number, ec_number, faculty, name, email, role, department, subject FROM users WHERE id = ?");
        $stmt->execute([$userId]);
        $user = $stmt->fetch(PDO::FETCH_ASSOC);

        // Generate simple token
        $token = bin2hex(random_bytes(32));

        http_response_code(201);
        echo json_encode([
            'user' => $user,
            'token' => $token,
            'message' => 'Registration successful'
        ]);
        exit;

    } catch (PDOException $e) {
        http_response_code(500);
        echo json_encode(['message' => 'Registration failed: ' . $e->getMessage()]);
        exit;
    }
}

// Login handler
function handleLogin($pdo, $input) {
    try {
        $identifier = $input['identifier'] ?? '';
        $password = $input['password'] ?? '';
        $faculty = $input['faculty'] ?? null;

        if (empty($identifier) || empty($password)) {
            http_response_code(422);
            echo json_encode(['message' => 'Identifier and password are required']);
            exit;
        }

        // Check if student (try to find by student_id first)
        $stmt = $pdo->prepare("SELECT * FROM users WHERE student_id = ? AND role = 'student'");
        $stmt->execute([$identifier]);
        $user = $stmt->fetch(PDO::FETCH_ASSOC);

        if (!$user) {
            // Not a student, check staff
            // Check if it's a librarian (no faculty required)
            $stmt = $pdo->prepare("SELECT * FROM users WHERE LOWER(ec_number) = LOWER(?) AND role = 'librarian'");
            $stmt->execute([$identifier]);
            $user = $stmt->fetch(PDO::FETCH_ASSOC);

            // If not a librarian, check for HOD/Lecturer with faculty
            if (!$user) {
                // Not a student or librarian, must be HOD/Lecturer - faculty required
                if (empty($faculty)) {
                    http_response_code(422);
                    echo json_encode([
                        'message' => 'If you are a student, please check your Student ID. If you are staff (HOD/Lecturer), faculty is required for login.',
                        'error_type' => 'faculty_required'
                    ]);
                    exit;
                }

                $stmt = $pdo->prepare("SELECT * FROM users WHERE LOWER(ec_number) = LOWER(?) AND LOWER(faculty) = LOWER(?) AND role IN ('hod', 'lecturer')");
                $stmt->execute([$identifier, $faculty]);
                $user = $stmt->fetch(PDO::FETCH_ASSOC);

                if (!$user) {
                    http_response_code(404);
                    echo json_encode([
                        'message' => 'Staff member not found. Please check your EC number and faculty, or register first.',
                        'error_type' => 'staff_not_found'
                    ]);
                    exit;
                }
            }
        }

        // If still no user found, return error
        if (!$user) {
            http_response_code(404);
            echo json_encode([
                'message' => 'User not found. Please check your credentials or register first.',
                'error_type' => 'user_not_found'
            ]);
            exit;
        }

        // Verify password
        if (!password_verify($password, $user['password'])) {
            http_response_code(401);
            echo json_encode([
                'message' => 'The provided password is incorrect.',
                'error_type' => 'invalid_password'
            ]);
            exit;
        }

        // Remove password from response
        unset($user['password']);
        
        // Convert snake_case to camelCase for frontend
        $userData = [
            'id' => $user['id'],
            'studentId' => $user['student_id'],
            'idNumber' => $user['id_number'],
            'ecNumber' => $user['ec_number'],
            'faculty' => $user['faculty'],
            'name' => $user['name'],
            'email' => $user['email'],
            'role' => $user['role'],
            'department' => $user['department'],
            'subject' => $user['subject'] ?? null,
        ];

        // Generate token
        $token = bin2hex(random_bytes(32));

        echo json_encode([
            'user' => $userData,
            'token' => $token
        ]);
        exit;

    } catch (PDOException $e) {
        http_response_code(500);
        echo json_encode(['message' => 'Login failed: ' . $e->getMessage()]);
        exit;
    }
}

// Get users handler
function handleGetUsers($pdo) {
    try {
        $stmt = $pdo->query("SELECT id, student_id, ec_number, faculty, name, email, role, department, subject FROM users");
        $users = $stmt->fetchAll(PDO::FETCH_ASSOC);
        // Map to camelCase for frontend
        $mapped = array_map(function($u) {
            return [
                'id' => $u['id'],
                'studentId' => $u['student_id'],
                'ecNumber' => $u['ec_number'],
                'faculty' => $u['faculty'],
                'name' => $u['name'],
                'email' => $u['email'],
                'role' => $u['role'],
                'department' => $u['department'],
                'subject' => $u['subject'],
            ];
        }, $users);
        echo json_encode(['data' => $mapped]);
    } catch (PDOException $e) {
        http_response_code(500);
        echo json_encode(['error' => $e->getMessage()]);
    }
}

// Check student handler
function handleCheckStudent($pdo, $input) {
    try {
        $studentId = $input['student_id'] ?? '';
        
        $stmt = $pdo->prepare("SELECT * FROM users WHERE student_id = ? AND role = 'student'");
        $stmt->execute([$studentId]);
        $student = $stmt->fetch(PDO::FETCH_ASSOC);

        if (!$student) {
            http_response_code(404);
            echo json_encode([
                'exists' => false,
                'message' => 'Student not found. Please register first.'
            ]);
            return;
        }

        echo json_encode([
            'exists' => true,
            'registered' => (bool)$student['is_registered'],
            'message' => 'Student found and registered.'
        ]);

    } catch (PDOException $e) {
        http_response_code(500);
        echo json_encode(['error' => $e->getMessage()]);
    }
}

// Get departments handler
function handleGetDepartments($pdo) {
    try {
        $stmt = $pdo->query("SELECT id, name FROM departments ORDER BY name");
        $departments = $stmt->fetchAll(PDO::FETCH_ASSOC);
        echo json_encode(['data' => $departments]);
    } catch (PDOException $e) {
        http_response_code(500);
        echo json_encode(['error' => $e->getMessage()]);
    }
}

// Create module handler
function handleCreateModule($pdo, $input) {
    try {
        $name = $input['name'] ?? null;
        $code = $input['code'] ?? null;
        $faculty = $input['faculty'] ?? null;
        $lecturerId = $input['lecturer_id'] ?? null;
        $description = $input['description'] ?? null;

        if (!$name || !$code || !$faculty) {
            http_response_code(422);
            echo json_encode(['message' => 'Name, code, and faculty are required']);
            exit;
        }

        $stmt = $pdo->prepare("
            INSERT INTO modules (name, code, faculty, lecturer_id, description, is_active, created_at, updated_at)
            VALUES (?, ?, ?, ?, ?, 1, NOW(), NOW())
        ");
        
        $stmt->execute([$name, $code, $faculty, $lecturerId, $description]);

        echo json_encode(['message' => 'Module created successfully', 'id' => $pdo->lastInsertId()]);
        exit;
    } catch (PDOException $e) {
        http_response_code(500);
        echo json_encode(['message' => 'Failed to create module: ' . $e->getMessage()]);
        exit;
    }
}

// Get classes handler
function handleGetClasses($pdo) {
    try {
        $lecturerId = $_GET['lecturer_id'] ?? null;
        $studentId = $_GET['student_id'] ?? null;
        
        if ($studentId) {
            // Get classes for specific student (enrolled classes only)
            $stmt = $pdo->prepare("
                SELECT c.*, m.name as module_name, m.code as module_code, m.faculty,
                       u.name as lecturer_name,
                       (SELECT COUNT(*) FROM class_enrollments WHERE class_id = c.id) as student_count
                FROM classes c
                JOIN modules m ON c.module_id = m.id
                JOIN users u ON c.lecturer_id = u.id
                JOIN class_enrollments ce ON c.id = ce.class_id
                WHERE ce.student_id = ? AND c.is_active = 1
                ORDER BY c.created_at DESC
            ");
            $stmt->execute([$studentId]);
        } elseif ($lecturerId) {
            // Get classes for specific lecturer with student count
            $stmt = $pdo->prepare("
                SELECT c.*, m.name as module_name, m.code as module_code, m.faculty,
                       (SELECT COUNT(*) FROM class_enrollments WHERE class_id = c.id) as student_count
                FROM classes c
                JOIN modules m ON c.module_id = m.id
                WHERE c.lecturer_id = ?
                ORDER BY c.created_at DESC
            ");
            $stmt->execute([$lecturerId]);
        } else {
            // Get all classes
            $stmt = $pdo->query("
                SELECT c.*, m.name as module_name, m.code as module_code, m.faculty,
                       u.name as lecturer_name,
                       (SELECT COUNT(*) FROM class_enrollments WHERE class_id = c.id) as student_count
                FROM classes c
                JOIN modules m ON c.module_id = m.id
                JOIN users u ON c.lecturer_id = u.id
                ORDER BY c.created_at DESC
            ");
        }
        
        $classes = $stmt->fetchAll(PDO::FETCH_ASSOC);
        echo json_encode(['data' => $classes]);
    } catch (PDOException $e) {
        http_response_code(500);
        echo json_encode(['error' => $e->getMessage()]);
    }
}

// Create class handler
function handleCreateClass($pdo, $input) {
    try {
        $moduleId = $input['module_id'] ?? null;
        $lecturerId = $input['lecturer_id'] ?? null;
        $name = $input['name'] ?? null;
        $description = $input['description'] ?? null;
        $schedule = $input['schedule'] ?? null;
        $room = $input['room'] ?? null;
        $maxStudents = $input['max_students'] ?? 50;

        if (!$moduleId || !$lecturerId || !$name) {
            http_response_code(422);
            echo json_encode(['message' => 'Module, lecturer, and name are required']);
            exit;
        }

        // Generate unique class code with retry logic
        $maxAttempts = 10;
        $classCode = null;
        
        for ($i = 0; $i < $maxAttempts; $i++) {
            // Generate a random 6-character code
            $tempCode = strtoupper(substr(md5(uniqid(rand(), true)), 0, 6));
            
            // Check if code already exists in BOTH columns
            $stmt = $pdo->prepare("SELECT id FROM classes WHERE class_code = ? OR code = ?");
            $stmt->execute([$tempCode, $tempCode]);
            
            if (!$stmt->fetch()) {
                $classCode = $tempCode;
                break;
            }
        }
        
        if (!$classCode) {
            http_response_code(500);
            echo json_encode(['message' => 'Failed to generate unique class code. Please try again.']);
            exit;
        }

        $stmt = $pdo->prepare("
            INSERT INTO classes (module_id, lecturer_id, name, code, description, schedule, room, max_students, class_code, is_active, created_at, updated_at)
            VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, 1, NOW(), NOW())
        ");
        
        $stmt->execute([$moduleId, $lecturerId, $name, $classCode, $description, $schedule, $room, $maxStudents, $classCode]);

        $classId = $pdo->lastInsertId();

        echo json_encode([
            'message' => 'Class created successfully',
            'id' => $classId,
            'class_code' => $classCode
        ]);
        exit;
    } catch (PDOException $e) {
        http_response_code(500);
        echo json_encode(['message' => 'Failed to create class: ' . $e->getMessage()]);
        exit;
    }
}

// Enroll in class handler
function handleEnrollClass($pdo, $input) {
    try {
        $classId = $input['class_id'] ?? null;
        $studentId = $input['student_id'] ?? null;
        $classCode = $input['class_code'] ?? null;

        if (!$studentId) {
            http_response_code(422);
            echo json_encode(['message' => 'Student ID is required']);
            exit;
        }

        // If class code provided, find class by code
        if ($classCode && !$classId) {
            $stmt = $pdo->prepare("SELECT id FROM classes WHERE class_code = ? AND is_active = 1");
            $stmt->execute([$classCode]);
            $class = $stmt->fetch(PDO::FETCH_ASSOC);
            
            if (!$class) {
                http_response_code(404);
                echo json_encode(['message' => 'Invalid class code']);
                exit;
            }
            
            $classId = $class['id'];
        }

        if (!$classId) {
            http_response_code(422);
            echo json_encode(['message' => 'Class ID or class code is required']);
            exit;
        }

        // Check if already enrolled
        $stmt = $pdo->prepare("SELECT id FROM class_enrollments WHERE class_id = ? AND student_id = ?");
        $stmt->execute([$classId, $studentId]);
        if ($stmt->fetch()) {
            http_response_code(422);
            echo json_encode(['message' => 'Already enrolled in this class']);
            exit;
        }

        // Enroll student
        $stmt = $pdo->prepare("
            INSERT INTO class_enrollments (class_id, student_id, enrolled_at, created_at, updated_at)
            VALUES (?, ?, NOW(), NOW(), NOW())
        ");
        
        $stmt->execute([$classId, $studentId]);

        echo json_encode(['message' => 'Successfully enrolled in class']);
        exit;
    } catch (PDOException $e) {
        http_response_code(500);
        echo json_encode(['message' => 'Failed to enroll: ' . $e->getMessage()]);
        exit;
    }
}

// Get students enrolled in a class
function handleGetClassStudents($pdo) {
    try {
        $classId = $_GET['class_id'] ?? null;
        
        if (!$classId) {
            http_response_code(422);
            echo json_encode(['message' => 'Class ID is required']);
            exit;
        }
        
        $stmt = $pdo->prepare("
            SELECT 
                u.id,
                u.name,
                u.email,
                u.student_id,
                ce.enrolled_at,
                ce.created_at
            FROM class_enrollments ce
            JOIN users u ON ce.student_id = u.id
            WHERE ce.class_id = ?
            ORDER BY ce.enrolled_at DESC
        ");
        
        $stmt->execute([$classId]);
        $students = $stmt->fetchAll(PDO::FETCH_ASSOC);
        
        echo json_encode(['data' => $students]);
        exit;
    } catch (PDOException $e) {
        http_response_code(500);
        echo json_encode(['message' => 'Failed to get students: ' . $e->getMessage()]);
        exit;
    }
}

// Get assignments handler
function handleGetAssignments($pdo) {
    try {
        $classId = $_GET['class_id'] ?? null;
        $lecturerId = $_GET['lecturer_id'] ?? null;
        $studentId = $_GET['student_id'] ?? null;
        
        if ($classId) {
            // Get assignments for specific class
            $stmt = $pdo->prepare("
                SELECT a.*, c.name as class_name, m.name as module_name, u.name as lecturer_name
                FROM assignments a
                INNER JOIN classes c ON a.class_id = c.id
                LEFT JOIN modules m ON c.module_id = m.id
                LEFT JOIN users u ON a.lecturer_id = u.id
                WHERE a.class_id = ? AND a.is_active = 1
                ORDER BY a.due_date ASC
            ");
            $stmt->execute([$classId]);
        } elseif ($lecturerId) {
            // Get assignments created by lecturer
            $stmt = $pdo->prepare("
                SELECT a.*, c.name as class_name, m.name as module_name
                FROM assignments a
                INNER JOIN classes c ON a.class_id = c.id
                LEFT JOIN modules m ON c.module_id = m.id
                WHERE a.lecturer_id = ? AND a.is_active = 1
                ORDER BY a.due_date ASC
            ");
            $stmt->execute([$lecturerId]);
        } elseif ($studentId) {
            // Get assignments for student's enrolled classes
            $stmt = $pdo->prepare("
                SELECT a.*, c.name as class_name, m.name as module_name, u.name as lecturer_name,
                       s.id as submission_id, s.submitted_at, s.score, s.is_late
                FROM assignments a
                INNER JOIN classes c ON a.class_id = c.id
                LEFT JOIN modules m ON c.module_id = m.id
                LEFT JOIN users u ON a.lecturer_id = u.id
                INNER JOIN class_enrollments e ON c.id = e.class_id
                LEFT JOIN assignment_submissions s ON a.id = s.assignment_id AND s.student_id = ?
                WHERE e.student_id = ? AND a.is_active = 1
                ORDER BY a.due_date ASC
            ");
            $stmt->execute([$studentId, $studentId]);
        } else {
            // Get all assignments
            $stmt = $pdo->query("
                SELECT a.*, c.name as class_name, m.name as module_name, u.name as lecturer_name
                FROM assignments a
                INNER JOIN classes c ON a.class_id = c.id
                LEFT JOIN modules m ON c.module_id = m.id
                LEFT JOIN users u ON a.lecturer_id = u.id
                WHERE a.is_active = 1
                ORDER BY a.due_date ASC
            ");
        }
        
        $assignments = $stmt->fetchAll(PDO::FETCH_ASSOC);
        echo json_encode(['data' => $assignments]);
    } catch (PDOException $e) {
        http_response_code(500);
        echo json_encode(['error' => $e->getMessage()]);
    }
}

// Create assignment handler
function handleCreateAssignment($pdo, $input) {
    try {
        $classId = $input['class_id'] ?? null;
        $lecturerId = $input['lecturer_id'] ?? null;
        $title = $input['title'] ?? null;
        $description = $input['description'] ?? null;
        $dueDate = $input['due_date'] ?? null;
        $maxScore = $input['max_score'] ?? 100;

        if (!$classId || !$lecturerId || !$title || !$dueDate) {
            http_response_code(422);
            echo json_encode(['message' => 'Class, lecturer, title, and due date are required']);
            exit;
        }

        // Handle file upload if present - PDF ONLY for assignments
        $filePath = null;
        if (isset($_FILES['assignment_file']) && $_FILES['assignment_file']['error'] === UPLOAD_ERR_OK) {
            $file = $_FILES['assignment_file'];
            
            // Validate PDF only
            $extension = strtolower(pathinfo($file['name'], PATHINFO_EXTENSION));
            $mimeType = mime_content_type($file['tmp_name']);
            
            if ($extension !== 'pdf' || $mimeType !== 'application/pdf') {
                http_response_code(422);
                echo json_encode(['message' => 'Only PDF files are allowed for assignments']);
                exit;
            }
            
            // Check file size (max 50MB)
            $maxSize = 50 * 1024 * 1024;
            if ($file['size'] > $maxSize) {
                http_response_code(422);
                echo json_encode(['message' => 'File too large. Maximum size is 50MB']);
                exit;
            }
            
            $uploadDir = 'C:/xampp/htdocs/e-classroom/uploads/assignments/';
            if (!is_dir($uploadDir)) {
                mkdir($uploadDir, 0755, true);
            }
            
            $fileName = time() . '_' . preg_replace('/[^a-zA-Z0-9_-]/', '_', pathinfo($file['name'], PATHINFO_FILENAME)) . '.pdf';
            $fullPath = $uploadDir . $fileName;
            
            if (!move_uploaded_file($file['tmp_name'], $fullPath)) {
                http_response_code(500);
                echo json_encode(['message' => 'Failed to upload file']);
                exit;
            }
            
            $filePath = 'uploads/assignments/' . $fileName; // Store relative path
        }

        $stmt = $pdo->prepare("
            INSERT INTO assignments (class_id, lecturer_id, title, description, file_path, due_date, max_score, created_at, updated_at)
            VALUES (?, ?, ?, ?, ?, ?, ?, NOW(), NOW())
        ");
        
        $stmt->execute([$classId, $lecturerId, $title, $description, $filePath, $dueDate, $maxScore]);

        echo json_encode(['message' => 'Assignment created successfully', 'id' => $pdo->lastInsertId()]);
        exit;
    } catch (PDOException $e) {
        http_response_code(500);
        echo json_encode(['message' => 'Failed to create assignment: ' . $e->getMessage()]);
        exit;
    }
}

// Submit assignment handler
function handleSubmitAssignment($pdo, $input) {
    try {
        $assignmentId = $input['assignment_id'] ?? null;
        $studentId = $input['student_id'] ?? null;

        if (!$assignmentId || !$studentId) {
            http_response_code(422);
            echo json_encode(['message' => 'Assignment ID and student ID are required']);
            exit;
        }

        // Check if assignment exists and get due date
        $stmt = $pdo->prepare("SELECT due_date FROM assignments WHERE id = ? AND is_active = 1");
        $stmt->execute([$assignmentId]);
        $assignment = $stmt->fetch(PDO::FETCH_ASSOC);
        
        if (!$assignment) {
            http_response_code(404);
            echo json_encode(['message' => 'Assignment not found']);
            exit;
        }

        // Check if submission is late (compare current time with due date)
        $currentTime = new DateTime();
        $dueDate = new DateTime($assignment['due_date']);
        $isLate = $currentTime > $dueDate;

        // Handle file upload - Multiple formats allowed for submissions
        $filePath = null;
        if (isset($_FILES['submission_file']) && $_FILES['submission_file']['error'] === UPLOAD_ERR_OK) {
            $file = $_FILES['submission_file'];
            
            // Validate file type - accept multiple formats
            $extension = strtolower(pathinfo($file['name'], PATHINFO_EXTENSION));
            $allowedExtensions = ['pdf', 'doc', 'docx', 'txt', 'jpg', 'jpeg', 'png', 'zip'];
            
            if (!in_array($extension, $allowedExtensions)) {
                http_response_code(422);
                echo json_encode(['message' => 'Invalid file type. Allowed: PDF, DOC, DOCX, TXT, JPG, PNG, ZIP']);
                exit;
            }
            
            // Check file size (max 50MB)
            $maxSize = 50 * 1024 * 1024;
            if ($file['size'] > $maxSize) {
                http_response_code(422);
                echo json_encode(['message' => 'File too large. Maximum size is 50MB']);
                exit;
            }
            
            $uploadDir = 'C:/xampp/htdocs/e-classroom/uploads/submissions/';
            if (!is_dir($uploadDir)) {
                mkdir($uploadDir, 0755, true);
            }
            
            $safeName = preg_replace('/[^a-zA-Z0-9_-]/', '_', pathinfo($file['name'], PATHINFO_FILENAME));
            $fileName = $assignmentId . '_' . $studentId . '_' . time() . '_' . $safeName . '.' . $extension;
            $fullPath = $uploadDir . $fileName;
            
            if (!move_uploaded_file($file['tmp_name'], $fullPath)) {
                http_response_code(500);
                echo json_encode(['message' => 'Failed to upload submission']);
                exit;
            }
            
            $filePath = 'uploads/submissions/' . $fileName; // Store relative path
        }

        // Insert or update submission
        $stmt = $pdo->prepare("
            INSERT INTO assignment_submissions (assignment_id, student_id, file_path, is_late, submitted_at, created_at, updated_at)
            VALUES (?, ?, ?, ?, NOW(), NOW(), NOW())
            ON DUPLICATE KEY UPDATE
            file_path = VALUES(file_path),
            is_late = VALUES(is_late),
            submitted_at = NOW(),
            updated_at = NOW()
        ");
        
        $stmt->execute([$assignmentId, $studentId, $filePath, $isLate ? 1 : 0]);

        echo json_encode(['message' => 'Assignment submitted successfully']);
        exit;
    } catch (PDOException $e) {
        http_response_code(500);
        echo json_encode(['message' => 'Failed to submit assignment: ' . $e->getMessage()]);
        exit;
    }
}

// Get submissions handler
function handleGetSubmissions($pdo) {
    try {
        $assignmentId = $_GET['assignment_id'] ?? null;
        
        if (!$assignmentId) {
            http_response_code(422);
            echo json_encode(['message' => 'Assignment ID is required']);
            exit;
        }

        $stmt = $pdo->prepare("
            SELECT s.*, u.name as student_name, u.student_id as student_number
            FROM assignment_submissions s
            JOIN users u ON s.student_id = u.id
            WHERE s.assignment_id = ?
            ORDER BY s.submitted_at DESC
        ");
        $stmt->execute([$assignmentId]);
        
        $submissions = $stmt->fetchAll(PDO::FETCH_ASSOC);
        echo json_encode(['data' => $submissions]);
    } catch (PDOException $e) {
        http_response_code(500);
        echo json_encode(['error' => $e->getMessage()]);
    }
}

// Download file handler
function handleDownloadFile() {
    try {
        $filePath = $_GET['file'] ?? null;
        
        if (!$filePath) {
            http_response_code(422);
            echo json_encode(['message' => 'File path is required']);
            exit;
        }

        $fullPath = 'C:/xampp/htdocs/e-classroom/' . $filePath;
        
        if (!file_exists($fullPath)) {
            http_response_code(404);
            echo json_encode(['message' => 'File not found']);
            exit;
        }

        $fileName = basename($fullPath);
        $fileSize = filesize($fullPath);
        
        header('Content-Type: application/octet-stream');
        header('Content-Disposition: attachment; filename="' . $fileName . '"');
        header('Content-Length: ' . $fileSize);
        
        readfile($fullPath);
        exit;
    } catch (Exception $e) {
        http_response_code(500);
        echo json_encode(['message' => 'Failed to download file: ' . $e->getMessage()]);
        exit;
    }
}

// Get modules handler
function handleGetModules($pdo) {
    try {
        $stmt = $pdo->query("SELECT * FROM modules ORDER BY name");
        $modules = $stmt->fetchAll(PDO::FETCH_ASSOC);
        echo json_encode(['data' => $modules]);
    } catch (PDOException $e) {
        http_response_code(500);
        echo json_encode(['error' => $e->getMessage()]);
    }
}

// Get subjects handler
function handleGetSubjects($pdo) {
    try {
        $stmt = $pdo->query("SELECT * FROM subjects ORDER BY name");
        $subjects = $stmt->fetchAll(PDO::FETCH_ASSOC);
        echo json_encode(['data' => $subjects]);
    } catch (PDOException $e) {
        http_response_code(500);
        echo json_encode(['error' => $e->getMessage()]);
    }
}

// Assign lecturer to module handler
function handleAssignLecturer($pdo, $input) {
    try {
        $moduleId = $input['module_id'] ?? null;
        $lecturerId = $input['lecturer_id'] ?? null;

        if (!$moduleId) {
            http_response_code(422);
            echo json_encode(['message' => 'Module ID is required']);
            return;
        }

        // If lecturer_id is empty, unassign
        if (empty($lecturerId)) {
            $stmt = $pdo->prepare("UPDATE modules SET lecturer_id = NULL WHERE id = ?");
            $stmt->execute([$moduleId]);
        } else {
            $stmt = $pdo->prepare("UPDATE modules SET lecturer_id = ? WHERE id = ?");
            $stmt->execute([$lecturerId, $moduleId]);
        }

        echo json_encode(['message' => 'Lecturer assigned successfully']);
    } catch (PDOException $e) {
        http_response_code(500);
        echo json_encode(['message' => 'Failed to assign lecturer: ' . $e->getMessage()]);
    }
}


// Get library resources handler
function handleGetLibraryResources($pdo) {
    try {
        $stmt = $pdo->query("SELECT * FROM library_resources ORDER BY created_at DESC");
        $resources = $stmt->fetchAll(PDO::FETCH_ASSOC);
        echo json_encode(['data' => $resources]);
    } catch (PDOException $e) {
        http_response_code(500);
        echo json_encode(['error' => $e->getMessage()]);
    }
}

// Create library resource handler
function handleCreateLibraryResource($pdo, $input) {
    try {
        $title = $input['title'] ?? null;
        $author = $input['author'] ?? null;
        $category = $input['category'] ?? null;
        $description = $input['description'] ?? null;
        $filePath = $input['file_path'] ?? null;
        $url = $input['url'] ?? null;

        if (!$title || !$category) {
            http_response_code(422);
            echo json_encode(['message' => 'Title and category are required']);
            exit;
        }

        $stmt = $pdo->prepare("
            INSERT INTO library_resources (title, author, category, description, file_path, url, created_at, updated_at)
            VALUES (?, ?, ?, ?, ?, ?, NOW(), NOW())
        ");
        
        $stmt->execute([$title, $author, $category, $description, $filePath, $url]);

        echo json_encode(['message' => 'Resource created successfully', 'id' => $pdo->lastInsertId()]);
        exit;
    } catch (PDOException $e) {
        http_response_code(500);
        echo json_encode(['message' => 'Failed to create resource: ' . $e->getMessage()]);
        exit;
    }
}

// Delete library resource handler
function handleDeleteLibraryResource($pdo, $id) {
    try {
        if (!$id) {
            http_response_code(422);
            echo json_encode(['message' => 'Resource ID is required']);
            exit;
        }

        // Get file path before deleting
        $stmt = $pdo->prepare("SELECT file_path FROM library_resources WHERE id = ?");
        $stmt->execute([$id]);
        $resource = $stmt->fetch(PDO::FETCH_ASSOC);

        if (!$resource) {
            http_response_code(404);
            echo json_encode(['message' => 'Resource not found']);
            exit;
        }

        // Delete from database
        $stmt = $pdo->prepare("DELETE FROM library_resources WHERE id = ?");
        $stmt->execute([$id]);

        // Delete file if exists
        if ($resource['file_path'] && file_exists($resource['file_path'])) {
            unlink($resource['file_path']);
        }

        echo json_encode(['message' => 'Resource deleted successfully']);
        exit;
    } catch (PDOException $e) {
        http_response_code(500);
        echo json_encode(['message' => 'Failed to delete resource: ' . $e->getMessage()]);
        exit;
    }
}


// File upload handler
function handleFileUpload() {
    // Check if file was uploaded
    if (!isset($_FILES['file'])) {
        http_response_code(400);
        echo json_encode([
            'error' => 'No file uploaded',
            'debug' => [
                'FILES' => $_FILES,
                'POST' => $_POST
            ]
        ]);
        return;
    }

    $file = $_FILES['file'];

    // Check for upload errors
    if ($file['error'] !== UPLOAD_ERR_OK) {
        $errorMessages = [
            UPLOAD_ERR_INI_SIZE => 'File exceeds upload_max_filesize',
            UPLOAD_ERR_FORM_SIZE => 'File exceeds MAX_FILE_SIZE',
            UPLOAD_ERR_PARTIAL => 'File was only partially uploaded',
            UPLOAD_ERR_NO_FILE => 'No file was uploaded',
            UPLOAD_ERR_NO_TMP_DIR => 'Missing temporary folder',
            UPLOAD_ERR_CANT_WRITE => 'Failed to write file to disk',
            UPLOAD_ERR_EXTENSION => 'Upload stopped by extension',
        ];
        
        http_response_code(400);
        echo json_encode([
            'error' => 'File upload error: ' . ($errorMessages[$file['error']] ?? 'Unknown error'),
            'error_code' => $file['error']
        ]);
        return;
    }

    // Validate file type by extension
    $extension = strtolower(pathinfo($file['name'], PATHINFO_EXTENSION));
    $allowedExtensions = ['pdf', 'doc', 'docx', 'txt', 'epub'];

    if (!in_array($extension, $allowedExtensions)) {
        http_response_code(400);
        echo json_encode([
            'error' => 'Invalid file type. Only PDF, DOC, DOCX, TXT, and EPUB files are allowed.',
            'extension' => $extension
        ]);
        return;
    }

    // Validate file size (max 50MB)
    $maxSize = 50 * 1024 * 1024; // 50MB in bytes
    if ($file['size'] > $maxSize) {
        http_response_code(400);
        echo json_encode(['error' => 'File too large. Maximum size is 50MB.']);
        return;
    }

    // Create uploads directory if it doesn't exist
    $uploadsDir = dirname(__DIR__) . '/uploads';
    if (!is_dir($uploadsDir)) {
        if (!mkdir($uploadsDir, 0755, true)) {
            http_response_code(500);
            echo json_encode(['error' => 'Failed to create uploads directory']);
            return;
        }
    }

    // Generate unique filename to prevent overwrites
    $originalName = pathinfo($file['name'], PATHINFO_FILENAME);
    $safeFilename = preg_replace('/[^a-zA-Z0-9_-]/', '_', $originalName);
    $uniqueFilename = $safeFilename . '_' . time() . '.' . $extension;
    $targetPath = $uploadsDir . '/' . $uniqueFilename;

    // Move uploaded file
    if (!move_uploaded_file($file['tmp_name'], $targetPath)) {
        http_response_code(500);
        echo json_encode([
            'error' => 'Failed to save file',
            'target_path' => $targetPath
        ]);
        return;
    }

    // Return success with file path
    echo json_encode([
        'success' => true,
        'file_path' => $uniqueFilename,
        'original_name' => $file['name'],
        'size' => $file['size']
    ]);
}

function handleDeleteAssignment($pdo, $assignmentId) {
    try {
        if (!$assignmentId) {
            http_response_code(422);
            echo json_encode(['message' => 'Assignment ID is required']);
            return;
        }

        // First, get assignment details to delete associated file
        $stmt = $pdo->prepare("SELECT file_path FROM assignments WHERE id = ?");
        $stmt->execute([$assignmentId]);
        $assignment = $stmt->fetch(PDO::FETCH_ASSOC);

        if (!$assignment) {
            http_response_code(404);
            echo json_encode(['message' => 'Assignment not found']);
            return;
        }

        // Delete associated submissions first (cascade delete)
        $stmt = $pdo->prepare("DELETE FROM assignment_submissions WHERE assignment_id = ?");
        $stmt->execute([$assignmentId]);

        // Delete the assignment
        $stmt = $pdo->prepare("DELETE FROM assignments WHERE id = ?");
        $stmt->execute([$assignmentId]);

        // Delete associated file if it exists
        if ($assignment['file_path']) {
            $filePath = dirname(__DIR__) . '/uploads/' . $assignment['file_path'];
            if (file_exists($filePath)) {
                unlink($filePath);
            }
        }

        echo json_encode(['message' => 'Assignment deleted successfully']);
    } catch (PDOException $e) {
        http_response_code(500);
        echo json_encode(['error' => $e->getMessage()]);
    }
}
function handleGradeSubmission($pdo, $input) {
    try {
        $submissionId = $input['submission_id'] ?? null;
        $score = $input['score'] ?? null;
        $feedback = $input['feedback'] ?? '';

        if (!$submissionId || $score === null) {
            http_response_code(422);
            echo json_encode(['message' => 'Submission ID and score are required']);
            return;
        }

        // Update the submission with score and feedback
        $stmt = $pdo->prepare("
            UPDATE assignment_submissions 
            SET score = ?, feedback = ?, graded_at = CURRENT_TIMESTAMP 
            WHERE id = ?
        ");
        $stmt->execute([$score, $feedback, $submissionId]);

        if ($stmt->rowCount() === 0) {
            http_response_code(404);
            echo json_encode(['message' => 'Submission not found']);
            return;
        }

        echo json_encode(['message' => 'Submission graded successfully']);
    } catch (PDOException $e) {
        http_response_code(500);
        echo json_encode(['error' => $e->getMessage()]);
    }
}