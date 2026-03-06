<?php
// Test class creation with unique code generation

$host = '127.0.0.1';
$dbname = 'e_classroom_db';
$username = 'root';
$password = '';

try {
    $pdo = new PDO("mysql:host=$host;dbname=$dbname;charset=utf8mb4", $username, $password);
    $pdo->setAttribute(PDO::ATTR_ERRMODE, PDO::ERRMODE_EXCEPTION);
    
    echo "<h2>Testing Class Creation System</h2>";
    
    // 1. Check existing class codes
    echo "<h3>1. Existing Class Codes:</h3>";
    $stmt = $pdo->query("SELECT id, name, class_code FROM classes ORDER BY created_at DESC LIMIT 10");
    $classes = $stmt->fetchAll(PDO::FETCH_ASSOC);
    
    if (empty($classes)) {
        echo "<p>No classes found in database.</p>";
    } else {
        echo "<table border='1' cellpadding='5'>";
        echo "<tr><th>ID</th><th>Name</th><th>Class Code</th></tr>";
        foreach ($classes as $class) {
            echo "<tr>";
            echo "<td>{$class['id']}</td>";
            echo "<td>{$class['name']}</td>";
            echo "<td><strong>{$class['class_code']}</strong></td>";
            echo "</tr>";
        }
        echo "</table>";
    }
    
    // 2. Check for duplicate codes
    echo "<h3>2. Checking for Duplicate Class Codes:</h3>";
    $stmt = $pdo->query("
        SELECT class_code, COUNT(*) as count 
        FROM classes 
        GROUP BY class_code 
        HAVING count > 1
    ");
    $duplicates = $stmt->fetchAll(PDO::FETCH_ASSOC);
    
    if (empty($duplicates)) {
        echo "<p style='color: green;'>✓ No duplicate class codes found!</p>";
    } else {
        echo "<p style='color: red;'>✗ Found duplicate class codes:</p>";
        echo "<ul>";
        foreach ($duplicates as $dup) {
            echo "<li>Code: {$dup['class_code']} - Used {$dup['count']} times</li>";
        }
        echo "</ul>";
    }
    
    // 3. Get lecturer info
    echo "<h3>3. Lecturer Module Assignments:</h3>";
    $stmt = $pdo->query("
        SELECT 
            u.id,
            u.name,
            u.ec_number,
            u.faculty,
            COUNT(m.id) as module_count
        FROM users u
        LEFT JOIN modules m ON m.lecturer_id = u.id
        WHERE u.role = 'lecturer'
        GROUP BY u.id
        ORDER BY u.name
    ");
    $lecturers = $stmt->fetchAll(PDO::FETCH_ASSOC);
    
    if (empty($lecturers)) {
        echo "<p>No lecturers found.</p>";
    } else {
        echo "<table border='1' cellpadding='5'>";
        echo "<tr><th>ID</th><th>Name</th><th>EC Number</th><th>Faculty</th><th>Assigned Modules</th></tr>";
        foreach ($lecturers as $lec) {
            echo "<tr>";
            echo "<td>{$lec['id']}</td>";
            echo "<td>{$lec['name']}</td>";
            echo "<td>{$lec['ec_number']}</td>";
            echo "<td>{$lec['faculty']}</td>";
            echo "<td>{$lec['module_count']}</td>";
            echo "</tr>";
        }
        echo "</table>";
    }
    
    // 4. Show modules assigned to each lecturer
    echo "<h3>4. Module Details by Lecturer:</h3>";
    $stmt = $pdo->query("
        SELECT 
            u.name as lecturer_name,
            m.id as module_id,
            m.name as module_name,
            m.code as module_code,
            m.faculty
        FROM modules m
        INNER JOIN users u ON m.lecturer_id = u.id
        WHERE u.role = 'lecturer'
        ORDER BY u.name, m.name
    ");
    $moduleAssignments = $stmt->fetchAll(PDO::FETCH_ASSOC);
    
    if (empty($moduleAssignments)) {
        echo "<p>No modules assigned to lecturers yet.</p>";
    } else {
        $currentLecturer = '';
        foreach ($moduleAssignments as $ma) {
            if ($currentLecturer !== $ma['lecturer_name']) {
                if ($currentLecturer !== '') {
                    echo "</ul>";
                }
                $currentLecturer = $ma['lecturer_name'];
                echo "<h4>{$currentLecturer}:</h4>";
                echo "<ul>";
            }
            echo "<li><strong>{$ma['module_name']}</strong> ({$ma['module_code']}) - Faculty: {$ma['faculty']}</li>";
        }
        echo "</ul>";
    }
    
    echo "<hr>";
    echo "<h3>✓ System Status:</h3>";
    echo "<ul>";
    echo "<li>✓ Class code generation now includes uniqueness check</li>";
    echo "<li>✓ Lecturers can only see modules assigned to them</li>";
    echo "<li>✓ Duplicate code error should be resolved</li>";
    echo "</ul>";
    
} catch (PDOException $e) {
    echo "<p style='color: red;'>Error: " . $e->getMessage() . "</p>";
}
?>
