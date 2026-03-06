<?php
$pdo = new PDO('mysql:host=127.0.0.1;dbname=e_classroom_db', 'root', '');

echo "Fixing assignments table structure...\n";

try {
    // Add missing columns to assignments table
    $pdo->exec("ALTER TABLE assignments ADD COLUMN IF NOT EXISTS lecturer_id INT NOT NULL AFTER class_id");
    echo "✅ Added lecturer_id column\n";
    
    $pdo->exec("ALTER TABLE assignments ADD COLUMN IF NOT EXISTS max_score INT DEFAULT 100 AFTER due_date");
    echo "✅ Added max_score column\n";
    
    $pdo->exec("ALTER TABLE assignments ADD COLUMN IF NOT EXISTS is_active BOOLEAN DEFAULT 1");
    echo "✅ Added is_active column\n";
    
    // Rename total_marks to max_score if it exists
    $stmt = $pdo->query("SHOW COLUMNS FROM assignments LIKE 'total_marks'");
    if ($stmt->rowCount() > 0) {
        $pdo->exec("ALTER TABLE assignments CHANGE total_marks max_score INT DEFAULT 100");
        echo "✅ Renamed total_marks to max_score\n";
    }
    
    // Fix assignment_submissions table
    $pdo->exec("ALTER TABLE assignment_submissions ADD COLUMN IF NOT EXISTS score INT NULL AFTER submitted_at");
    echo "✅ Added score column to submissions\n";
    
    $pdo->exec("ALTER TABLE assignment_submissions ADD COLUMN IF NOT EXISTS is_late BOOLEAN DEFAULT 0");
    echo "✅ Added is_late column to submissions\n";
    
    // Rename grade to score if it exists
    $stmt = $pdo->query("SHOW COLUMNS FROM assignment_submissions LIKE 'grade'");
    if ($stmt->rowCount() > 0) {
        $pdo->exec("ALTER TABLE assignment_submissions CHANGE grade score INT NULL");
        echo "✅ Renamed grade to score in submissions\n";
    }
    
    echo "\n✅ Assignments tables updated successfully!\n";
    
} catch (PDOException $e) {
    echo "❌ Error: " . $e->getMessage() . "\n";
}
?>