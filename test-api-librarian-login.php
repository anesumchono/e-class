<?php
// Test API login for librarian
header('Content-Type: application/json');

$host = '127.0.0.1';
$dbname = 'e_classroom_db';
$username = 'root';
$password = '';

try {
    $pdo = new PDO("mysql:host=$host;dbname=$dbname;charset=utf8mb4", $username, $password);
    $pdo->setAttribute(PDO::ATTR_ERRMODE, PDO::ERRMODE_EXCEPTION);
    
    // Simulate the login request
    $identifier = '5700';
    $password = 'librarian';
    $faculty = null; // Librarian doesn't need faculty
    
    echo "=== TESTING LIBRARIAN LOGIN ===\n";
    echo "Identifier: $identifier\n";
    echo "Password: $password\n";
    echo "Faculty: " . ($faculty ?? 'NULL') . "\n\n";
    
    // Check if it's a librarian (no faculty required)
    $stmt = $pdo->prepare("SELECT * FROM users WHERE LOWER(ec_number) = LOWER(?) AND role = 'librarian'");
    $stmt->execute([$identifier]);
    $user = $stmt->fetch(PDO::FETCH_ASSOC);
    
    if ($user) {
        echo "✓ Librarian found in database\n";
        echo "Name: " . $user['name'] . "\n";
        echo "Email: " . $user['email'] . "\n\n";
        
        // Verify password
        if (password_verify($password, $user['password'])) {
            echo "✓ Password verified successfully!\n\n";
            
            // Remove password from response
            unset($user['password']);
            
            // Convert to camelCase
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
            ];
            
            $token = bin2hex(random_bytes(32));
            
            echo "=== LOGIN SUCCESSFUL ===\n";
            echo json_encode([
                'user' => $userData,
                'token' => $token
            ], JSON_PRETTY_PRINT);
        } else {
            echo "✗ Password verification FAILED\n";
        }
    } else {
        echo "✗ Librarian NOT found\n";
        
        // Try with faculty requirement
        echo "\nTrying with faculty requirement...\n";
        $stmt = $pdo->prepare("SELECT * FROM users WHERE LOWER(ec_number) = LOWER(?) AND role IN ('hod', 'lecturer')");
        $stmt->execute([$identifier]);
        $user = $stmt->fetch(PDO::FETCH_ASSOC);
        
        if ($user) {
            echo "Found as HOD/Lecturer - faculty would be required\n";
        } else {
            echo "Not found as any staff type\n";
        }
    }
    
} catch (PDOException $e) {
    echo "Error: " . $e->getMessage();
}
?>
