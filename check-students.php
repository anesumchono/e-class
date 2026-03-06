<?php
// Check students in database
$host = '127.0.0.1';
$dbname = 'e_classroom_db';
$username = 'root';
$password = '';

try {
    $pdo = new PDO("mysql:host=$host;dbname=$dbname;charset=utf8mb4", $username, $password);
    $pdo->setAttribute(PDO::ATTR_ERRMODE, PDO::ERRMODE_EXCEPTION);
    
    echo "=== ALL STUDENTS IN DATABASE ===\n\n";
    
    $stmt = $pdo->query("SELECT id, student_id, name, email, date_of_birth, intake, department, is_registered, created_at FROM users WHERE role = 'student' ORDER BY id DESC");
    $students = $stmt->fetchAll(PDO::FETCH_ASSOC);
    
    if (empty($students)) {
        echo "No students found in database.\n";
    } else {
        foreach ($students as $student) {
            echo "ID: " . $student['id'] . "\n";
            echo "Student ID: " . $student['student_id'] . "\n";
            echo "Name: " . $student['name'] . "\n";
            echo "Email: " . $student['email'] . "\n";
            echo "Date of Birth: " . ($student['date_of_birth'] ?? 'NULL') . "\n";
            echo "Intake: " . ($student['intake'] ?? 'NULL') . "\n";
            echo "Department: " . ($student['department'] ?? 'NULL') . "\n";
            echo "Registered: " . ($student['is_registered'] ? 'Yes' : 'No') . "\n";
            echo "Created: " . $student['created_at'] . "\n";
            echo "---\n";
        }
        
        echo "\nTotal students: " . count($students) . "\n";
    }
    
    // Test password for the most recent student
    if (!empty($students)) {
        echo "\n=== TESTING MOST RECENT STUDENT PASSWORD ===\n\n";
        $recentStudent = $students[0];
        
        $stmt = $pdo->prepare("SELECT password FROM users WHERE id = ?");
        $stmt->execute([$recentStudent['id']]);
        $result = $stmt->fetch(PDO::FETCH_ASSOC);
        
        echo "Student ID: " . $recentStudent['student_id'] . "\n";
        echo "Name: " . $recentStudent['name'] . "\n";
        echo "Password hash: " . substr($result['password'], 0, 30) . "...\n\n";
        
        // Try common passwords
        $testPasswords = ['password123', 'password', '12345678', 'student123', 'student'];
        echo "Testing common passwords:\n";
        
        foreach ($testPasswords as $pwd) {
            if (password_verify($pwd, $result['password'])) {
                echo "✓ FOUND! Password is: $pwd\n";
                break;
            } else {
                echo "✗ Not: $pwd\n";
            }
        }
    }
    
} catch (PDOException $e) {
    echo "Error: " . $e->getMessage();
}
?>
