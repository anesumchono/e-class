<?php
// Fix submissions loading issue

header('Content-Type: text/html; charset=utf-8');

try {
    $pdo = new PDO('mysql:host=127.0.0.1;dbname=e_classroom_db', 'root', '');
    $pdo->setAttribute(PDO::ATTR_ERRMODE, PDO::ERRMODE_EXCEPTION);
    
    echo "<h2>Fix Submissions Loading Issue</h2>";
    
    // 1. Check if assignment_submissions table has the correct structure
    echo "<h3>1. Assignment Submissions Table Structure:</h3>";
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
    
    // 2. Check if there are any submissions
    echo "<h3>2. Current Submissions:</h3>";
    $stmt = $pdo->query("
        SELECT s.*, a.title as assignment_title, u.name as student_name
        FROM assignment_submissions s
        LEFT JOIN assignments a ON s.assignment_id = a.id
        LEFT JOIN users u ON s.student_id = u.id
        ORDER BY s.submitted_at DESC
    ");
    $submissions = $stmt->fetchAll(PDO::FETCH_ASSOC);
    
    if (count($submissions) > 0) {
        echo "<table border='1' cellpadding='5'>";
        echo "<tr><th>ID</th><th>Assignment</th><th>Student</th><th>File</th><th>Late</th><th>Submitted</th></tr>";
        foreach ($submissions as $s) {
            echo "<tr>";
            echo "<td>{$s['id']}</td>";
            echo "<td>{$s['assignment_title']}</td>";
            echo "<td>{$s['student_name']}</td>";
            echo "<td>{$s['file_path']}</td>";
            echo "<td>" . ($s['is_late'] ? 'Yes' : 'No') . "</td>";
            echo "<td>{$s['submitted_at']}</td>";
            echo "</tr>";
        }
        echo "</table>";
    } else {
        echo "<p style='color: orange;'>No submissions found</p>";
    }
    
    // 3. Test submissions API for a specific assignment
    echo "<h3>3. Testing Submissions API:</h3>";
    
    // Get first assignment
    $stmt = $pdo->query("SELECT id, title FROM assignments LIMIT 1");
    $assignment = $stmt->fetch(PDO::FETCH_ASSOC);
    
    if ($assignment) {
        $assignmentId = $assignment['id'];
        $apiUrl = "http://localhost/e-classroom/api/index.php?action=submissions&assignment_id=$assignmentId";
        
        echo "<p>Testing API: <code>$apiUrl</code></p>";
        
        $context = stream_context_create([
            'http' => [
                'method' => 'GET',
                'header' => 'Content-Type: application/json'
            ]
        ]);
        
        $response = file_get_contents($apiUrl, false, $context);
        
        if ($response) {
            echo "<p><strong>API Response:</strong></p>";
            echo "<pre>" . htmlspecialchars($response) . "</pre>";
            
            $data = json_decode($response, true);
            if ($data && isset($data['data'])) {
                echo "<p style='color: green;'>✓ API working correctly, found " . count($data['data']) . " submissions</p>";
            } else {
                echo "<p style='color: red;'>✗ API response format issue</p>";
            }
        } else {
            echo "<p style='color: red;'>✗ API call failed</p>";
        }
    } else {
        echo "<p style='color: orange;'>No assignments found to test with</p>";
    }
    
} catch (PDOException $e) {
    echo "<p style='color: red;'>Database Error: " . $e->getMessage() . "</p>";
}
?>