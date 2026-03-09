<?php
header('Content-Type: application/json');
header('Cache-Control: no-store, no-cache, must-revalidate');

$pdo = new PDO('mysql:host=127.0.0.1;dbname=e_classroom_db', 'root', '');
$pdo->setAttribute(PDO::ATTR_ERRMODE, PDO::ERRMODE_EXCEPTION);

$lecturerId = $_GET['lecturer_id'] ?? 8;

try {
    $stmt = $pdo->prepare("
        SELECT c.*, m.name as module_name, m.code as module_code, m.faculty,
               (SELECT COUNT(*) FROM class_enrollments WHERE class_id = c.id) as student_count
        FROM classes c
        JOIN modules m ON c.module_id = m.id
        WHERE c.lecturer_id = ?
        ORDER BY c.created_at DESC
    ");
    $stmt->execute([$lecturerId]);
    
    $classes = $stmt->fetchAll(PDO::FETCH_ASSOC);
    echo json_encode(['success' => true, 'data' => $classes]);
} catch (PDOException $e) {
    echo json_encode(['success' => false, 'error' => $e->getMessage()]);
}
