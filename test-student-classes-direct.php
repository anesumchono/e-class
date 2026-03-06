<?php
// Test student classes directly without going through Apache

$pdo = new PDO('mysql:host=127.0.0.1;dbname=e_classroom_db', 'root', '');
$pdo->setAttribute(PDO::ATTR_ERRMODE, PDO::ERRMODE_EXCEPTION);

$studentId = 7; // David's user ID

echo "Testing student classes for David (user_id: {$studentId})...\n\n";

try {
    $stmt = $pdo->prepare("
        SELECT c.*, m.name as module_name, m.code as module_code, m.faculty,
               u.name as lecturer_name,
               (SELECT COUNT(*) FROM class_enrollments WHERE class_id = c.id) as student_count
        FROM classes c
        JOIN modules m ON c.module_id = m.id
        JOIN users u ON c.lecturer_id = u.id
        JOIN class_enrollments ce ON c.id = ce.class_id
        WHERE ce.student_id = ? AND c.is_active = 1
        ORDER BY c.created_at DESC
    ");
    $stmt->execute([$studentId]);
    
    $classes = $stmt->fetchAll(PDO::FETCH_ASSOC);
    
    if (empty($classes)) {
        echo "No classes found.\n";
    } else {
        echo "Found " . count($classes) . " class(es):\n\n";
        echo json_encode(['data' => $classes], JSON_PRETTY_PRINT);
    }
} catch (PDOException $e) {
    echo "Error: " . $e->getMessage() . "\n";
}
