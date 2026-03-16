<?php
// Add missing is_late column to assignment_submissions table

try {
    $pdo = new PDO('mysql:host=127.0.0.1;dbname=e_classroom_db', 'root', '');
    $pdo->setAttribute(PDO::ATTR_ERRMODE, PDO::ERRMODE_EXCEPTION);
    
    echo "<h2>Adding is_late Column to Assignment Submissions</h2>";
    
    // Check if is_late column already exists
    $stmt = $pdo->query("DESCRIBE assignment_submissions");
    $columns = $stmt->fetchAll(PDO::FETCH_ASSOC);
    
    $isLateExists = false;
    foreach ($columns as $column) {
        if ($column['Field'] === 'is_late') {
            $isLateExists = true;
            break;
        }
    }
    
    if ($isLateExists) {
        echo "<p style='color: orange;'>is_late column already exists!</p>";
    } else {
        // Add the is_late column
        $pdo->exec("ALTER TABLE assignment_submissions ADD COLUMN is_late BOOLEAN DEFAULT FALSE");
        echo "<p style='color: green;'>✓ Successfully added is_late column to assignment_submissions table</p>";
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
    echo "<p><strong>Now testing the API query:</strong></p>";
    
    // Test the API query
    $stmt = $pdo->prepare("
        SELECT a.*, c.name as class_name, m.name as module_name, u.name as lecturer_name,
               s.id as submission_id, s.submitted_at, s.score, s.is_late
        FROM assignments a
        INNER JOIN classes c ON a.class_id = c.id
        LEFT JOIN modules m ON c.module_id = m.id
        LEFT JOIN users u ON a.lecturer_id = u.id
        INNER JOIN class_enrollments e ON c.id = e.class_id
        LEFT JOIN assignment_submissions s ON a.id = s.assignment_id AND s.student_id = ?
        WHERE e.student_id = ? AND a.is_active = 1
        ORDER BY a.due_date ASC
    ");
    $stmt->execute([7, 7]);
    $assignments = $stmt->fetchAll(PDO::FETCH_ASSOC);
    
    echo "<p style='color: green;'>✓ API query executed successfully</p>";
    echo "<p>Found " . count($assignments) . " assignments for student ID 7</p>";
    
    if (count($assignments) > 0) {
        echo "<table border='1' cellpadding='5'>";
        echo "<tr><th>ID</th><th>Title</th><th>Class</th><th>Due Date</th><th>Submitted</th></tr>";
        foreach ($assignments as $a) {
            echo "<tr>";
            echo "<td>{$a['id']}</td>";
            echo "<td>{$a['title']}</td>";
            echo "<td>{$a['class_name']}</td>";
            echo "<td>{$a['due_date']}</td>";
            echo "<td>" . ($a['submission_id'] ? 'Yes' : 'No') . "</td>";
            echo "</tr>";
        }
        echo "</table>";
    }
    
} catch (PDOException $e) {
    echo "<p style='color: red;'>Error: " . $e->getMessage() . "</p>";
}
?>