<?php
// Test the newly registered librarian login
$host = '127.0.0.1';
$dbname = 'e_classroom_db';
$username = 'root';
$password = '';

try {
    $pdo = new PDO("mysql:host=$host;dbname=$dbname;charset=utf8mb4", $username, $password);
    $pdo->setAttribute(PDO::ATTR_ERRMODE, PDO::ERRMODE_EXCEPTION);
    
    $identifier = '9800'; // The new librarian EC
    $faculty = null; // No faculty for librarian
    
    echo "=== TESTING NEW LIBRARIAN LOGIN ===\n";
    echo "EC Number: $identifier\n";
    echo "Faculty: " . ($faculty ?? 'NULL') . "\n\n";
    
    // First check - is it a librarian?
    echo "Step 1: Checking if EC number belongs to a librarian...\n";
    $stmt = $pdo->prepare("SELECT * FROM users WHERE LOWER(ec_number) = LOWER(?) AND role = 'librarian'");
    $stmt->execute([$identifier]);
    $user = $stmt->fetch(PDO::FETCH_ASSOC);
    
    if ($user) {
        echo "✓ Found as librarian!\n";
        echo "Name: " . $user['name'] . "\n";
        echo "Email: " . $user['email'] . "\n";
        echo "Password hash: " . substr($user['password'], 0, 30) . "...\n\n";
        
        // Now test with the password they likely used
        echo "Step 2: Testing password...\n";
        $testPasswords = ['password123', 'librarian', '12345678', 'password'];
        
        foreach ($testPasswords as $pwd) {
            if (password_verify($pwd, $user['password'])) {
                echo "✓ Password is: $pwd\n\n";
                
                echo "=== LOGIN WOULD SUCCEED ===\n";
                echo "Use these credentials:\n";
                echo "EC Number: 9800\n";
                echo "Password: $pwd\n";
                break;
            }
        }
    } else {
        echo "✗ NOT found as librarian\n";
        echo "This means the API would check for faculty and fail with 422\n";
    }
    
} catch (PDOException $e) {
    echo "Error: " . $e->getMessage();
}
?>
