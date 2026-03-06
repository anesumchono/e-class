<?php
$pdo = new PDO('mysql:host=127.0.0.1;dbname=e_classroom_db', 'root', '');

$departments = [
    'Geography',
    'Mathematics',
    'English',
    'History',
    'Science',
    'Commerce',
    'Agriculture',
    'Home Economics',
    'Physical Education',
    'Music',
    'Art',
    'Religious Studies'
];

echo "Adding departments...\n\n";

foreach ($departments as $dept) {
    $stmt = $pdo->prepare("INSERT INTO departments (name, created_at, updated_at) VALUES (?, NOW(), NOW())");
    $stmt->execute([$dept]);
    echo "✅ Added: $dept\n";
}

echo "\n✅ All departments added successfully!\n";
?>
