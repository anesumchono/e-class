<?php
// Check assignment submissions in the database

header('Content-Type: text/html; charset=utf-8');

try {
    $pdo = new PDO('mysql:host=127.0.0.1;dbname=e_classroom_db', 'root', '');
    $pdo->setAttribute(PDO::ATTR_ERRMODE, PDO::ERRMODE_EXCEPTION);
    
    echo "<h2>Assignment Submissions Debug</h2>";
    
    // 1. Check all submissions
    echo "<h3>1. All Submissions in Database:</h3>";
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
        echo "<tr><th>ID</th><th>Assignment</th><th>Student</th><th>File</th><th>Submitted</th><th>Score</th></tr>";
        foreach ($submissions as $s) {
            echo "<tr>";
            echo "<td>{$s['id']}</td>";
            echo "<td>{$s['assignment_title']}</td>";
            echo "<td>{$s['student_name']}</td>";
            echo "<td>{$s['file_path']}</td>";
            echo "<td>{$s['submitted_at']}</td>";
            echo "<td>" . ($s['score'] ?? 'Not graded') . "</td>";
            echo "</tr>";
        }
        echo "</table>";
    } else {
        echo "<p style='color: orange;'>No submissions found in database</p>";
    }
    
    // 2. Check assignment_submissions table structure
    echo "<h3>2. Assignment Submissions Table Structure:</h3>";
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
    
    // 3. Test the submissions API for assignment ID 3 (CONTINENTAL PLATES)
    echo "<h3>3. Testing Submissions API for Assignment ID 3:</h3>";
    $apiUrl = 'http://localhost/e-classroom/api/index.php?action=submissions&assignment_id=3';
    
    echo "<p><strong>API URL:</strong> <code>$apiUrl</code></p>";
    
    $context = stream_context_create([
        'http' => [
            'method' => 'GET',
            'header' => 'Content-Type: application/json'
        ]
    ]);
    
    $response = file_get_contents($apiUrl, false, $context);
    $httpCode = $http_response_header[0];
    
    echo "<p><strong>HTTP Status:</strong> $httpCode</p>";
    
    if ($response === false) {
        echo "<p style='color: red;'>Failed to get response from API</p>";
    } else {
        echo "<p><strong>Raw Response:</strong></p>";
        echo "<pre>" . htmlspecialchars($response) . "</pre>";
        
        $data = json_decode($response, true);
        if ($data) {
            echo "<p><strong>Parsed JSON:</strong></p>";
            echo "<pre>" . print_r($data, true) . "</pre>";
        }
    }
    
    // 4. Check if David (student_id = 7) has submitted anything
    echo "<h3>4. David's Submissions (Student ID 7):</h3>";
    $stmt = $pdo->prepare("
        SELECT s.*, a.title as assignment_title
        FROM assignment_submissions s
        LEFT JOIN assignments a ON s.assignment_id = a.id
        WHERE s.student_id = 7
        ORDER BY s.submitted_at DESC
    ");
    $stmt->execute();
    $davidSubmissions = $stmt->fetchAll(PDO::FETCH_ASSOC);
    
    if (count($davidSubmissions) > 0) {
        echo "<table border='1' cellpadding='5'>";
        echo "<tr><th>ID</th><th>Assignment</th><th>File</th><th>Submitted</th><th>Score</th></tr>";
        foreach ($davidSubmissions as $s) {
            echo "<tr>";
            echo "<td>{$s['id']}</td>";
            echo "<td>{$s['assignment_title']}</td>";
            echo "<td>{$s['file_path']}</td>";
            echo "<td>{$s['submitted_at']}</td>";
            echo "<td>" . ($s['score'] ?? 'Not graded') . "</td>";
            echo "</tr>";
        }
        echo "</table>";
    } else {
        echo "<p style='color: orange;'>David has not submitted any assignments yet</p>";
    }
    
    echo "<hr>";
    echo "<p><strong>Instructions:</strong></p>";
    echo "<ol>";
    echo "<li>If no submissions exist, David needs to submit an assignment first</li>";
    echo "<li>Go to student dashboard and submit an assignment</li>";
    echo "<li>Then check lecturer submissions page</li>";
    echo "</ol>";
    
} catch (PDOException $e) {
    echo "<p style='color: red;'>Database Error: " . $e->getMessage() . "</p>";
}
?>