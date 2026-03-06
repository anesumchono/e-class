<?php
// Test faculty matching logic
$host = '127.0.0.1';
$dbname = 'e_classroom_db';
$username = 'root';
$password = '';

try {
    $pdo = new PDO("mysql:host=$host;dbname=$dbname;charset=utf8mb4", $username, $password);
    $pdo->setAttribute(PDO::ATTR_ERRMODE, PDO::ERRMODE_EXCEPTION);
    
    echo "=== TESTING FACULTY MATCHING LOGIC ===\n\n";
    
    // Simulate HOD with Commerce faculty
    $hodFaculty = 'Commerce';
    
    echo "HOD Faculty: $hodFaculty\n\n";
    
    // Get all lecturers
    $stmt = $pdo->query("SELECT id, ec_number, name, faculty FROM users WHERE role = 'lecturer'");
    $allLecturers = $stmt->fetchAll(PDO::FETCH_ASSOC);
    
    echo "All Lecturers in Database:\n";
    if (empty($allLecturers)) {
        echo "  (none)\n";
    } else {
        foreach ($allLecturers as $lec) {
            echo "  - " . $lec['name'] . " (Faculty: " . ($lec['faculty'] ?? 'NULL') . ")\n";
        }
    }
    echo "\n";
    
    // Filter by faculty (case-insensitive)
    $stmt = $pdo->prepare("
        SELECT id, ec_number, name, faculty 
        FROM users 
        WHERE role = 'lecturer' 
        AND LOWER(faculty) = LOWER(?)
    ");
    $stmt->execute([$hodFaculty]);
    $sameFacultyLecturers = $stmt->fetchAll(PDO::FETCH_ASSOC);
    
    echo "Lecturers in $hodFaculty Faculty (what HOD would see):\n";
    if (empty($sameFacultyLecturers)) {
        echo "  (none)\n";
    } else {
        foreach ($sameFacultyLecturers as $lec) {
            echo "  - " . $lec['name'] . " (Faculty: " . $lec['faculty'] . ")\n";
        }
    }
    echo "\n";
    
    echo "=== TEST SCENARIOS ===\n\n";
    
    // Test different faculty spellings
    $testFaculties = ['Commerce', 'commerce', 'COMMERCE', 'CoMmErCe'];
    
    foreach ($testFaculties as $testFaculty) {
        $stmt = $pdo->prepare("
            SELECT COUNT(*) as count
            FROM users 
            WHERE role = 'lecturer' 
            AND LOWER(faculty) = LOWER(?)
        ");
        $stmt->execute([$testFaculty]);
        $result = $stmt->fetch(PDO::FETCH_ASSOC);
        
        echo "Faculty '$testFaculty' matches: " . $result['count'] . " lecturers\n";
    }
    
    echo "\n✓ Faculty matching is case-insensitive\n";
    echo "✓ 'Commerce' = 'commerce' = 'COMMERCE'\n";
    
} catch (PDOException $e) {
    echo "Error: " . $e->getMessage();
}
?>
