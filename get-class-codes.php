<?php
$pdo = new PDO('mysql:host=127.0.0.1;dbname=e_classroom_db', 'root', '');

echo "=== ALL CLASSES WITH CODES ===\n\n";

$stmt = $pdo->query("
    SELECT c.id, c.name, c.class_code, c.code, c.lecturer_id,
           m.name as module_name, m.code as module_code,
           u.name as lecturer_name
    FROM classes c
    LEFT JOIN modules m ON c.module_id = m.id
    LEFT JOIN users u ON c.lecturer_id = u.id
    ORDER BY c.created_at DESC
");

$classes = $stmt->fetchAll(PDO::FETCH_ASSOC);

if (empty($classes)) {
    echo "No classes found in database.\n";
} else {
    echo "Found " . count($classes) . " class(es):\n\n";
    
    foreach ($classes as $class) {
        echo "━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━\n";
        echo "Class: {$class['name']}\n";
        echo "Module: {$class['module_name']} ({$class['module_code']})\n";
        echo "Lecturer: {$class['lecturer_name']}\n";
        echo "CLASS CODE: {$class['class_code']}\n";
        echo "━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━\n\n";
    }
    
    echo "\n📋 SHARE THESE CODES WITH STUDENTS:\n\n";
    foreach ($classes as $class) {
        echo "• {$class['name']}: {$class['class_code']}\n";
    }
}
