<?php
$pdo = new PDO('mysql:host=127.0.0.1;dbname=e_classroom_db', 'root', '');

echo "Updating modules table structure...\n";

try {
    // Drop subject_id column and add faculty column
    $pdo->exec("ALTER TABLE modules DROP COLUMN subject_id");
    echo "✅ Dropped subject_id column\n";
    
    $pdo->exec("ALTER TABLE modules ADD COLUMN faculty VARCHAR(100) NOT NULL AFTER code");
    echo "✅ Added faculty column\n";
    
    echo "\n✅ Modules table updated successfully!\n";
    echo "Modules now have: id, name, code, faculty, lecturer_id, description, is_active\n";
    
} catch (PDOException $e) {
    echo "❌ Error: " . $e->getMessage() . "\n";
}
?>