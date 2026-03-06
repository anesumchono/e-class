<?php
$pdo = new PDO('mysql:host=127.0.0.1;dbname=e_classroom_db', 'root', '');

echo "=== Current Users ===\n";
$stmt = $pdo->query('SELECT id, name, role, faculty, ec_number, student_id FROM users ORDER BY role, name');
while ($user = $stmt->fetch(PDO::FETCH_ASSOC)) {
    echo "ID: {$user['id']}, Name: {$user['name']}, Role: {$user['role']}";
    if ($user['faculty']) echo ", Faculty: {$user['faculty']}";
    if ($user['ec_number']) echo ", EC: {$user['ec_number']}";
    if ($user['student_id']) echo ", Student ID: {$user['student_id']}";
    echo "\n";
}

echo "\n=== Current Modules ===\n";
$stmt = $pdo->query('SELECT id, name, code, faculty, lecturer_id FROM modules ORDER BY faculty, name');
while ($module = $stmt->fetch(PDO::FETCH_ASSOC)) {
    echo "ID: {$module['id']}, Name: {$module['name']}, Code: {$module['code']}, Faculty: {$module['faculty']}, Lecturer: {$module['lecturer_id']}\n";
}

echo "\n=== Current Classes ===\n";
$stmt = $pdo->query('SELECT id, name, class_code, module_id, lecturer_id FROM classes ORDER BY name');
while ($class = $stmt->fetch(PDO::FETCH_ASSOC)) {
    echo "ID: {$class['id']}, Name: {$class['name']}, Code: {$class['class_code']}, Module: {$class['module_id']}, Lecturer: {$class['lecturer_id']}\n";
}

echo "\n=== Current Assignments ===\n";
// Check if assignments table exists first
$stmt = $pdo->query("SHOW TABLES LIKE 'assignments'");
if ($stmt->rowCount() > 0) {
    $stmt = $pdo->query('SELECT id, title, class_id, lecturer_id, due_date FROM assignments ORDER BY due_date');
    while ($assignment = $stmt->fetch(PDO::FETCH_ASSOC)) {
        echo "ID: {$assignment['id']}, Title: {$assignment['title']}, Class: {$assignment['class_id']}, Lecturer: {$assignment['lecturer_id']}, Due: {$assignment['due_date']}\n";
    }
} else {
    echo "No assignments table found\n";
}
?>