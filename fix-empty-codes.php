<?php
$pdo = new PDO('mysql:host=127.0.0.1;dbname=e_classroom_db', 'root', '');
$pdo->setAttribute(PDO::ATTR_ERRMODE, PDO::ERRMODE_EXCEPTION);

echo "Checking for classes with empty or NULL code...\n\n";

// Find classes with empty or NULL code
$stmt = $pdo->query("SELECT id, name, code, class_code FROM classes WHERE code IS NULL OR code = ''");
$classes = $stmt->fetchAll(PDO::FETCH_ASSOC);

if (empty($classes)) {
    echo "✓ No classes with empty code found.\n";
} else {
    echo "Found " . count($classes) . " classes with empty code:\n\n";
    
    foreach ($classes as $class) {
        // Generate unique code
        $newCode = null;
        for ($i = 0; $i < 20; $i++) {
            $tempCode = strtoupper(substr(md5(uniqid(rand(), true)), 0, 6));
            
            $checkStmt = $pdo->prepare("SELECT id FROM classes WHERE code = ? OR class_code = ?");
            $checkStmt->execute([$tempCode, $tempCode]);
            
            if (!$checkStmt->fetch()) {
                $newCode = $tempCode;
                break;
            }
        }
        
        if ($newCode) {
            // Update the code
            $updateStmt = $pdo->prepare("UPDATE classes SET code = ? WHERE id = ?");
            $updateStmt->execute([$newCode, $class['id']]);
            
            echo "✓ Fixed Class #{$class['id']} '{$class['name']}'\n";
            echo "  Old code: '" . ($class['code'] ?: 'EMPTY') . "'\n";
            echo "  New code: '{$newCode}'\n\n";
        }
    }
}

// Also check for duplicate codes
echo "\nChecking for duplicate codes...\n";
$stmt = $pdo->query("
    SELECT code, COUNT(*) as count 
    FROM classes 
    WHERE code IS NOT NULL AND code != ''
    GROUP BY code 
    HAVING count > 1
");
$duplicates = $stmt->fetchAll(PDO::FETCH_ASSOC);

if (empty($duplicates)) {
    echo "✓ No duplicate codes found.\n";
} else {
    echo "Found duplicates:\n";
    foreach ($duplicates as $dup) {
        echo "- Code '{$dup['code']}' appears {$dup['count']} times\n";
    }
}

echo "\n✓ Done!\n";
