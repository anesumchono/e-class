<?php
$pdo = new PDO('mysql:host=127.0.0.1;dbname=e_classroom_db', 'root', '');
$stmt = $pdo->query('SELECT id, title, author, category FROM library_resources');
$resources = $stmt->fetchAll(PDO::FETCH_ASSOC);

echo "=== CURRENT LIBRARY RESOURCES ===\n\n";
if (empty($resources)) {
    echo "No resources found.\n";
} else {
    foreach ($resources as $r) {
        echo "ID: {$r['id']} - {$r['title']} by {$r['author']} ({$r['category']})\n";
    }
}
?>
