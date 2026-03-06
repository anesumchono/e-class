<?php
$pdo = new PDO('mysql:host=127.0.0.1;dbname=e_classroom_db', 'root', '');

echo "Deleting all demo library resources...\n";
$stmt = $pdo->exec('DELETE FROM library_resources');
echo "✅ Deleted all library resources.\n";
echo "Database is now clean and ready for real books.\n";
?>
