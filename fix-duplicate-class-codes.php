<?php
// Fix duplicate class codes in the database

$host = '127.0.0.1';
$dbname = 'e_classroom_db';
$username = 'root';
$password = '';

try {
    $pdo = new PDO("mysql:host=$host;dbname=$dbname;charset=utf8mb4", $username, $password);
    $pdo->setAttribute(PDO::ATTR_ERRMODE, PDO::ERRMODE_EXCEPTION);
    
    echo "<h2>Fixing Duplicate Class Codes</h2>";
    
    // 1. Find duplicate codes
    echo "<h3>Step 1: Finding Duplicate Codes</h3>";
    $stmt = $pdo->query("
        SELECT class_code, COUNT(*) as count, GROUP_CONCAT(id) as ids
        FROM classes 
        GROUP BY class_code 
        HAVING count > 1
    ");
    $duplicates = $stmt->fetchAll(PDO::FETCH_ASSOC);
    
    if (empty($duplicates)) {
        echo "<p style='color: green;'>✓ No duplicate class codes found!</p>";
    } else {
        echo "<p style='color: orange;'>Found " . count($duplicates) . " duplicate code(s):</p>";
        echo "<ul>";
        foreach ($duplicates as $dup) {
            echo "<li>Code: <strong>{$dup['class_code']}</strong> - Used {$dup['count']} times (IDs: {$dup['ids']})</li>";
        }
        echo "</ul>";
        
        // Fix duplicates
        echo "<h3>Step 2: Fixing Duplicates</h3>";
        foreach ($duplicates as $dup) {
            $ids = explode(',', $dup['ids']);
            // Keep the first one, regenerate codes for the rest
            array_shift($ids); // Remove first ID (keep it as is)
            
            foreach ($ids as $id) {
                // Generate new unique code
                $newCode = null;
                $maxAttempts = 20;
                
                for ($i = 0; $i < $maxAttempts; $i++) {
                    $tempCode = strtoupper(substr(md5(uniqid(rand(), true) . $id . time()), 0, 6));
                    
                    // Check if code exists
                    $checkStmt = $pdo->prepare("SELECT id FROM classes WHERE class_code = ?");
                    $checkStmt->execute([$tempCode]);
                    
                    if (!$checkStmt->fetch()) {
                        $newCode = $tempCode;
                        break;
                    }
                }
                
                if ($newCode) {
                    $updateStmt = $pdo->prepare("UPDATE classes SET class_code = ? WHERE id = ?");
                    $updateStmt->execute([$newCode, $id]);
                    echo "<p style='color: green;'>✓ Updated class ID {$id}: {$dup['class_code']} → {$newCode}</p>";
                } else {
                    echo "<p style='color: red;'>✗ Failed to generate unique code for class ID {$id}</p>";
                }
            }
        }
    }
    
    // 2. Verify no duplicates remain
    echo "<h3>Step 3: Verification</h3>";
    $stmt = $pdo->query("
        SELECT class_code, COUNT(*) as count 
        FROM classes 
        GROUP BY class_code 
        HAVING count > 1
    ");
    $remainingDuplicates = $stmt->fetchAll(PDO::FETCH_ASSOC);
    
    if (empty($remainingDuplicates)) {
        echo "<p style='color: green; font-weight: bold;'>✓ SUCCESS! All class codes are now unique!</p>";
    } else {
        echo "<p style='color: red;'>✗ Still have duplicates:</p>";
        foreach ($remainingDuplicates as $dup) {
            echo "<p>Code: {$dup['class_code']} - Count: {$dup['count']}</p>";
        }
    }
    
    // 3. Show all current classes
    echo "<h3>Step 4: Current Classes</h3>";
    $stmt = $pdo->query("
        SELECT 
            c.id,
            c.name,
            c.class_code,
            m.name as module_name,
            u.name as lecturer_name
        FROM classes c
        LEFT JOIN modules m ON c.module_id = m.id
        LEFT JOIN users u ON c.lecturer_id = u.id
        ORDER BY c.created_at DESC
    ");
    $classes = $stmt->fetchAll(PDO::FETCH_ASSOC);
    
    if (empty($classes)) {
        echo "<p>No classes in database.</p>";
    } else {
        echo "<table border='1' cellpadding='5' style='border-collapse: collapse;'>";
        echo "<tr style='background: #f0f0f0;'><th>ID</th><th>Class Name</th><th>Module</th><th>Lecturer</th><th>Class Code</th></tr>";
        foreach ($classes as $class) {
            echo "<tr>";
            echo "<td>{$class['id']}</td>";
            echo "<td>{$class['name']}</td>";
            echo "<td>{$class['module_name']}</td>";
            echo "<td>{$class['lecturer_name']}</td>";
            echo "<td><strong style='color: blue;'>{$class['class_code']}</strong></td>";
            echo "</tr>";
        }
        echo "</table>";
    }
    
    echo "<hr>";
    echo "<h3>✓ Next Steps:</h3>";
    echo "<ol>";
    echo "<li>All duplicate codes have been fixed</li>";
    echo "<li>Try creating a new class again</li>";
    echo "<li>If error persists, restart XAMPP Apache server</li>";
    echo "</ol>";
    
} catch (PDOException $e) {
    echo "<p style='color: red;'>Database Error: " . $e->getMessage() . "</p>";
}
?>
