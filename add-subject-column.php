<?php
// Add subject column to users table if it doesn't exist

try {
    $pdo = new PDO('mysql:host=127.0.0.1;dbname=e_classroom_db', 'root', '');
    $pdo->setAttribute(PDO::ATTR_ERRMODE, PDO::ERRMODE_EXCEPTION);
    
    // Check if subject column exists
    $stmt = $pdo->query("DESCRIBE users");
    $columns = $stmt->fetchAll(PDO::FETCH_ASSOC);
    $hasSubject = in_array('subject', array_column($columns, 'Field'));
    
    if (!$hasSubject) {
        $pdo->exec("ALTER TABLE users ADD COLUMN subject VARCHAR(100) DEFAULT NULL AFTER department");
        echo json_encode(['success' => true, 'message' => 'subject column added']);
    } else {
        echo json_encode(['success' => true, 'message' => 'subject column already exists']);
    }
} catch (PDOException $e) {
    echo json_encode(['error' => $e->getMessage()]);
}
?>