<?php
$pdo = new PDO('mysql:host=127.0.0.1;dbname=e_classroom_db', 'root', '');

echo "=== DEPARTMENTS IN DATABASE ===\n\n";
$stmt = $pdo->query('SELECT id, name FROM departments ORDER BY name');
$depts = $stmt->fetchAll(PDO::FETCH_ASSOC);

if (empty($depts)) {
    echo "No departments found.\n";
} else {
    foreach ($depts as $d) {
        echo "- {$d['name']}\n";
    }
}
?>
