<?php
// Test librarian login
$host = '127.0.0.1';
$dbname = 'e_classroom_db';
$username = 'root';
$password = '';

try {
    $pdo = new PDO("mysql:host=$host;dbname=$dbname;charset=utf8mb4", $username, $password);
    $pdo->setAttribute(PDO::ATTR_ERRMODE, PDO::ERRMODE_EXCEPTION);
    
    // Get the librarian
    $stmt = $pdo->prepare("SELECT * FROM users WHERE ec_number = ? AND role = 'librarian'");
    $stmt->execute(['5700']);
    $user = $stmt->fetch(PDO::FETCH_ASSOC);
    
    if (!$user) {
        echo "Librarian not found!\n";
        exit;
    }
    
    echo "=== LIBRARIAN FOUND ===\n";
    echo "EC Number: " . $user['ec_number'] . "\n";
    echo "Name: " . $user['name'] . "\n";
    echo "Email: " . $user['email'] . "\n";
    echo "Role: " . $user['role'] . "\n";
    echo "Faculty: " . ($user['faculty'] ?? 'NULL') . "\n";
    echo "\n";
    
    // Test password
    $testPassword = "password123"; // Try common test password
    
    echo "=== PASSWORD TEST ===\n";
    echo "Testing password: $testPassword\n";
    
    if (password_verify($testPassword, $user['password'])) {
        echo "✓ Password matches!\n";
    } else {
        echo "✗ Password does NOT match\n";
        echo "\nPassword hash in DB: " . substr($user['password'], 0, 30) . "...\n";
        echo "\nTry these common passwords:\n";
        
        $commonPasswords = ['password', 'password123', '12345678', 'admin123', 'librarian'];
        foreach ($commonPasswords as $pwd) {
            if (password_verify($pwd, $user['password'])) {
                echo "✓ FOUND IT! Password is: $pwd\n";
                break;
            }
        }
    }
    
} catch (PDOException $e) {
    echo "Error: " . $e->getMessage();
}
?>
