<?php
// Check what might be blocking registration
$host = '127.0.0.1';
$dbname = 'e_classroom_db';
$username = 'root';
$password = '';

try {
    $pdo = new PDO("mysql:host=$host;dbname=$dbname;charset=utf8mb4", $username, $password);
    $pdo->setAttribute(PDO::ATTR_ERRMODE, PDO::ERRMODE_EXCEPTION);
    
    // Common test data that might be used
    $testData = [
        'ec_numbers' => ['LIB001', '5700', 'LIB002'],
        'id_numbers' => ['22-2017966A24', '63-123456A63'],
        'emails' => ['zhou@gmail.com', 'librarian@college.edu', 'lib@gmail.com']
    ];
    
    echo "=== CHECKING FOR EXISTING DATA ===\n\n";
    
    echo "EC Numbers in use:\n";
    $stmt = $pdo->query("SELECT ec_number, role, name FROM users WHERE ec_number IS NOT NULL");
    while ($row = $stmt->fetch(PDO::FETCH_ASSOC)) {
        echo "  - {$row['ec_number']} ({$row['role']}) - {$row['name']}\n";
    }
    
    echo "\nID Numbers in use:\n";
    $stmt = $pdo->query("SELECT id_number, role, name FROM users WHERE id_number IS NOT NULL");
    while ($row = $stmt->fetch(PDO::FETCH_ASSOC)) {
        echo "  - {$row['id_number']} ({$row['role']}) - {$row['name']}\n";
    }
    
    echo "\nEmails in use:\n";
    $stmt = $pdo->query("SELECT email, role, name FROM users");
    while ($row = $stmt->fetch(PDO::FETCH_ASSOC)) {
        echo "  - {$row['email']} ({$row['role']}) - {$row['name']}\n";
    }
    
    echo "\n=== SUGGESTIONS FOR NEW LIBRARIAN ===\n";
    echo "Use these values that are NOT in the database:\n";
    echo "EC Number: LIB001\n";
    echo "ID Number: 63-999999Z99\n";
    echo "Email: newlibrarian@college.edu\n";
    echo "Name: Jane Librarian\n";
    echo "Password: password123 (min 8 chars)\n";
    
} catch (PDOException $e) {
    echo "Error: " . $e->getMessage();
}
?>
