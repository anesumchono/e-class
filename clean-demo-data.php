<?php
// Clean up all demo data from the system

header('Content-Type: text/html; charset=utf-8');

try {
    $pdo = new PDO('mysql:host=127.0.0.1;dbname=e_classroom_db', 'root', '');
    $pdo->setAttribute(PDO::ATTR_ERRMODE, PDO::ERRMODE_EXCEPTION);
    
    echo "<h2>Cleaning Demo Data</h2>";
    
    // 1. Remove demo assignments
    echo "<h3>1. Removing Demo Assignments:</h3>";
    $stmt = $pdo->query("SELECT COUNT(*) as count FROM assignments");
    $beforeAssignments = $stmt->fetch()['count'];
    
    $pdo->exec("DELETE FROM assignment_submissions");
    $pdo->exec("DELETE FROM assignments");
    
    echo "<p style='color: green;'>✓ Removed all assignments and submissions</p>";
    echo "<p>Before: $beforeAssignments assignments</p>";
    
    // 2. Remove demo modules (keep only real ones)
    echo "<h3>2. Removing Demo Modules:</h3>";
    $stmt = $pdo->query("SELECT COUNT(*) as count FROM modules");
    $beforeModules = $stmt->fetch()['count'];
    
    // Remove modules that look like demo data
    $pdo->exec("DELETE FROM modules WHERE name LIKE '%demo%' OR name LIKE '%test%' OR name LIKE '%sample%'");
    
    $stmt = $pdo->query("SELECT COUNT(*) as count FROM modules");
    $afterModules = $stmt->fetch()['count'];
    
    echo "<p style='color: green;'>✓ Removed demo modules</p>";
    echo "<p>Before: $beforeModules modules, After: $afterModules modules</p>";
    
    // 3. Remove demo lecturers (keep only real registered ones)
    echo "<h3>3. Removing Demo Lecturers:</h3>";
    $stmt = $pdo->query("SELECT COUNT(*) as count FROM users WHERE role = 'lecturer'");
    $beforeLecturers = $stmt->fetch()['count'];
    
    // Remove lecturers that look like demo data
    $pdo->exec("DELETE FROM users WHERE role = 'lecturer' AND (name LIKE '%demo%' OR name LIKE '%test%' OR name LIKE '%sample%' OR ec_number LIKE 'DEMO%')");
    
    $stmt = $pdo->query("SELECT COUNT(*) as count FROM users WHERE role = 'lecturer'");
    $afterLecturers = $stmt->fetch()['count'];
    
    echo "<p style='color: green;'>✓ Removed demo lecturers</p>";
    echo "<p>Before: $beforeLecturers lecturers, After: $afterLecturers lecturers</p>";
    
    // 4. Remove demo classes
    echo "<h3>4. Removing Demo Classes:</h3>";
    $stmt = $pdo->query("SELECT COUNT(*) as count FROM classes");
    $beforeClasses = $stmt->fetch()['count'];
    
    $pdo->exec("DELETE FROM class_enrollments");
    $pdo->exec("DELETE FROM classes WHERE name LIKE '%demo%' OR name LIKE '%test%' OR name LIKE '%sample%'");
    
    $stmt = $pdo->query("SELECT COUNT(*) as count FROM classes");
    $afterClasses = $stmt->fetch()['count'];
    
    echo "<p style='color: green;'>✓ Removed demo classes and enrollments</p>";
    echo "<p>Before: $beforeClasses classes, After: $afterClasses classes</p>";
    
    // 5. Show remaining real data
    echo "<h3>5. Remaining Real Data:</h3>";
    
    // Real users
    $stmt = $pdo->query("SELECT role, COUNT(*) as count FROM users GROUP BY role");
    $users = $stmt->fetchAll(PDO::FETCH_ASSOC);
    
    echo "<p><strong>Users by role:</strong></p>";
    echo "<ul>";
    foreach ($users as $user) {
        echo "<li>{$user['role']}: {$user['count']}</li>";
    }
    echo "</ul>";
    
    // Real modules
    $stmt = $pdo->query("SELECT * FROM modules ORDER BY faculty, name");
    $modules = $stmt->fetchAll(PDO::FETCH_ASSOC);
    
    echo "<p><strong>Remaining modules:</strong></p>";
    if (count($modules) > 0) {
        echo "<table border='1' cellpadding='5'>";
        echo "<tr><th>Name</th><th>Code</th><th>Faculty</th></tr>";
        foreach ($modules as $m) {
            echo "<tr><td>{$m['name']}</td><td>{$m['code']}</td><td>{$m['faculty']}</td></tr>";
        }
        echo "</table>";
    } else {
        echo "<p>No modules remaining</p>";
    }
    
    echo "<hr>";
    echo "<p style='color: green; font-weight: bold;'>✓ Demo data cleanup completed!</p>";
    echo "<p>The system is now clean and ready for real use.</p>";
    
} catch (PDOException $e
) {
    echo "<p style='color: red;'>Database Error: " . $e->getMessage() . "</p>";
}
?>