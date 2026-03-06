<?php
// Reset David's password to a known password
$host = '127.0.0.1';
$dbname = 'e_classroom_db';
$username = 'root';
$password = '';

try {
    $pdo = new PDO("mysql:host=$host;dbname=$dbname;charset=utf8mb4", $username, $password);
    $pdo->setAttribute(PDO::ATTR_ERRMODE, PDO::ERRMODE_EXCEPTION);
    
    echo "=== RESETTING DAVID'S PASSWORD ===\n\n";
    
    $studentId = '25001';
    $newPassword = 'student123'; // Simple password for testing
    
    // Hash the new password
    $hashedPassword = password_hash($newPassword, PASSWORD_BCRYPT);
    
    // Update the password
    $stmt = $pdo->prepare("UPDATE users SET password = ? WHERE student_id = ? AND role = 'student'");
    $stmt->execute([$hashedPassword, $studentId]);
    
    if ($stmt->rowCount() > 0) {
        echo "✓ Password reset successfully!\n\n";
        echo "New login credentials:\n";
        echo "Student ID: 25001\n";
        echo "Password: student123\n\n";
        echo "You can now login with these credentials.\n";
        echo "After logging in, you can change the password to something else if you want.\n";
    } else {
        echo "✗ Failed to reset password\n";
        echo "Student might not exist in database\n";
    }
    
    // Verify the password works
    echo "\n=== VERIFYING NEW PASSWORD ===\n\n";
    $stmt = $pdo->prepare("SELECT * FROM users WHERE student_id = ?");
    $stmt->execute([$studentId]);
    $user = $stmt->fetch(PDO::FETCH_ASSOC);
    
    if ($user && password_verify($newPassword, $user['password'])) {
        echo "✓ Password verification successful!\n";
        echo "Login should now work.\n";
    } else {
        echo "✗ Password verification failed\n";
    }
    
} catch (PDOException $e) {
    echo "Error: " . $e->getMessage();
}
?>
