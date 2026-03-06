<?php
$pdo = new PDO('mysql:host=127.0.0.1;dbname=e_classroom_db', 'root', '');

echo "Checking student 25001 (David)...\n\n";

$stmt = $pdo->prepare("SELECT id, name, student_id, password FROM users WHERE student_id = ?");
$stmt->execute(['25001']);
$user = $stmt->fetch(PDO::FETCH_ASSOC);

if ($user) {
    echo "Found user:\n";
    echo "ID: {$user['id']}\n";
    echo "Name: {$user['name']}\n";
    echo "Student ID: {$user['student_id']}\n";
    echo "Password Hash: {$user['password']}\n\n";
    
    // Test passwords
    $testPasswords = ['12345678', '1234567', '123456', 'password', 'david123'];
    
    echo "Testing passwords:\n";
    foreach ($testPasswords as $pass) {
        if (password_verify($pass, $user['password'])) {
            echo "✓ Password '{$pass}' WORKS!\n";
        } else {
            echo "✗ Password '{$pass}' does not work\n";
        }
    }
} else {
    echo "User not found!\n";
}
