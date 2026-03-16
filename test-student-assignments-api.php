<?php
// Test the exact API call that the student assignments page makes

header('Content-Type: text/html; charset=utf-8');

echo "<h2>Testing Student Assignments API</h2>";

// Test the API endpoint directly
$apiUrl = 'http://localhost/e-classroom/api/index.php?action=getAssignments&student_id=7';

echo "<h3>Testing API URL:</h3>";
echo "<p><code>$apiUrl</code></p>";

// Make the API call
$context = stream_context_create([
    'http' => [
        'method' => 'GET',
        'header' => 'Content-Type: application/json'
    ]
]);

$response = file_get_contents($apiUrl, false, $context);
$httpCode = $http_response_header[0];

echo "<h3>API Response:</h3>";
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
        
        if (isset($data['data']) && is_array($data['data'])) {
            echo "<p style='color: green;'>✓ Found " . count($data['data']) . " assignments</p>";
        } else {
            echo "<p style='color: orange;'>No assignments in response data</p>";
        }
    } else {
        echo "<p style='color: red;'>Failed to parse JSON response</p>";
    }
}

echo "<hr>";

// Also test the database query directly
echo "<h3>Direct Database Query Test:</h3>";

try {
    $pdo = new PDO('mysql:host=127.0.0.1;dbname=e_classroom_db', 'root', '');
    $pdo->setAttribute(PDO::ATTR_ERRMODE, PDO::ERRMODE_EXCEPTION);
    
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
    
    echo "<p style='color: green;'>✓ Database query executed successfully</p>";
    echo "<p>Found " . count($assignments) . " assignments</p>";
    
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
    
} catch (Exception $e) {
    echo "<p style='color: red;'>Database Error: " . $e->getMessage() . "</p>";
}

echo "<hr>";
echo "<p><a href='http://localhost:3000/dashboard/student/assignments'>Back to Student Assignments</a></p>";
?>