<?php
// Add is_active column to assignments table if it doesn't exist

$pdo = new PDO('mysql:host=127.0.0.1;dbname=e_classroom_db', 'root', '');
$pdo->setAttribute(PDO::ATTR_ERRMODE, PDO::ERRMODE_EXCEPTION);

echo "<h2>Adding is_active column to assignments table</h2>";

try {
    // Check if column exists
    $stmt = $pdo->query("SHOW COLUMNS FROM assignments LIKE 'is_active'");
    $exists = $stmt->fetch();
    
    if ($exists) {
        echo "<p style='color: green;'>✓ is_active column already exists</p>";
    } else {
        echo "<p style='color: orange;'>Column doesn't exist, adding it...</p>";
        $pdo->exec("ALTER TABLE assignments ADD COLUMN is_active TINYINT(1) DEFAULT 1 AFTER max_score");
        echo "<p style='color: green;'>✓ is_active column added successfully</p>";
    }
    
    // Show current structure
    echo "<h3>Current assignments table structure:</h3>";
    $stmt = $pdo->query("DESCRIBE assignments");
    echo "<table border='1' cellpadding='5'>";
    echo "<tr><th>Field</th><th>Type</th><th>Null</th><th>Default</th></tr>";
    while ($row = $stmt->fetch(PDO::FETCH_ASSOC)) {
        $highlight = ($row['Field'] == 'is_active') ? ' style="background: yellow;"' : '';
        echo "<tr$highlight>";
        echo "<td>{$row['Field']}</td>";
        echo "<td>{$row['Type']}</td>";
        echo "<td>{$row['Null']}</td>";
        echo "<td>{$row['Default']}</td>";
        echo "</tr>";
    }
    echo "</table>";
    
} catch (Exception $e) {
    echo "<p style='color: red;'>Error: " . $e->getMessage() . "</p>";
}
?>
