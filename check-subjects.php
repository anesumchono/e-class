<?php
$pdo = new PDO('mysql:host=127.0.0.1;dbname=e_classroom_db', 'root', '');
$stmt = $pdo->query('SELECT * FROM subjects');
$subjects = $stmt->fetchAll(PDO::FETCH_ASSOC);

echo "=== SUBJECTS IN DATABASE ===\n\n";
if (empty($subjects)) {
    echo "No subjects found.\n";
} else {
    foreach ($subjects as $s) {
        echo "ID: {$s['id']} - {$s['name']} ({$s['code']})\n";
    }
}
?>
