<?php
// Fix library file paths - remove duplicate /uploads/ prefix

$host = '127.0.0.1';
$dbname = 'e_classroom_db';
$username = 'root';
$password = '';

try {
    $pdo = new PDO("mysql:host=$host;dbname=$dbname;charset=utf8mb4", $username, $password);
    $pdo->setAttribute(PDO::ATTR_ERRMODE, PDO::ERRMODE_EXCEPTION);
    
    echo "Fixing library file paths...\n\n";
    
    // Get all resources with file_path
    $stmt = $pdo->query("SELECT id, title, file_path FROM library_resources WHERE file_path IS NOT NULL");
    $resources = $stmt->fetchAll(PDO::FETCH_ASSOC);
    
    $fixed = 0;
    foreach ($resources as $resource) {
        $oldPath = $resource['file_path'];
        
        // Remove /uploads/ prefix if it exists
        $newPath = $oldPath;
        if (strpos($oldPath, '/uploads/') === 0) {
            $newPath = substr($oldPath, 9); // Remove first 9 characters (/uploads/)
        }
        
        if ($oldPath !== $newPath) {
            $updateStmt = $pdo->prepare("UPDATE library_resources SET file_path = ? WHERE id = ?");
            $updateStmt->execute([$newPath, $resource['id']]);
            
            echo "✓ Fixed: '{$resource['title']}'\n";
            echo "  Old: {$oldPath}\n";
            echo "  New: {$newPath}\n\n";
            $fixed++;
        }
    }
    
    if ($fixed === 0) {
        echo "No file paths needed fixing.\n";
    } else {
        echo "\n✓ Fixed {$fixed} file path(s)!\n";
    }
    
    echo "\nNow you need to:\n";
    echo "1. Upload the actual files to: C:\\Users\\hp\\Desktop\\e-class\\uploads\\\n";
    echo "2. Make sure the filenames match what's in the database\n";
    
} catch (PDOException $e) {
    echo "Error: " . $e->getMessage() . "\n";
}
