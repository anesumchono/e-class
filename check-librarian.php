<?php
// Check librarian in database
$host = '127.0.0.1';
$dbname = 'e_classroom_db';
$username = 'root';
$password = '';

try {
    $pdo = new PDO("mysql:host=$host;dbname=$dbname;charset=utf8mb4", $username, $password);
    $pdo->setAttribute(PDO::ATTR_ERRMODE, PDO::ERRMODE_EXCEPTION);
    
    echo "=== ALL LIBRARIANS IN DATABASE ===\n\n";
    
    $stmt = $pdo->query("SELECT id, ec_number, id_number, name, email, role, faculty FROM users WHERE role = 'librarian'");
    $librarians = $stmt->fetchAll(PDO::FETCH_ASSOC);
    
    if (empty($librarians)) {
        echo "No librarians found in database.\n";
    } else {
        foreach ($librarians as $lib) {
            echo "ID: " . $lib['id'] . "\n";
            echo "EC Number: " . $lib['ec_number'] . "\n";
            echo "ID Number: " . $lib['id_number'] . "\n";
            echo "Name: " . $lib['name'] . "\n";
            echo "Email: " . $lib['email'] . "\n";
            echo "Faculty: " . ($lib['faculty'] ?? 'NULL') . "\n";
            echo "---\n";
        }
    }
    
    echo "\n=== ALL USERS (for checking duplicates) ===\n\n";
    $stmt = $pdo->query("SELECT id, ec_number, id_number, email, role FROM users ORDER BY id DESC LIMIT 10");
    $users = $stmt->fetchAll(PDO::FETCH_ASSOC);
    
    foreach ($users as $user) {
        echo "ID: {$user['id']} | Role: {$user['role']} | EC: {$user['ec_number']} | ID#: {$user['id_number']} | Email: {$user['email']}\n";
    }
    
} catch (PDOException $e) {
    echo "Error: " . $e->getMessage();
}
?>
