<?php
// Check assignments and enrollments

header('Content-Type: text/html; charset=utf-8');

$pdo = new PDO('mysql:host=127.0.0.1;dbname=e_classroom_db', 'root', '');
$pdo->setAttribute(PDO::ATTR_ERRMODE, PDO::ERRMODE_EXCEPTION);

echo "<h2>Assignment System Debug</h2>";

// 1. Check all assignments
echo "<h3>1. All Assignments in Database:</h3>";
$stmt = $pdo->query("
    SELECT a.id, a.title, a.class_id, a.lecturer_id, a.due_date, a.is_active,
           c.name as class_name, c.class_code,
           u.name as lecturer_name
    FROM assignments a
    LEFT JOIN classes c ON a.class_id = c.id
    LEFT JOIN users u ON a.lecturer_id = u.id
    ORDER BY a.created_at DESC
");
$assignments = $stmt->fetchAll(PDO::FETCH_ASSOC);

if (count($assignments) > 0) {
    echo "<table border='1' cellpadding='5'>";
    echo "<tr><th>ID</th><th>Title</th><th>Class</th><th>Code</th><th>Lecturer</th><th>Due Date</th><th>Active</th></tr>";
    foreach ($assignments as $a) {
        echo "<tr>";
        echo "<td>{$a['id']}</td>";
        echo "<td>{$a['title']}</td>";
        echo "<td>{$a['class_name']}</td>";
        echo "<td>{$a['class_code']}</td>";
        echo "<td>{$a['lecturer_name']}</td>";
        echo "<td>{$a['due_date']}</td>";
        echo "<td>" . ($a['is_active'] ? 'Yes' : 'No') . "</td>";
        echo "</tr>";
    }
    echo "</table>";
} else {
    echo "<p style='color: orange;'>No assignments found</p>";
}

// 2. Check David's enrollments
echo "<h3>2. David's Class Enrollments (Student ID 7):</h3>";
$stmt = $pdo->query("
    SELECT e.id, e.class_id, e.student_id,
           c.name as class_name, c.class_code,
           u.name as student_name
    FROM class_enrollments e
    LEFT JOIN classes c ON e.class_id = c.id
    LEFT JOIN users u ON e.student_id = u.id
    WHERE e.student_id = 7
");
$enrollments = $stmt->fetchAll(PDO::FETCH_ASSOC);

if (count($enrollments) > 0) {
    echo "<table border='1' cellpadding='5'>";
    echo "<tr><th>Enrollment ID</th><th>Class ID</th><th>Class Name</th><th>Code</th><th>Student</th></tr>";
    foreach ($enrollments as $e) {
        echo "<tr>";
        echo "<td>{$e['id']}</td>";
        echo "<td>{$e['class_id']}</td>";
        echo "<td>{$e['class_name']}</td>";
        echo "<td>{$e['class_code']}</td>";
        echo "<td>{$e['student_name']}</td>";
        echo "</tr>";
    }
    echo "</table>";
} else {
    echo "<p style='color: orange;'>David is not enrolled in any classes</p>";
}

// 3. Check if assignments match enrolled classes
echo "<h3>3. Assignments for David's Enrolled Classes:</h3>";
$stmt = $pdo->query("
    SELECT a.id, a.title, a.class_id, c.name as class_name, c.class_code
    FROM assignments a
    INNER JOIN classes c ON a.class_id = c.id
    INNER JOIN class_enrollments e ON c.id = e.class_id
    WHERE e.student_id = 7 AND a.is_active = 1
");
$matchedAssignments = $stmt->fetchAll(PDO::FETCH_ASSOC);

if (count($matchedAssignments) > 0) {
    echo "<p style='color: green;'>✓ Found " . count($matchedAssignments) . " assignments for David's classes:</p>";
    echo "<table border='1' cellpadding='5'>";
    echo "<tr><th>Assignment ID</th><th>Title</th><th>Class</th><th>Code</th></tr>";
    foreach ($matchedAssignments as $a) {
        echo "<tr>";
        echo "<td>{$a['id']}</td>";
        echo "<td>{$a['title']}</td>";
        echo "<td>{$a['class_name']}</td>";
        echo "<td>{$a['class_code']}</td>";
        echo "</tr>";
    }
    echo "</table>";
} else {
    echo "<p style='color: red;'>✗ No assignments found for David's enrolled classes</p>";
    echo "<p>This means either:</p>";
    echo "<ul>";
    echo "<li>No assignments have been created for the classes David is enrolled in</li>";
    echo "<li>The assignments are marked as inactive (is_active = 0)</li>";
    echo "</ul>";
}

// 4. Show the exact query that the API uses
echo "<h3>4. Testing API Query for Student ID 7:</h3>";
try {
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
    $apiResults = $stmt->fetchAll(PDO::FETCH_ASSOC);
    
    echo "<p style='color: green;'>✓ Query executed successfully</p>";
    echo "<p>Found " . count($apiResults) . " assignments</p>";
    
    if (count($apiResults) > 0) {
        echo "<pre>";
        print_r($apiResults);
        echo "</pre>";
    }
} catch (Exception $e) {
    echo "<p style='color: red;'>✗ Error: " . $e->getMessage() . "</p>";
}

echo "<hr>";
echo "<p><a href='http://localhost:3000/dashboard/student'>Back to Student Dashboard</a></p>";
?>
