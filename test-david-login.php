<?php
// Test David's login
$host = '127.0.0.1';
$dbname = 'e_classroom_db';
$username = 'root';
$password = '';

try {
    $pdo = new PDO("mysql:host=$host;dbname=$dbname;charset=utf8mb4", $username, $password);
    $pdo->setAttribute(PDO::ATTR_ERRMODE, PDO::ERRMODE_EXCEPTION);
    
    echo "=== TESTING DAVID'S LOGIN ===\n\n";
    
    $identifier = '25001';
    
    echo "Student ID: $identifier\n";
    echo "Name: David Murinye\n\n";
    
    // Check if student exists
    $stmt = $pdo->prepare("SELECT * FROM users WHERE student_id = ? AND role = 'student'");
    $stmt->execute([$identifier]);
    $user = $stmt->fetch(PDO::FETCH_ASSOC);
    
    if ($user) {
        echo "✓ Student found in database\n";
        echo "Email: " . $user['email'] . "\n";
        echo "Department: " . $user['department'] . "\n\n";
        
        echo "Password hash: " . substr($user['password'], 0, 30) . "...\n\n";
        
        echo "To login, use:\n";
        echo "Student ID: 25001\n";
        echo "Password: [the password you used during registration]\n\n";
        
        echo "If you forgot the password, you'll need to:\n";
        echo "1. Delete this student from database\n";
        echo "2. Register again with a password you'll remember\n";
        
    } else {
        echo "✗ Student NOT found\n";
        echo "This shouldn't happen - the student was just registered!\n";
    }
    
} catch (PDOException $e) {
    echo "Error: " . $e->getMessage();
}
?>
