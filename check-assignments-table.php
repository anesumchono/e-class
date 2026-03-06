<?php
$pdo = new PDO('mysql:host=127.0.0.1;dbname=e_classroom_db', 'root', '');

echo "=== Check if assignments table exists ===\n";
$stmt = $pdo->query("SHOW TABLES LIKE 'assignments'");
if ($stmt->rowCount() > 0) {
    echo "Assignments table exists\n";
    
    echo "\n=== Assignments Table Structure ===\n";
    $stmt = $pdo->query('DESCRIBE assignments');
    while ($column = $stmt->fetch(PDO::FETCH_ASSOC)) {
        echo "{$column['Field']} - {$column['Type']} - {$column['Null']} - {$column['Key']}\n";
    }
} else {
    echo "Assignments table does NOT exist\n";
}

echo "\n=== Check if assignment_submissions table exists ===\n";
$stmt = $pdo->query("SHOW TABLES LIKE 'assignment_submissions'");
if ($stmt->rowCount() > 0) {
    echo "Assignment_submissions table exists\n";
    
    echo "\n=== Assignment_submissions Table Structure ===\n";
    $stmt = $pdo->query('DESCRIBE assignment_submissions');
    while ($column = $stmt->fetch(PDO::FETCH_ASSOC)) {
        echo "{$column['Field']} - {$column['Type']} - {$column['Null']} - {$column['Key']}\n";
    }
} else {
    echo "Assignment_submissions table does NOT exist\n";
}
?>