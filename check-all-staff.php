<?php
// Check all staff in database
$host = '127.0.0.1';
$dbname = 'e_classroom_db';
$username = 'root';
$password = '';

try {
    $pdo = new PDO("mysql:host=$host;dbname=$dbname;charset=utf8mb4", $username, $password);
    $pdo->setAttribute(PDO::ATTR_ERRMODE, PDO::ERRMODE_EXCEPTION);
    
    echo "=== ALL STAFF IN DATABASE ===\n\n";
    
    // Lecturers
    echo "LECTURERS:\n";
    echo "----------\n";
    $stmt = $pdo->query("SELECT id, ec_number, name, email, faculty, created_at FROM users WHERE role = 'lecturer' ORDER BY id");
    $lecturers = $stmt->fetchAll(PDO::FETCH_ASSOC);
    
    if (empty($lecturers)) {
        echo "No lecturers found.\n";
    } else {
        foreach ($lecturers as $lec) {
            echo "ID: " . $lec['id'] . " | EC: " . $lec['ec_number'] . " | Name: " . $lec['name'] . " | Faculty: " . $lec['faculty'] . " | Created: " . $lec['created_at'] . "\n";
        }
    }
    echo "\n";
    
    // HODs
    echo "HODs:\n";
    echo "-----\n";
    $stmt = $pdo->query("SELECT id, ec_number, name, email, faculty, created_at FROM users WHERE role = 'hod' ORDER BY id");
    $hods = $stmt->fetchAll(PDO::FETCH_ASSOC);
    
    if (empty($hods)) {
        echo "No HODs found.\n";
    } else {
        foreach ($hods as $hod) {
            echo "ID: " . $hod['id'] . " | EC: " . $hod['ec_number'] . " | Name: " . $hod['name'] . " | Faculty: " . $hod['faculty'] . " | Created: " . $hod['created_at'] . "\n";
        }
    }
    echo "\n";
    
    // Librarians
    echo "LIBRARIANS:\n";
    echo "-----------\n";
    $stmt = $pdo->query("SELECT id, ec_number, name, email, created_at FROM users WHERE role = 'librarian' ORDER BY id");
    $librarians = $stmt->fetchAll(PDO::FETCH_ASSOC);
    
    if (empty($librarians)) {
        echo "No librarians found.\n";
    } else {
        foreach ($librarians as $lib) {
            echo "ID: " . $lib['id'] . " | EC: " . $lib['ec_number'] . " | Name: " . $lib['name'] . " | Created: " . $lib['created_at'] . "\n";
        }
    }
    echo "\n";
    
    // Students
    echo "STUDENTS:\n";
    echo "---------\n";
    $stmt = $pdo->query("SELECT id, student_id, name, email, created_at FROM users WHERE role = 'student' ORDER BY id");
    $students = $stmt->fetchAll(PDO::FETCH_ASSOC);
    
    if (empty($students)) {
        echo "No students found.\n";
    } else {
        foreach ($students as $stu) {
            echo "ID: " . $stu['id'] . " | Student ID: " . $stu['student_id'] . " | Name: " . $stu['name'] . " | Created: " . $stu['created_at'] . "\n";
        }
    }
    
} catch (PDOException $e) {
    echo "Error: " . $e->getMessage();
}
?>
