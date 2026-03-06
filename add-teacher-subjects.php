<?php
$pdo = new PDO('mysql:host=127.0.0.1;dbname=e_classroom_db', 'root', '');

$subjects = [
    ['Geography', 'GEO101', 1], // department_id 1 (assuming Geography dept)
    ['History', 'HIS101', 1],
    ['Agriculture', 'AGR101', 1],
    ['Home Economics', 'HEC101', 1],
    ['Physical Education', 'PE101', 1],
    ['Music', 'MUS101', 1],
    ['Art', 'ART101', 1],
    ['Religious Studies', 'RS101', 1],
];

echo "Adding subjects for Teachers College...\n\n";

foreach ($subjects as $subject) {
    // Check if exists
    $stmt = $pdo->prepare("SELECT id FROM subjects WHERE code = ?");
    $stmt->execute([$subject[1]]);
    if ($stmt->fetch()) {
        echo "⏭️  Skipped: {$subject[0]} (already exists)\n";
        continue;
    }
    
    $stmt = $pdo->prepare("
        INSERT INTO subjects (name, code, department_id, created_at, updated_at)
        VALUES (?, ?, ?, NOW(), NOW())
    ");
    $stmt->execute($subject);
    echo "✅ Added: {$subject[0]} ({$subject[1]})\n";
}

echo "\n✅ All subjects added successfully!\n";
?>
