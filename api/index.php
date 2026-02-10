<?php
// Simple API Router for E-Classroom
// This file handles API requests without Laravel

header('Access-Control-Allow-Origin: http://localhost:3000');
header('Access-Control-Allow-Methods: GET, POST, PUT, DELETE, OPTIONS');
header('Access-Control-Allow-Headers: Content-Type, Authorization, Accept');
header('Access-Control-Allow-Credentials: true');
header('Content-Type: application/json');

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

// Get action from input or query string
$action = $input['action'] ?? $_GET['action'] ?? '';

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
    
    case 'check-student':
        if ($method === 'POST') {
            handleCheckStudent($pdo, $input);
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

        // Insert user
        $stmt = $pdo->prepare("
            INSERT INTO users (student_id, id_number, ec_number, faculty, name, email, password, role, department, date_of_birth, intake, is_registered, created_at, updated_at)
            VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, 1, NOW(), NOW())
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
            $dateOfBirth,
            $intake
        ]);

        $userId = $pdo->lastInsertId();

        // Get created user
        $stmt = $pdo->prepare("SELECT id, student_id, id_number, ec_number, faculty, name, email, role, department FROM users WHERE id = ?");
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

    } catch (PDOException $e) {
        http_response_code(500);
        echo json_encode(['message' => 'Registration failed: ' . $e->getMessage()]);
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
            return;
        }

        // Check if student (STU format)
        if (preg_match('/^STU\d+$/i', $identifier)) {
            $stmt = $pdo->prepare("SELECT * FROM users WHERE student_id = ? AND role = 'student'");
            $stmt->execute([$identifier]);
            $user = $stmt->fetch(PDO::FETCH_ASSOC);

            if (!$user) {
                http_response_code(404);
                echo json_encode([
                    'message' => 'Student not found. Please register first.',
                    'error_type' => 'student_not_found'
                ]);
                return;
            }
        } else {
            // Staff login - requires faculty
            if (empty($faculty)) {
                http_response_code(422);
                echo json_encode([
                    'message' => 'Faculty is required for staff login.',
                    'error_type' => 'faculty_required'
                ]);
                return;
            }

            $stmt = $pdo->prepare("SELECT * FROM users WHERE LOWER(ec_number) = LOWER(?) AND LOWER(faculty) = LOWER(?) AND role IN ('hod', 'lecturer', 'librarian')");
            $stmt->execute([$identifier, $faculty]);
            $user = $stmt->fetch(PDO::FETCH_ASSOC);

            if (!$user) {
                http_response_code(404);
                echo json_encode([
                    'message' => 'Staff member not found. Please check your EC number and faculty, or register first.',
                    'error_type' => 'staff_not_found'
                ]);
                return;
            }
        }

        // Verify password
        if (!password_verify($password, $user['password'])) {
            http_response_code(401);
            echo json_encode([
                'message' => 'The provided password is incorrect.',
                'error_type' => 'invalid_password'
            ]);
            return;
        }

        // Remove password from response
        unset($user['password']);

        // Generate token
        $token = bin2hex(random_bytes(32));

        echo json_encode([
            'user' => $user,
            'token' => $token
        ]);

    } catch (PDOException $e) {
        http_response_code(500);
        echo json_encode(['message' => 'Login failed: ' . $e->getMessage()]);
    }
}

// Get users handler
function handleGetUsers($pdo) {
    try {
        $stmt = $pdo->query("SELECT id, student_id, ec_number, faculty, name, email, role, department FROM users");
        $users = $stmt->fetchAll(PDO::FETCH_ASSOC);
        echo json_encode(['data' => $users]);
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
?>
