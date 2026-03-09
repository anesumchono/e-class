<?php
$pdo = new PDO('mysql:host=127.0.0.1;dbname=e_classroom_db', 'root', '');
$pdo->setAttribute(PDO::ATTR_ERRMODE, PDO::ERRMODE_EXCEPTION);

echo "Deleting all classes and enrollments...\n\n";

try {
    // Delete all enrollments first (foreign key constraint)
    $stmt = $pdo->query("DELETE FROM class_enrollments");
    $enrollmentsDeleted = $stmt->rowCount();
    echo "✓ Deleted {$enrollmentsDeleted} enrollment(s)\n";
    
    // Delete all classes
    $stmt = $pdo->query("DELETE FROM classes");
    $classesDeleted = $stmt->rowCount();
    echo "✓ Deleted {$classesDeleted} class(es)\n";
    
    echo "\n✓ All classes and enrollments have been deleted!\n";
    echo "\nYou can now:\n";
    echo "1. Restart Apache in XAMPP\n";
    echo "2. Login as lecturer\n";
    echo "3. Create new classes\n";
    echo "4. Students can join with class codes\n";
    
} catch (PDOException $e) {
    echo "Error: " . $e->getMessage() . "\n";
}
