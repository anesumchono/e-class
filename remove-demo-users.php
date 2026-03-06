<?php
// Remove demo users from database
$host = '127.0.0.1';
$dbname = 'e_classroom_db';
$username = 'root';
$password = '';

try {
    $pdo = new PDO("mysql:host=$host;dbname=$dbname;charset=utf8mb4", $username, $password);
    $pdo->setAttribute(PDO::ATTR_ERRMODE, PDO::ERRMODE_EXCEPTION);
    
    echo "=== REMOVING DEMO USERS ===\n\n";
    
    // Delete demo lecturer (Dr PHISHER)
    echo "Deleting demo lecturer (Dr PHISHER)...\n";
    $stmt = $pdo->prepare("DELETE FROM users WHERE id = 1 AND ec_number = '7890'");
    $stmt->execute();
    echo "✓ Deleted " . $stmt->rowCount() . " lecturer(s)\n\n";
    
    // Delete demo HOD (Dr Munatsi)
    echo "Deleting demo HOD (Dr Munatsi)...\n";
    $stmt = $pdo->prepare("DELETE FROM users WHERE id = 2 AND ec_number = '6800'");
    $stmt->execute();
    echo "✓ Deleted " . $stmt->rowCount() . " HOD(s)\n\n";
    
    // Delete demo librarian (Dr Zhou)
    echo "Deleting demo librarian (Dr Zhou)...\n";
    $stmt = $pdo->prepare("DELETE FROM users WHERE id = 3 AND ec_number = '5700'");
    $stmt->execute();
    echo "✓ Deleted " . $stmt->rowCount() . " librarian(s)\n\n";
    
    echo "=== REMAINING USERS ===\n\n";
    
    $stmt = $pdo->query("
        SELECT 
            id,
            COALESCE(student_id, ec_number) as identifier,
            name,
            email,
            role,
            faculty,
            created_at
        FROM users
        ORDER BY id
    ");
    
    $users = $stmt->fetchAll(PDO::FETCH_ASSOC);
    
    if (empty($users)) {
        echo "No users remaining.\n";
    } else {
        foreach ($users as $user) {
            echo "ID: " . $user['id'] . "\n";
            echo "Identifier: " . $user['identifier'] . "\n";
            echo "Name: " . $user['name'] . "\n";
            echo "Email: " . $user['email'] . "\n";
            echo "Role: " . $user['role'] . "\n";
            echo "Faculty: " . ($user['faculty'] ?? 'N/A') . "\n";
            echo "Created: " . $user['created_at'] . "\n";
            echo "---\n";
        }
        
        echo "\nTotal users: " . count($users) . "\n";
    }
    
    echo "\n✓ Demo users removed successfully!\n";
    echo "✓ Only real registered users remain.\n";
    
} catch (PDOException $e) {
    echo "Error: " . $e->getMessage();
}
?>
