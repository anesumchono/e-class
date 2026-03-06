<?php
// Fix duplicate class codes issue

$host = '127.0.0.1';
$dbname = 'e_classroom_db';
$username = 'root';
$password = '';

try {
    $pdo = new PDO("mysql:host=$host;dbname=$dbname;charset=utf8mb4", $username, $password);
    $pdo->setAttribute(PDO::ATTR_ERRMODE, PDO::ERRMODE_EXCEPTION);
    
    echo "Fixing class codes...\n\n";
    
    // Step 1: Find duplicate codes
    $stmt = $pdo->query("
        SELECT code, COUNT(*) as count 
        FROM classes 
        GROUP BY code 
        HAVING count > 1
    ");
    $duplicates = $stmt->fetchAll(PDO::FETCH_ASSOC);
    
    if (empty($duplicates)) {
        echo "No duplicate codes found.\n";
    } else {
        echo "Found " . count($duplicates) . " duplicate code(s):\n";
        foreach ($duplicates as $dup) {
            echo "- Code '{$dup['code']}' appears {$dup['count']} times\n";
        }
        echo "\n";
    }
    
    // Step 2: Get all classes with duplicate codes
    foreach ($duplicates as $dup) {
        $code = $dup['code'];
        
        $stmt = $pdo->prepare("SELECT id, name, code FROM classes WHERE code = ? ORDER BY id");
        $stmt->execute([$code]);
        $classes = $stmt->fetchAll(PDO::FETCH_ASSOC);
        
        // Keep the first one, update the rest
        $first = true;
        foreach ($classes as $class) {
            if ($first) {
                echo "Keeping: Class #{$class['id']} '{$class['name']}' with code '{$code}'\n";
                $first = false;
            } else {
                // Generate new unique code
                $newCode = generateUniqueCode($pdo);
                
                $updateStmt = $pdo->prepare("UPDATE classes SET code = ? WHERE id = ?");
                $updateStmt->execute([$newCode, $class['id']]);
                
                echo "Updated: Class #{$class['id']} '{$class['name']}' from '{$code}' to '{$newCode}'\n";
            }
        }
        echo "\n";
    }
    
    echo "✓ All duplicate codes fixed!\n\n";
    
    // Step 3: Verify no duplicates remain
    $stmt = $pdo->query("
        SELECT code, COUNT(*) as count 
        FROM classes 
        GROUP BY code 
        HAVING count > 1
    ");
    $remaining = $stmt->fetchAll(PDO::FETCH_ASSOC);
    
    if (empty($remaining)) {
        echo "✓ Verification passed: No duplicate codes remain\n";
    } else {
        echo "⚠ Warning: Still have duplicates:\n";
        foreach ($remaining as $dup) {
            echo "- Code '{$dup['code']}' appears {$dup['count']} times\n";
        }
    }
    
} catch (PDOException $e) {
    echo "Error: " . $e->getMessage() . "\n";
}

function generateUniqueCode($pdo) {
    $maxAttempts = 20;
    
    for ($i = 0; $i < $maxAttempts; $i++) {
        // Generate 6-character code
        $code = strtoupper(substr(md5(uniqid(rand(), true)), 0, 6));
        
        // Check if code exists
        $stmt = $pdo->prepare("SELECT COUNT(*) FROM classes WHERE code = ?");
        $stmt->execute([$code]);
        $count = $stmt->fetchColumn();
        
        if ($count == 0) {
            return $code;
        }
    }
    
    // Fallback: use timestamp-based code
    return strtoupper(substr(md5(microtime()), 0, 6));
}
