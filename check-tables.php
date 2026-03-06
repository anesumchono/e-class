<?php
$pdo = new PDO('mysql:host=127.0.0.1;dbname=e_classroom_db', 'root', '');

echo "=== Classes Table Structure ===\n";
$stmt = $pdo->query('DESCRIBE classes');
while ($column = $stmt->fetch(PDO::FETCH_ASSOC)) {
    echo "{$column['Field']} - {$column['Type']} - {$column['Null']} - {$column['Key']}\n";
}

echo "\n=== Modules Table Structure ===\n";
$stmt = $pdo->query('DESCRIBE modules');
while ($column = $stmt->fetch(PDO::FETCH_ASSOC)) {
    echo "{$column['Field']} - {$column['Type']} - {$column['Null']} - {$column['Key']}\n";
}

echo "\n=== Check if classes table exists ===\n";
$stmt = $pdo->query("SHOW TABLES LIKE 'classes'");
if ($stmt->rowCount() > 0) {
    echo "Classes table exists\n";
} else {
    echo "Classes table does NOT exist\n";
}
?>