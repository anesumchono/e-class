<?php
$pdo = new PDO('mysql:host=127.0.0.1;dbname=e_classroom_db', 'root', '');
$pdo->setAttribute(PDO::ATTR_ERRMODE, PDO::ERRMODE_EXCEPTION);

echo "=== CLASSES IN DATABASE ===\n\n";

$stmt = $pdo->query("
    SELECT c.id, c.name, c.code, c.class_code, c.lecturer_id, c.module_id, c.is_active,
           m.name as module_name, m.code as module_code,
           u.name as lecturer_name
    FROM classes c
    LEFT JOIN modules m ON c.module_id = m.id
    LEFT JOIN users u ON c.lecturer_id = u.id
    ORDER BY c.id
");
$classes = $stmt->fetchAll(PDO::FETCH_ASSOC);

if (empty($classes)) {
    echo "No classes found.\n";
} else {
    echo "Found " . count($classes) . " class(es):\n\n";
    foreach ($classes as $class) {
        echo "Class #{$class['id']}: {$class['name']}\n";
        echo "  Code: {$class['code']}\n";
        echo "  Class Code: {$class['class_code']}\n";
        echo "  Module: {$class['module_name']} ({$class['module_code']})\n";
        echo "  Lecturer: {$class['lecturer_name']} (ID: {$class['lecturer_id']})\n";
        echo "  Active: " . ($class['is_active'] ? 'Yes' : 'No') . "\n";
        
        // Check enrollments
        $enrollStmt = $pdo->prepare("SELECT COUNT(*) FROM class_enrollments WHERE class_id = ?");
        $enrollStmt->execute([$class['id']]);
        $enrollCount = $enrollStmt->fetchColumn();
        echo "  Enrolled Students: {$enrollCount}\n";
        
        if ($enrollCount > 0) {
            $studentsStmt = $pdo->prepare("
                SELECT u.name, u.student_id 
                FROM class_enrollments ce
                JOIN users u ON ce.student_id = u.id
                WHERE ce.class_id = ?
            ");
            $studentsStmt->execute([$class['id']]);
            $students = $studentsStmt->fetchAll(PDO::FETCH_ASSOC);
            foreach ($students as $student) {
                echo "    - {$student['name']} ({$student['student_id']})\n";
            }
        }
        echo "\n";
    }
}

echo "\n=== TEST API CALLS ===\n\n";

// Test lecturer classes API
echo "Testing lecturer classes API...\n";
if (!empty($classes)) {
    $lecturerId = $classes[0]['lecturer_id'];
    echo "URL: http://localhost/e-classroom/api/index.php?action=classes&lecturer_id={$lecturerId}\n\n";
}

// Test student classes API
echo "Testing student classes API...\n";
$studentStmt = $pdo->query("SELECT id FROM users WHERE role = 'student' LIMIT 1");
$student = $studentStmt->fetch(PDO::FETCH_ASSOC);
if ($student) {
    echo "URL: http://localhost/e-classroom/api/index.php?action=classes&student_id={$student['id']}\n";
}
