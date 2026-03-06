<?php
// Debug why student is not being found
$host = '127.0.0.1';
$dbname = 'e_classroom_db';
$username = 'root';
$password = '';

try {
    $pdo = new PDO("mysql:host=$host;dbname=$dbname;charset=utf8mb4", $username, $password);
    $pdo->setAttribute(PDO::ATTR_ERRMODE, PDO::ERRMODE_EXCEPTION);
    
    echo "=== DEBUGGING STUDENT LOOKUP ===\n\n";
    
    $identifier = '25001';
    
    echo "Looking for student with ID: '$identifier'\n\n";
    
    // Exact query from API
    $stmt = $pdo->prepare("SELECT * FROM users WHERE student_id = ? AND role = 'student'");
    $stmt->execute([$identifier]);
    $user = $stmt->fetch(PDO::FETCH_ASSOC);
    
    if ($user) {
        echo "✓ Student FOUND with exact API query\n";
        echo "ID: " . $user['id'] . "\n";
        echo "Student ID: '" . $user['student_id'] . "'\n";
        echo "Name: " . $user['name'] . "\n";
        echo "Role: " . $user['role'] . "\n";
    } else {
        echo "✗ Student NOT FOUND with exact API query\n\n";
        
        // Check all students
        echo "All students in database:\n";
        $stmt = $pdo->query("SELECT id, student_id, name, role FROM users WHERE role = 'student'");
        $students = $stmt->fetchAll(PDO::FETCH_ASSOC);
        
        foreach ($students as $s) {
            echo "  ID: " . $s['id'] . " | Student ID: '" . $s['student_id'] . "' | Name: " . $s['name'] . "\n";
            
            // Check for whitespace or special characters
            $cleanId = trim($s['student_id']);
            $length = strlen($s['student_id']);
            echo "    Length: $length characters\n";
            echo "    Trimmed: '$cleanId'\n";
            
            if ($s['student_id'] === $identifier) {
                echo "    ✓ EXACT MATCH\n";
            } else {
                echo "    ✗ NO MATCH\n";
                echo "    Comparing: '" . $s['student_id'] . "' vs '$identifier'\n";
            }
        }
    }
    
} catch (PDOException $e) {
    echo "Error: " . $e->getMessage();
}
?>
