<?php
// Debug API errors
error_reporting(E_ALL);
ini_set('display_errors', 1);

header('Content-Type: text/html; charset=utf-8');

echo "<h2>API Debug - Testing Assignments Endpoint</h2>";

// Test 1: Check if API file exists
echo "<h3>1. Check API File:</h3>";
$apiFile = __DIR__ . '/api/index.php';
if (file_exists($apiFile)) {
    echo "<p style='color: green;'>✓ API file exists: $apiFile</p>";
} else {
    echo "<p style='color: red;'>✗ API file NOT found: $apiFile</p>";
    exit;
}

// Test 2: Database connection
echo "<h3>2. Database Connection:</h3>";
try {
    $pdo = new PDO('mysql:host=127.0.0.1;dbname=e_classroom_db', 'root', '');
    $pdo->setAttribute(PDO::ATTR_ERRMODE, PDO::ERRMODE_EXCEPTION);
    echo "<p style='color: green;'>✓ Database connected</p>";
} catch (PDOException $e) {
    echo "<p style='color: red;'>✗ Database error: " . $e->getMessage() . "</p>";
    exit;
}

// Test 3: Check student exists
echo "<h3>3. Check Student ID 7:</h3>";
try {
    $stmt = $pdo->prepare("SELECT id, name, email, role FROM users WHERE id = 7");
    $stmt->execute();
    $student = $stmt->fetch(PDO::FETCH_ASSOC);
    
    if ($student) {
        echo "<p style='color: green;'>✓ Student found:</p>";
        echo "<pre>";
        print_r($student);
        echo "</pre>";
    } else {
        echo "<p style='color: red;'>✗ Student ID 7 not found</p>";
    }
} catch (Exception $e) {
    echo "<p style='color: red;'>Error: " . $e->getMessage() . "</p>";
}

// Test 4: Check assignments table structure
echo "<h3>4. Assignments Table Structure:</h3>";
try {
    $stmt = $pdo->query("DESCRIBE assignments");
    echo "<table border='1' cellpadding='5'>";
    echo "<tr><th>Field</th><th>Type</th><th>Null</th></tr>";
    while ($row = $stmt->fetch(PDO::FETCH_ASSOC)) {
        echo "<tr><td>{$row['Field']}</td><td>{$row['Type']}</td><td>{$row['Null']}</td></tr>";
    }
    echo "</table>";
} catch (Exception $e) {
    echo "<p style='color: red;'>Error: " . $e->getMessage() . "</p>";
}

// Test 5: Try to fetch assignments for student 7
echo "<h3>5. Fetch Assignments for Student 7:</h3>";
try {
    $stmt = $pdo->prepare("
        SELECT 
            a.*,
            c.name as class_name,
            m.name as module_name,
            u.name as lecturer_name,
            s.id as submission_id,
            s.submitted_at,
            s.score,
            s.is_late
        FROM assignments a
        INNER JOIN classes c ON a.class_id = c.id
        LEFT JOIN modules m ON c.module_id = m.id
        LEFT JOIN users u ON a.lecturer_id = u.id
        LEFT JOIN class_enrollments ce ON c.id = ce.class_id AND ce.student_id = ?
        LEFT JOIN assignment_submissions s ON a.id = s.assignment_id AND s.student_id = ?
        WHERE a.is_active = 1 AND ce.id IS NOT NULL
        ORDER BY a.due_date ASC
    ");
    
    $stmt->execute([7, 7]);
    $assignments = $stmt->fetchAll(PDO::FETCH_ASSOC);
    
    echo "<p style='color: green;'>✓ Query executed successfully</p>";
    echo "<p>Found " . count($assignments) . " assignments</p>";
    
    if (count($assignments) > 0) {
        echo "<pre>";
        print_r($assignments);
        echo "</pre>";
    }
} catch (Exception $e) {
    echo "<p style='color: red;'>✗ Query error: " . $e->getMessage() . "</p>";
    echo "<pre>" . $e->getTraceAsString() . "</pre>";
}

// Test 6: Direct API call simulation
echo "<h3>6. Simulate API Call:</h3>";
echo "<p>Testing: GET /api/index.php?action=assignments&student_id=7</p>";

$_GET['action'] = 'assignments';
$_GET['student_id'] = '7';
$_SERVER['REQUEST_METHOD'] = 'GET';

ob_start();
try {
    include __DIR__ . '/api/index.php';
    $output = ob_get_clean();
    echo "<p style='color: green;'>✓ API executed</p>";
    echo "<h4>Response:</h4>";
    echo "<pre>" . htmlspecialchars($output) . "</pre>";
} catch (Exception $e) {
    ob_end_clean();
    echo "<p style='color: red;'>✗ API error: " . $e->getMessage() . "</p>";
    echo "<pre>" . $e->getTraceAsString() . "</pre>";
}
?>
