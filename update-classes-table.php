<?php
$pdo = new PDO('mysql:host=127.0.0.1;dbname=e_classroom_db', 'root', '');

echo "Updating classes table structure...\n";

try {
    // Add missing columns to classes table
    $pdo->exec("ALTER TABLE classes ADD COLUMN IF NOT EXISTS class_code VARCHAR(10) UNIQUE");
    echo "✅ Added class_code column\n";
    
    $pdo->exec("ALTER TABLE classes ADD COLUMN IF NOT EXISTS schedule VARCHAR(255)");
    echo "✅ Added schedule column\n";
    
    $pdo->exec("ALTER TABLE classes ADD COLUMN IF NOT EXISTS room VARCHAR(100)");
    echo "✅ Added room column\n";
    
    $pdo->exec("ALTER TABLE classes ADD COLUMN IF NOT EXISTS max_students INT DEFAULT 50");
    echo "✅ Added max_students column\n";
    
    $pdo->exec("ALTER TABLE classes ADD COLUMN IF NOT EXISTS is_active BOOLEAN DEFAULT 1");
    echo "✅ Added is_active column\n";
    
    // Update existing classes to have class_codes if they don't
    $stmt = $pdo->query("SELECT id, code FROM classes WHERE class_code IS NULL OR class_code = ''");
    while ($class = $stmt->fetch(PDO::FETCH_ASSOC)) {
        $classCode = strtoupper(substr(md5(uniqid()), 0, 6));
        $updateStmt = $pdo->prepare("UPDATE classes SET class_code = ? WHERE id = ?");
        $updateStmt->execute([$classCode, $class['id']]);
        echo "✅ Updated class ID {$class['id']} with code {$classCode}\n";
    }
    
    echo "\n✅ Classes table updated successfully!\n";
    
} catch (PDOException $e) {
    echo "❌ Error: " . $e->getMessage() . "\n";
}
?>