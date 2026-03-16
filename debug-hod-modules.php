<?php
// Debug HOD module creation

header('Content-Type: text/html; charset=utf-8');

try {
    $pdo = new PDO('mysql:host=127.0.0.1;dbname=e_classroom_db', 'root', '');
    $pdo->setAttribute(PDO::ATTR_ERRMODE, PDO::ERRMODE_EXCEPTION);
    
    echo "<h2>HOD Module Creation Debug</h2>";
    
    // 1. Check HOD user details
    echo "<h3>1. HOD User Details:</h3>";
    $stmt = $pdo->query("SELECT * FROM users WHERE role = 'hod'");
    $hods = $stmt->fetchAll(PDO::FETCH_ASSOC);
    
    if (count($hods) > 0) {
        echo "<table border='1' cellpadding='5'>";
        echo "<tr><th>ID</th><th>Name</th><th>Faculty</th><th>EC Number</th></tr>";
        foreach ($hods as $hod) {
            echo "<tr>";
            echo "<td>{$hod['id']}</td>";
            echo "<td>{$hod['name']}</td>";
            echo "<td>{$hod['faculty']}</td>";
            echo "<td>{$hod['ec_number']}</td>";
            echo "</tr>";
        }
        echo "</table>";
    } else {
        echo "<p style='color: red;'>No HOD users found</p>";
    }
    
    // 2. Check lecturers by faculty
    echo "<h3>2. Lecturers by Faculty:</h3>";
    $stmt = $pdo->query("
        SELECT faculty, COUNT(*) as lecturer_count, GROUP_CONCAT(name) as lecturer_names
        FROM users 
        WHERE role = 'lecturer' 
        GROUP BY faculty
    ");
    $facultyLecturers = $stmt->fetchAll(PDO::FETCH_ASSOC);
    
    if (count($facultyLecturers) > 0) {
        echo "<table border='1' cellpadding='5'>";
        echo "<tr><th>Faculty</th><th>Lecturer Count</th><th>Lecturers</th></tr>";
        foreach ($facultyLecturers as $fl) {
            echo "<tr>";
            echo "<td>{$fl['faculty']}</td>";
            echo "<td>{$fl['lecturer_count']}</td>";
            echo "<td>{$fl['lecturer_names']}</td>";
            echo "</tr>";
        }
        echo "</table>";
    } else {
        echo "<p style='color: orange;'>No lecturers found</p>";
    }
    
    // 3. Check existing modules
    echo "<h3>3. Existing Modules:</h3>";
    $stmt = $pdo->query("
        SELECT m.*, u.name as lecturer_name
        FROM modules m
        LEFT JOIN users u ON m.lecturer_id = u.id
        ORDER BY m.faculty, m.name
    ");
    $modules = $stmt->fetchAll(PDO::FETCH_ASSOC);
    
    if (count($modules) > 0) {
        echo "<table border='1' cellpadding='5'>";
        echo "<tr><th>ID</th><th>Name</th><th>Code</th><th>Faculty</th><th>Lecturer</th><th>Active</th></tr>";
        foreach ($modules as $m) {
            echo "<tr>";
            echo "<td>{$m['id']}</td>";
            echo "<td>{$m['name']}</td>";
            echo "<td>{$m['code']}</td>";
            echo "<td>{$m['faculty']}</td>";
            echo "<td>" . ($m['lecturer_name'] ?? 'Unassigned') . "</td>";
            echo "<td>" . ($m['is_active'] ? 'Yes' : 'No') . "</td>";
            echo "</tr>";
        }
        echo "</table>";
    } else {
        echo "<p style='color: orange;'>No modules found</p>";
    }
    
    // 4. Test module creation API
    echo "<h3>4. Testing Module Creation API:</h3>";
    
    // Get first HOD
    if (count($hods) > 0) {
        $hod = $hods[0];
        echo "<p>Testing with HOD: {$hod['name']} (Faculty: {$hod['faculty']})</p>";
        
        // Test API call
        $testData = [
            'action' => 'create-module',
            'name' => 'Test Module ' . date('His'),
            'code' => 'TEST' . date('His'),
            'faculty' => $hod['faculty'],
            'lecturer_id' => null,
            'description' => 'Test module created by debug script'
        ];
        
        $apiUrl = 'http://localhost/e-classroom/api/index.php';
        
        $context = stream_context_create([
            'http' => [
                'method' => 'POST',
                'header' => 'Content-Type: application/json',
                'content' => json_encode($testData)
            ]
        ]);
        
        $response = file_get_contents($apiUrl, false, $context);
        $httpCode = $http_response_header[0];
        
        echo "<p><strong>API Response:</strong></p>";
        echo "<p>HTTP Status: $httpCode</p>";
        
        if ($response) {
            echo "<p>Response: <code>" . htmlspecialchars($response) . "</code></p>";
            
            $data = json_decode($response, true);
            if ($data) {
                echo "<pre>" . print_r($data, true) . "</pre>";
            }
        } else {
            echo "<p style='color: red;'>No response from API</p>";
        }
    }
    
    // 5. Check modules table structure
    echo "<h3>5. Modules Table Structure:</h3>";
    $stmt = $pdo->query("DESCRIBE modules");
    $columns = $stmt->fetchAll(PDO::FETCH_ASSOC);
    
    echo "<table border='1' cellpadding='5'>";
    echo "<tr><th>Field</th><th>Type</th><th>Null</th><th>Key</th><th>Default</th></tr>";
    foreach ($columns as $column) {
        echo "<tr>";
        echo "<td>{$column['Field']}</td>";
        echo "<td>{$column['Type']}</td>";
        echo "<td>{$column['Null']}</td>";
        echo "<td>{$column['Key']}</td>";
        echo "<td>{$column['Default']}</td>";
        echo "</tr>";
    }
    echo "</table>";
    
} catch (PDOException $e) {
    echo "<p style='color: red;'>Database Error: " . $e->getMessage() . "</p>";
}
?>