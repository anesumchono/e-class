<?php
// EMERGENCY FIX: Delete all classes and start fresh
// This is the quickest way to fix the duplicate code issue

$host = '127.0.0.1';
$dbname = 'e_classroom_db';
$username = 'root';
$password = '';

try {
    $pdo = new PDO("mysql:host=$host;dbname=$dbname;charset=utf8mb4", $username, $password);
    $pdo->setAttribute(PDO::ATTR_ERRMODE, PDO::ERRMODE_EXCEPTION);
    
    echo "<!DOCTYPE html><html><head><title>Emergency Fix</title>";
    echo "<style>
        body { font-family: Arial; padding: 30px; background: #f5f5f5; }
        .container { max-width: 800px; margin: 0 auto; background: white; padding: 30px; border-radius: 10px; box-shadow: 0 2px 10px rgba(0,0,0,0.1); }
        .success { color: #28a745; font-weight: bold; }
        .warning { color: #ffc107; font-weight: bold; }
        .error { color: #dc3545; font-weight: bold; }
        .step { background: #f8f9fa; padding: 15px; margin: 15px 0; border-left: 4px solid #007bff; }
        button { background: #007bff; color: white; border: none; padding: 10px 20px; border-radius: 5px; cursor: pointer; font-size: 16px; }
        button:hover { background: #0056b3; }
    </style>";
    echo "</head><body><div class='container'>";
    
    echo "<h1>🚨 Emergency Fix: Delete All Classes</h1>";
    
    // Check if user confirmed
    if (!isset($_GET['confirm'])) {
        echo "<div class='warning'>";
        echo "<h2>⚠️ WARNING</h2>";
        echo "<p>This will delete ALL classes and enrollments from the database.</p>";
        echo "<p>This is the quickest way to fix the duplicate class code error.</p>";
        echo "<h3>What will be deleted:</h3>";
        echo "<ul>";
        echo "<li>All classes created by lecturers</li>";
        echo "<li>All student enrollments</li>";
        echo "</ul>";
        echo "<h3>What will NOT be deleted:</h3>";
        echo "<ul>";
        echo "<li>Users (students, lecturers, HODs)</li>";
        echo "<li>Modules</li>";
        echo "<li>Subjects</li>";
        echo "<li>Assignments</li>";
        echo "<li>Library resources</li>";
        echo "</ul>";
        echo "</div>";
        
        // Show current classes
        $stmt = $pdo->query("SELECT COUNT(*) as count FROM classes");
        $classCount = $stmt->fetch(PDO::FETCH_ASSOC)['count'];
        
        $stmt = $pdo->query("SELECT COUNT(*) as count FROM class_enrollments");
        $enrollCount = $stmt->fetch(PDO::FETCH_ASSOC)['count'];
        
        echo "<div class='step'>";
        echo "<h3>Current Database Status:</h3>";
        echo "<p>Classes: <strong>{$classCount}</strong></p>";
        echo "<p>Enrollments: <strong>{$enrollCount}</strong></p>";
        echo "</div>";
        
        echo "<form method='get'>";
        echo "<input type='hidden' name='confirm' value='yes'>";
        echo "<button type='submit'>Yes, Delete All Classes</button>";
        echo "</form>";
        
        echo "<p style='margin-top: 20px;'><a href='javascript:history.back()'>← Go Back</a></p>";
        
    } else {
        // User confirmed, proceed with deletion
        echo "<h2>Processing...</h2>";
        
        // Step 1: Delete enrollments
        echo "<div class='step'>";
        echo "<h3>Step 1: Deleting Class Enrollments</h3>";
        $stmt = $pdo->query("DELETE FROM class_enrollments");
        $deleted = $stmt->rowCount();
        echo "<p class='success'>✓ Deleted {$deleted} enrollment(s)</p>";
        echo "</div>";
        
        // Step 2: Delete classes
        echo "<div class='step'>";
        echo "<h3>Step 2: Deleting Classes</h3>";
        $stmt = $pdo->query("DELETE FROM classes");
        $deleted = $stmt->rowCount();
        echo "<p class='success'>✓ Deleted {$deleted} class(es)</p>";
        echo "</div>";
        
        // Step 3: Reset auto-increment
        echo "<div class='step'>";
        echo "<h3>Step 3: Resetting Auto-Increment</h3>";
        $pdo->query("ALTER TABLE classes AUTO_INCREMENT = 1");
        $pdo->query("ALTER TABLE class_enrollments AUTO_INCREMENT = 1");
        echo "<p class='success'>✓ Reset complete</p>";
        echo "</div>";
        
        // Step 4: Verify
        echo "<div class='step'>";
        echo "<h3>Step 4: Verification</h3>";
        $stmt = $pdo->query("SELECT COUNT(*) as count FROM classes");
        $classCount = $stmt->fetch(PDO::FETCH_ASSOC)['count'];
        
        $stmt = $pdo->query("SELECT COUNT(*) as count FROM class_enrollments");
        $enrollCount = $stmt->fetch(PDO::FETCH_ASSOC)['count'];
        
        if ($classCount == 0 && $enrollCount == 0) {
            echo "<p class='success'>✓ SUCCESS! Database is clean.</p>";
            echo "<p>Classes: {$classCount}</p>";
            echo "<p>Enrollments: {$enrollCount}</p>";
        } else {
            echo "<p class='error'>✗ Something went wrong</p>";
        }
        echo "</div>";
        
        // Final instructions
        echo "<div style='background: #d4edda; padding: 20px; border-radius: 5px; margin-top: 20px;'>";
        echo "<h2 class='success'>✓ All Done!</h2>";
        echo "<h3>Next Steps:</h3>";
        echo "<ol>";
        echo "<li><strong>Restart Apache</strong> in XAMPP Control Panel</li>";
        echo "<li><strong>Clear browser cache</strong> (Ctrl+Shift+Delete)</li>";
        echo "<li><strong>Go to lecturer dashboard</strong></li>";
        echo "<li><strong>Create a new class</strong> - it will work now!</li>";
        echo "</ol>";
        echo "</div>";
        
        echo "<p style='margin-top: 20px;'><a href='/e-classroom/'>← Go to Home</a></p>";
    }
    
    echo "</div></body></html>";
    
} catch (PDOException $e) {
    echo "<div class='error'>";
    echo "<h2>❌ Database Error</h2>";
    echo "<p>" . $e->getMessage() . "</p>";
    echo "</div>";
}
?>
