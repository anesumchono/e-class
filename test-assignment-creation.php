<?php
// Test assignment creation

header('Content-Type: text/html; charset=utf-8');

echo "<h2>Testing Assignment Creation</h2>";

// Database connection
$pdo = new PDO('mysql:host=127.0.0.1;dbname=e_classroom_db', 'root', '');
$pdo->setAttribute(PDO::ATTR_ERRMODE, PDO::ERRMODE_EXCEPTION);

// Check if assignments table exists and its structure
echo "<h3>1. Checking assignments table structure:</h3>";
try {
    $stmt = $pdo->query("DESCRIBE assignments");
    echo "<table border='1' cellpadding='5'>";
    echo "<tr><th>Field</th><th>Type</th><th>Null</th><th>Key</th><th>Default</th></tr>";
    while ($row = $stmt->fetch(PDO::FETCH_ASSOC)) {
        echo "<tr>";
        echo "<td>{$row['Field']}</td>";
        echo "<td>{$row['Type']}</td>";
        echo "<td>{$row['Null']}</td>";
        echo "<td>{$row['Key']}</td>";
        echo "<td>{$row['Default']}</td>";
        echo "</tr>";
    }
    echo "</table>";
} catch (Exception $e) {
    echo "<p style='color: red;'>Error: " . $e->getMessage() . "</p>";
}

// Check if uploads directory exists
echo "<h3>2. Checking uploads directory:</h3>";
$uploadsDir = 'C:/xampp/htdocs/e-classroom/uploads/assignments/';
if (is_dir($uploadsDir)) {
    echo "<p style='color: green;'>✓ Directory exists: $uploadsDir</p>";
    if (is_writable($uploadsDir)) {
        echo "<p style='color: green;'>✓ Directory is writable</p>";
    } else {
        echo "<p style='color: red;'>✗ Directory is NOT writable</p>";
    }
} else {
    echo "<p style='color: red;'>✗ Directory does NOT exist: $uploadsDir</p>";
    echo "<p>Attempting to create...</p>";
    if (mkdir($uploadsDir, 0755, true)) {
        echo "<p style='color: green;'>✓ Directory created successfully</p>";
    } else {
        echo "<p style='color: red;'>✗ Failed to create directory</p>";
    }
}

// Check for existing classes
echo "<h3>3. Available Classes:</h3>";
try {
    $stmt = $pdo->query("
        SELECT c.id, c.name, c.class_code, m.name as module_name, u.name as lecturer_name
        FROM classes c
        LEFT JOIN modules m ON c.module_id = m.id
        LEFT JOIN users u ON c.lecturer_id = u.id
        WHERE c.is_active = 1
        ORDER BY c.created_at DESC
        LIMIT 5
    ");
    $classes = $stmt->fetchAll(PDO::FETCH_ASSOC);
    
    if (count($classes) > 0) {
        echo "<table border='1' cellpadding='5'>";
        echo "<tr><th>ID</th><th>Name</th><th>Code</th><th>Module</th><th>Lecturer</th></tr>";
        foreach ($classes as $class) {
            echo "<tr>";
            echo "<td>{$class['id']}</td>";
            echo "<td>{$class['name']}</td>";
            echo "<td>{$class['class_code']}</td>";
            echo "<td>{$class['module_name']}</td>";
            echo "<td>{$class['lecturer_name']}</td>";
            echo "</tr>";
        }
        echo "</table>";
    } else {
        echo "<p style='color: orange;'>No active classes found</p>";
    }
} catch (Exception $e) {
    echo "<p style='color: red;'>Error: " . $e->getMessage() . "</p>";
}

// Test creating an assignment (without file)
echo "<h3>4. Test Assignment Creation (No File):</h3>";
try {
    // Get first available class
    $stmt = $pdo->query("SELECT id, lecturer_id FROM classes WHERE is_active = 1 LIMIT 1");
    $class = $stmt->fetch(PDO::FETCH_ASSOC);
    
    if ($class) {
        $testData = [
            'class_id' => $class['id'],
            'lecturer_id' => $class['lecturer_id'],
            'title' => 'Test Assignment - ' . date('Y-m-d H:i:s'),
            'description' => 'This is a test assignment',
            'due_date' => date('Y-m-d H:i:s', strtotime('+7 days')),
            'max_score' => 100
        ];
        
        echo "<pre>";
        print_r($testData);
        echo "</pre>";
        
        $stmt = $pdo->prepare("
            INSERT INTO assignments (class_id, lecturer_id, title, description, file_path, due_date, max_score, created_at, updated_at)
            VALUES (?, ?, ?, ?, NULL, ?, ?, NOW(), NOW())
        ");
        
        $result = $stmt->execute([
            $testData['class_id'],
            $testData['lecturer_id'],
            $testData['title'],
            $testData['description'],
            $testData['due_date'],
            $testData['max_score']
        ]);
        
        if ($result) {
            echo "<p style='color: green;'>✓ Test assignment created successfully! ID: " . $pdo->lastInsertId() . "</p>";
        } else {
            echo "<p style='color: red;'>✗ Failed to create test assignment</p>";
        }
    } else {
        echo "<p style='color: orange;'>No classes available for testing</p>";
    }
} catch (Exception $e) {
    echo "<p style='color: red;'>Error: " . $e->getMessage() . "</p>";
}

echo "<hr>";
echo "<p><a href='http://localhost/e-classroom/api/index.php'>Back to API</a></p>";
?>
