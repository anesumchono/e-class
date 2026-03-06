<?php
// Check all users including very recent ones
$host = '127.0.0.1';
$dbname = 'e_classroom_db';
$username = 'root';
$password = '';

try {
    $pdo = new PDO("mysql:host=$host;dbname=$dbname;charset=utf8mb4", $username, $password);
    $pdo->setAttribute(PDO::ATTR_ERRMODE, PDO::ERRMODE_EXCEPTION);
    
    echo "=== ALL USERS IN DATABASE (INCLUDING RECENT) ===\n\n";
    
    $stmt = $pdo->query("
        SELECT 
            id,
            COALESCE(student_id, ec_number) as identifier,
            name,
            email,
            role,
            faculty,
            department,
            created_at,
            updated_at
        FROM users
        ORDER BY created_at DESC
    ");
    
    $users = $stmt->fetchAll(PDO::FETCH_ASSOC);
    
    if (empty($users)) {
        echo "No users found in database.\n";
    } else {
        foreach ($users as $user) {
            echo "ID: " . $user['id'] . "\n";
            echo "Identifier: " . $user['identifier'] . "\n";
            echo "Name: " . $user['name'] . "\n";
            echo "Email: " . $user['email'] . "\n";
            echo "Role: " . $user['role'] . "\n";
            echo "Faculty: " . ($user['faculty'] ?? 'N/A') . "\n";
            echo "Department: " . ($user['department'] ?? 'N/A') . "\n";
            echo "Created: " . $user['created_at'] . "\n";
            echo "Updated: " . $user['updated_at'] . "\n";
            echo "---\n";
        }
        
        echo "\nTotal users: " . count($users) . "\n\n";
        
        // Count by role
        $roles = array_count_values(array_column($users, 'role'));
        echo "Users by role:\n";
        foreach ($roles as $role => $count) {
            echo "  $role: $count\n";
        }
    }
    
    // Specifically search for Dr Phisher
    echo "\n=== SEARCHING FOR 'DR PHISHER' ===\n\n";
    $stmt = $pdo->prepare("SELECT * FROM users WHERE LOWER(name) LIKE LOWER(?)");
    $stmt->execute(['%phisher%']);
    $phisher = $stmt->fetchAll(PDO::FETCH_ASSOC);
    
    if (empty($phisher)) {
        echo "No user with 'Phisher' in name found.\n";
    } else {
        foreach ($phisher as $user) {
            echo "Found:\n";
            echo "ID: " . $user['id'] . "\n";
            echo "Name: " . $user['name'] . "\n";
            echo "EC Number: " . $user['ec_number'] . "\n";
            echo "Role: " . $user['role'] . "\n";
            echo "Faculty: " . ($user['faculty'] ?? 'N/A') . "\n";
            echo "Created: " . $user['created_at'] . "\n";
        }
    }
    
} catch (PDOException $e) {
    echo "Error: " . $e->getMessage();
}
?>
