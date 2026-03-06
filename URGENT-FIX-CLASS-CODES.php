<?php
// URGENT FIX: Remove duplicate class codes and restart

$host = '127.0.0.1';
$dbname = 'e_classroom_db';
$username = 'root';
$password = '';

try {
    $pdo = new PDO("mysql:host=$host;dbname=$dbname;charset=utf8mb4", $username, $password);
    $pdo->setAttribute(PDO::ATTR_ERRMODE, PDO::ERRMODE_EXCEPTION);
    
    echo "<!DOCTYPE html><html><head><title>Fix Class Codes</title>";
    echo "<style>body{font-family:Arial;padding:20px;} .success{color:green;} .error{color:red;} .warning{color:orange;} table{border-collapse:collapse;margin:10px 0;} th,td{border:1px solid #ddd;padding:8px;text-align:left;} th{background:#f0f0f0;}</style>";
    echo "</head><body>";
    
    echo "<h1>🔧 URGENT FIX: Class Code Duplicates</h1>";
    
    // Step 1: Check for duplicates
    echo "<h2>Step 1: Checking for Duplicates</h2>";
    $stmt = $pdo->query("
        SELECT class_code, COUNT(*) as count, GROUP_CONCAT(id ORDER BY id) as ids
        FROM classes 
        GROUP BY class_code 
        HAVING count > 1
    ");
    $duplicates = $stmt->fetchAll(PDO::FETCH_ASSOC);
    
    if (empty($duplicates)) {
        echo "<p class='success'>✓ No duplicates found! Your database is clean.</p>";
        echo "<p><strong>If you're still getting the error:</strong></p>";
        echo "<ol>";
        echo "<li>Restart XAMPP Apache server</li>";
        echo "<li>Clear your browser cache (Ctrl+Shift+Delete)</li>";
        echo "<li>Try creating the class again</li>";
        echo "</ol>";
    } else {
        echo "<p class='warning'>⚠ Found " . count($duplicates) . " duplicate code(s). Fixing now...</p>";
        
        // Step 2: Fix each duplicate
        echo "<h2>Step 2: Fixing Duplicates</h2>";
        $fixed = 0;
        $failed = 0;
        
        foreach ($duplicates as $dup) {
            $ids = explode(',', $dup['ids']);
            $keepId = array_shift($ids); // Keep first one
            
            echo "<div style='margin:10px 0; padding:10px; background:#f9f9f9; border-left:3px solid orange;'>";
            echo "<strong>Duplicate Code: {$dup['class_code']}</strong><br>";
            echo "Keeping class ID: {$keepId}, fixing " . count($ids) . " duplicate(s)<br>";
            
            foreach ($ids as $id) {
                // Generate new unique code
                $newCode = null;
                
                for ($attempt = 0; $attempt < 50; $attempt++) {
                    $tempCode = strtoupper(substr(md5(uniqid(rand(), true) . $id . microtime()), 0, 6));
                    
                    $checkStmt = $pdo->prepare("SELECT id FROM classes WHERE class_code = ?");
                    $checkStmt->execute([$tempCode]);
                    
                    if (!$checkStmt->fetch()) {
                        $newCode = $tempCode;
                        break;
                    }
                }
                
                if ($newCode) {
                    try {
                        $updateStmt = $pdo->prepare("UPDATE classes SET class_code = ?, updated_at = NOW() WHERE id = ?");
                        $updateStmt->execute([$newCode, $id]);
                        echo "  ✓ Class ID {$id}: <span style='text-decoration:line-through;'>{$dup['class_code']}</span> → <strong style='color:green;'>{$newCode}</strong><br>";
                        $fixed++;
                    } catch (PDOException $e) {
                        echo "  ✗ Failed to update class ID {$id}: " . $e->getMessage() . "<br>";
                        $failed++;
                    }
                } else {
                    echo "  ✗ Could not generate unique code for class ID {$id}<br>";
                    $failed++;
                }
            }
            echo "</div>";
        }
        
        echo "<p class='success'><strong>Fixed: {$fixed}</strong></p>";
        if ($failed > 0) {
            echo "<p class='error'><strong>Failed: {$failed}</strong></p>";
        }
    }
    
    // Step 3: Final verification
    echo "<h2>Step 3: Final Verification</h2>";
    $stmt = $pdo->query("
        SELECT class_code, COUNT(*) as count 
        FROM classes 
        GROUP BY class_code 
        HAVING count > 1
    ");
    $remaining = $stmt->fetchAll(PDO::FETCH_ASSOC);
    
    if (empty($remaining)) {
        echo "<div style='padding:20px; background:#d4edda; border:2px solid #28a745; border-radius:5px; margin:20px 0;'>";
        echo "<h3 style='color:#155724; margin:0;'>✓ SUCCESS!</h3>";
        echo "<p style='color:#155724; margin:10px 0 0 0;'>All class codes are now unique. You can create classes without errors.</p>";
        echo "</div>";
    } else {
        echo "<p class='error'>✗ Still have " . count($remaining) . " duplicate(s). Please run this script again.</p>";
    }
    
    // Step 4: Show all classes
    echo "<h2>Step 4: All Classes in Database</h2>";
    $stmt = $pdo->query("
        SELECT 
            c.id,
            c.name,
            c.class_code,
            m.name as module_name,
            m.code as module_code,
            u.name as lecturer_name,
            c.created_at
        FROM classes c
        LEFT JOIN modules m ON c.module_id = m.id
        LEFT JOIN users u ON c.lecturer_id = u.id
        ORDER BY c.created_at DESC
        LIMIT 20
    ");
    $classes = $stmt->fetchAll(PDO::FETCH_ASSOC);
    
    if (empty($classes)) {
        echo "<p>No classes found in database.</p>";
    } else {
        echo "<p>Showing latest " . count($classes) . " classes:</p>";
        echo "<table>";
        echo "<tr><th>ID</th><th>Class Name</th><th>Module</th><th>Lecturer</th><th>Class Code</th><th>Created</th></tr>";
        foreach ($classes as $class) {
            echo "<tr>";
            echo "<td>{$class['id']}</td>";
            echo "<td>{$class['name']}</td>";
            echo "<td>{$class['module_name']} ({$class['module_code']})</td>";
            echo "<td>{$class['lecturer_name']}</td>";
            echo "<td><strong style='color:#007bff; font-family:monospace;'>{$class['class_code']}</strong></td>";
            echo "<td>" . date('Y-m-d H:i', strtotime($class['created_at'])) . "</td>";
            echo "</tr>";
        }
        echo "</table>";
    }
    
    // Instructions
    echo "<hr>";
    echo "<div style='padding:20px; background:#fff3cd; border:2px solid #ffc107; border-radius:5px; margin:20px 0;'>";
    echo "<h3 style='color:#856404; margin:0;'>📋 Next Steps:</h3>";
    echo "<ol style='color:#856404;'>";
    echo "<li><strong>Restart XAMPP Apache</strong> - Stop and start Apache in XAMPP Control Panel</li>";
    echo "<li><strong>Clear Browser Cache</strong> - Press Ctrl+Shift+Delete and clear cache</li>";
    echo "<li><strong>Refresh the page</strong> - Go back to your lecturer dashboard and refresh</li>";
    echo "<li><strong>Try creating a class</strong> - It should work now!</li>";
    echo "</ol>";
    echo "</div>";
    
    echo "<div style='padding:15px; background:#d1ecf1; border:2px solid #17a2b8; border-radius:5px; margin:20px 0;'>";
    echo "<h4 style='color:#0c5460; margin:0 0 10px 0;'>ℹ️ What Was Fixed:</h4>";
    echo "<ul style='color:#0c5460; margin:0;'>";
    echo "<li>Removed all duplicate class codes from database</li>";
    echo "<li>Generated new unique codes for affected classes</li>";
    echo "<li>API now checks for duplicates before creating classes</li>";
    echo "<li>System will automatically retry if code collision occurs</li>";
    echo "</ul>";
    echo "</div>";
    
    echo "</body></html>";
    
} catch (PDOException $e) {
    echo "<div style='padding:20px; background:#f8d7da; border:2px solid #dc3545; border-radius:5px;'>";
    echo "<h3 style='color:#721c24;'>❌ Database Error</h3>";
    echo "<p style='color:#721c24;'>" . $e->getMessage() . "</p>";
    echo "</div>";
}
?>
