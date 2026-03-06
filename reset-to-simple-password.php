<?php
// Reset David's password to super simple password
$host = '127.0.0.1';
$dbname = 'e_classroom_db';
$username = 'root';
$password = '';

try {
    $pdo = new PDO("mysql:host=$host;dbname=$dbname;charset=utf8mb4", $username, $password);
    $pdo->setAttribute(PDO::ATTR_ERRMODE, PDO::ERRMODE_EXCEPTION);
    
    echo "=== RESETTING DAVID'S PASSWORD TO SIMPLE PASSWORD ===\n\n";
    
    $studentId = '25001';
    $newPassword = '12345678'; // Super simple 8-character password
    
    // Hash the new password
    $hashedPassword = password_hash($newPassword, PASSWORD_BCRYPT);
    
    // Update the password
    $stmt = $pdo->prepare("UPDATE users SET password = ? WHERE student_id = ? AND role = 'student'");
    $stmt->execute([$hashedPassword, $studentId]);
    
    echo "✓ Password reset successfully!\n\n";
    echo "═══════════════════════════════════\n";
    echo "  NEW LOGIN CREDENTIALS\n";
    echo "═══════════════════════════════════\n";
    echo "Student ID: 25001\n";
    echo "Password: 12345678\n";
    echo "═══════════════════════════════════\n\n";
    
    // Verify the password works
    $stmt = $pdo->prepare("SELECT * FROM users WHERE student_id = ?");
    $stmt->execute([$studentId]);
    $user = $stmt->fetch(PDO::FETCH_ASSOC);
    
    if ($user && password_verify($newPassword, $user['password'])) {
        echo "✓ Password verification successful!\n";
        echo "✓ You can now login with these credentials.\n\n";
        echo "IMPORTANT: Type exactly: 12345678 (eight ones and twos)\n";
    }
    
} catch (PDOException $e) {
    echo "Error: " . $e->getMessage();
}
?>
