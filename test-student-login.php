<?php
// Test student login through API logic
$host = '127.0.0.1';
$dbname = 'e_classroom_db';
$username = 'root';
$password = '';

try {
    $pdo = new PDO("mysql:host=$host;dbname=$dbname;charset=utf8mb4", $username, $password);
    $pdo->setAttribute(PDO::ATTR_ERRMODE, PDO::ERRMODE_EXCEPTION);
    
    echo "=== TESTING STUDENT LOGIN ===\n\n";
    
    $identifier = 'N0231921T';
    $password = 'student123';
    
    echo "Credentials:\n";
    echo "Student ID: $identifier\n";
    echo "Password: $password\n\n";
    
    // Step 1: Check if it matches student format
    echo "Step 1: Checking identifier format...\n";
    if (preg_match('/^STU\d+$/i', $identifier)) {
        echo "✓ Matches STU format\n";
    } else {
        echo "✗ Does NOT match STU format (N0231921T)\n";
        echo "This is the problem! The student ID doesn't match the expected format.\n\n";
    }
    
    // Step 2: Try to find student anyway
    echo "Step 2: Searching for student in database...\n";
    $stmt = $pdo->prepare("SELECT * FROM users WHERE student_id = ? AND role = 'student'");
    $stmt->execute([$identifier]);
    $user = $stmt->fetch(PDO::FETCH_ASSOC);
    
    if ($user) {
        echo "✓ Student found in database\n";
        echo "Name: " . $user['name'] . "\n";
        echo "Email: " . $user['email'] . "\n\n";
        
        // Step 3: Verify password
        echo "Step 3: Verifying password...\n";
        if (password_verify($password, $user['password'])) {
            echo "✓ Password is correct!\n\n";
            echo "=== LOGIN SHOULD SUCCEED ===\n";
            echo "The issue is that the API expects student IDs in format 'STU001', 'STU002', etc.\n";
            echo "But your student ID is: N0231921T\n\n";
            echo "SOLUTION: Update the API to accept any student_id format, not just STU format.\n";
        } else {
            echo "✗ Password is incorrect\n";
        }
    } else {
        echo "✗ Student NOT found in database\n";
    }
    
} catch (PDOException $e) {
    echo "Error: " . $e->getMessage();
}
?>
