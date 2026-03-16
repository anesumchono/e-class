<?php
// Add missing score column to assignment_submissions table

try {
    $pdo = new PDO('mysql:host=127.0.0.1;dbname=e_classroom_db', 'root', '');
    $pdo->setAttribute(PDO::ATTR_ERRMODE, PDO::ERRMODE_EXCEPTION);
    
    echo "<h2>Adding Score Column to Assignment Submissions</h2>";
    
    // Check if score column already exists
    $stmt = $pdo->query("DESCRIBE assignment_submissions");
    $columns = $stmt->fetchAll(PDO::FETCH_ASSOC);
    
    $scoreExists = false;
    foreach ($columns as $column) {
        if ($column['Field'] === 'score') {
            $scoreExists = true;
            break;
        }
    }
    
    if ($scoreExists) {
        echo "<p style='color: orange;'>Score column already exists!</p>";
    } else {
        // Add the score column
        $pdo->exec("ALTER TABLE assignment_submissions ADD COLUMN score INT DEFAULT NULL");
        echo "<p style='color: green;'>✓ Successfully added score column to assignment_submissions table</p>";
    }
    
    // Show current table structure
    echo "<h3>Current assignment_submissions table structure:</h3>";
    $stmt = $pdo->query("DESCRIBE assignment_submissions");
    $columns = $stmt->fetchAll(PDO::FETCH_ASSOC);
    
    echo "<table border='1' cellpadding='5'>";
    echo "<tr><th>Field</th><th>Type</th><th>Null</th><th>Key</th><th>Default</th></tr>";
    foreach ($columns as $column) {
        echo "<tr>";
        echo "<td>{$column['Field']}</td>";
        echo "<td>{$column['Type']}</td>";
        echo "<td>{$column['Null']}</td>";
        echo "<td>{$column['Key']}</td>";
        echo "<td>{$column['Default']}</td>";
        echo "</tr>";
    }
    echo "</table>";
    
    echo "<hr>";
    echo "<p><strong>Next steps:</strong></p>";
    echo "<ol>";
    echo "<li>Refresh the student assignments page: <a href='http://localhost:3000/dashboard/student/assignments'>Student Assignments</a></li>";
    echo "<li>Check if assignments now appear for David</li>";
    echo "<li>Test assignment creation from lecturer side</li>";
    echo "</ol>";
    
} catch (PDOException $e) {
    echo "<p style='color: red;'>Error: " . $e->getMessage() . "</p>";
}
?>