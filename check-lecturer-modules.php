<?php
// Check lecturer module assignments

$host = '127.0.0.1';
$dbname = 'e_classroom_db';
$username = 'root';
$password = '';

try {
    $pdo = new PDO("mysql:host=$host;dbname=$dbname;charset=utf8mb4", $username, $password);
    $pdo->setAttribute(PDO::ATTR_ERRMODE, PDO::ERRMODE_EXCEPTION);
    
    echo "<!DOCTYPE html><html><head><title>Lecturer Modules Check</title>";
    echo "<style>
        body { font-family: Arial; padding: 20px; }
        table { border-collapse: collapse; width: 100%; margin: 20px 0; }
        th, td { border: 1px solid #ddd; padding: 12px; text-align: left; }
        th { background: #f0f0f0; font-weight: bold; }
        .success { color: green; }
        .error { color: red; }
        .warning { color: orange; }
        .info { background: #e3f2fd; padding: 15px; margin: 15px 0; border-left: 4px solid #2196f3; }
    </style>";
    echo "</head><body>";
    
    echo "<h1>Lecturer Module Assignments Check</h1>";
    
    // Get all lecturers
    echo "<h2>All Lecturers:</h2>";
    $stmt = $pdo->query("
        SELECT id, name, ec_number, faculty, email
        FROM users 
        WHERE role = 'lecturer'
        ORDER BY name
    ");
    $lecturers = $stmt->fetchAll(PDO::FETCH_ASSOC);
    
    if (empty($lecturers)) {
        echo "<p class='error'>No lecturers found!</p>";
    } else {
        echo "<table>";
        echo "<tr><th>ID</th><th>Name</th><th>EC Number</th><th>Faculty</th><th>Email</th><th>Assigned Modules</th></tr>";
        
        foreach ($lecturers as $lec) {
            // Count modules for this lecturer
            $stmt = $pdo->prepare("SELECT COUNT(*) as count FROM modules WHERE lecturer_id = ?");
            $stmt->execute([$lec['id']]);
            $moduleCount = $stmt->fetch(PDO::FETCH_ASSOC)['count'];
            
            echo "<tr>";
            echo "<td>{$lec['id']}</td>";
            echo "<td>{$lec['name']}</td>";
            echo "<td>{$lec['ec_number']}</td>";
            echo "<td>{$lec['faculty']}</td>";
            echo "<td>{$lec['email']}</td>";
            echo "<td><strong>" . ($moduleCount > 0 ? "<span class='success'>{$moduleCount}</span>" : "<span class='error'>0</span>") . "</strong></td>";
            echo "</tr>";
        }
        echo "</table>";
    }
    
    // Get all modules with lecturer info
    echo "<h2>All Modules:</h2>";
    $stmt = $pdo->query("
        SELECT 
            m.id,
            m.name as module_name,
            m.code as module_code,
            m.faculty,
            m.lecturer_id,
            u.name as lecturer_name,
            u.ec_number,
            s.name as subject_name
        FROM modules m
        LEFT JOIN users u ON m.lecturer_id = u.id
        LEFT JOIN subjects s ON m.subject_id = s.id
        ORDER BY m.faculty, m.name
    ");
    $modules = $stmt->fetchAll(PDO::FETCH_ASSOC);
    
    if (empty($modules)) {
        echo "<p class='error'>No modules found!</p>";
    } else {
        echo "<table>";
        echo "<tr><th>Module ID</th><th>Module Name</th><th>Code</th><th>Faculty</th><th>Subject</th><th>Lecturer ID</th><th>Lecturer Name</th><th>EC Number</th></tr>";
        
        foreach ($modules as $mod) {
            $hasLecturer = !empty($mod['lecturer_id']);
            echo "<tr" . ($hasLecturer ? "" : " style='background:#ffebee;'") . ">";
            echo "<td>{$mod['id']}</td>";
            echo "<td>{$mod['module_name']}</td>";
            echo "<td>{$mod['module_code']}</td>";
            echo "<td>{$mod['faculty']}</td>";
            echo "<td>{$mod['subject_name']}</td>";
            echo "<td>" . ($mod['lecturer_id'] ?: "<span class='error'>NULL</span>") . "</td>";
            echo "<td>" . ($mod['lecturer_name'] ?: "<span class='error'>Not Assigned</span>") . "</td>";
            echo "<td>" . ($mod['ec_number'] ?: "-") . "</td>";
            echo "</tr>";
        }
        echo "</table>";
    }
    
    // Show modules by faculty
    echo "<h2>Modules Grouped by Faculty:</h2>";
    $stmt = $pdo->query("
        SELECT DISTINCT faculty 
        FROM modules 
        WHERE faculty IS NOT NULL 
        ORDER BY faculty
    ");
    $faculties = $stmt->fetchAll(PDO::FETCH_COLUMN);
    
    foreach ($faculties as $faculty) {
        echo "<h3>{$faculty} Faculty:</h3>";
        
        $stmt = $pdo->prepare("
            SELECT 
                m.id,
                m.name as module_name,
                m.code,
                u.name as lecturer_name,
                u.id as lecturer_id
            FROM modules m
            LEFT JOIN users u ON m.lecturer_id = u.id
            WHERE m.faculty = ?
            ORDER BY m.name
        ");
        $stmt->execute([$faculty]);
        $facultyModules = $stmt->fetchAll(PDO::FETCH_ASSOC);
        
        echo "<ul>";
        foreach ($facultyModules as $mod) {
            $status = $mod['lecturer_name'] ? 
                "<span class='success'>✓ Assigned to: {$mod['lecturer_name']} (ID: {$mod['lecturer_id']})</span>" : 
                "<span class='error'>✗ Not assigned</span>";
            echo "<li><strong>{$mod['module_name']}</strong> ({$mod['code']}) - {$status}</li>";
        }
        echo "</ul>";
    }
    
    // Show specific lecturer's modules (if you know the ID)
    echo "<h2>Check Specific Lecturer:</h2>";
    echo "<form method='get'>";
    echo "<label>Enter Lecturer ID: <input type='number' name='lecturer_id' value='" . ($_GET['lecturer_id'] ?? '') . "'></label>";
    echo "<button type='submit'>Check</button>";
    echo "</form>";
    
    if (isset($_GET['lecturer_id'])) {
        $lecId = $_GET['lecturer_id'];
        
        // Get lecturer info
        $stmt = $pdo->prepare("SELECT * FROM users WHERE id = ? AND role = 'lecturer'");
        $stmt->execute([$lecId]);
        $lecturer = $stmt->fetch(PDO::FETCH_ASSOC);
        
        if ($lecturer) {
            echo "<div class='info'>";
            echo "<h3>Lecturer: {$lecturer['name']}</h3>";
            echo "<p>ID: {$lecturer['id']}</p>";
            echo "<p>EC Number: {$lecturer['ec_number']}</p>";
            echo "<p>Faculty: {$lecturer['faculty']}</p>";
            echo "</div>";
            
            // Get their modules
            $stmt = $pdo->prepare("
                SELECT m.*, s.name as subject_name
                FROM modules m
                LEFT JOIN subjects s ON m.subject_id = s.id
                WHERE m.lecturer_id = ?
            ");
            $stmt->execute([$lecId]);
            $lecModules = $stmt->fetchAll(PDO::FETCH_ASSOC);
            
            if (empty($lecModules)) {
                echo "<p class='error'>This lecturer has NO modules assigned!</p>";
                echo "<p>The HOD needs to assign modules to this lecturer from the HOD dashboard.</p>";
            } else {
                echo "<p class='success'>This lecturer has " . count($lecModules) . " module(s) assigned:</p>";
                echo "<table>";
                echo "<tr><th>Module ID</th><th>Module Name</th><th>Code</th><th>Faculty</th><th>Subject</th></tr>";
                foreach ($lecModules as $mod) {
                    echo "<tr>";
                    echo "<td>{$mod['id']}</td>";
                    echo "<td>{$mod['name']}</td>";
                    echo "<td>{$mod['code']}</td>";
                    echo "<td>{$mod['faculty']}</td>";
                    echo "<td>{$mod['subject_name']}</td>";
                    echo "</tr>";
                }
                echo "</table>";
            }
        } else {
            echo "<p class='error'>Lecturer with ID {$lecId} not found!</p>";
        }
    }
    
    echo "</body></html>";
    
} catch (PDOException $e) {
    echo "<p style='color:red;'>Error: " . $e->getMessage() . "</p>";
}
?>
