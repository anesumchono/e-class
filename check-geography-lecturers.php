<?php
$pdo = new PDO('mysql:host=127.0.0.1;dbname=e_classroom_db', 'root', '');

echo "=== ALL STAFF (HOD & LECTURERS) ===\n\n";
$stmt = $pdo->query("SELECT id, name, email, role, faculty, ec_number FROM users WHERE role IN ('lecturer', 'hod') ORDER BY role, faculty");
$users = $stmt->fetchAll(PDO::FETCH_ASSOC);

if (empty($users)) {
    echo "❌ No HODs or Lecturers found in database.\n";
    echo "\nYou need to register staff at: http://localhost:3000/register/staff\n";
} else {
    foreach ($users as $user) {
        echo "Name: {$user['name']}\n";
        echo "Role: " . strtoupper($user['role']) . "\n";
        echo "Faculty: {$user['faculty']}\n";
        echo "EC Number: {$user['ec_number']}\n";
        echo "Email: {$user['email']}\n";
        echo "---\n";
    }
}

echo "\n=== GEOGRAPHY FACULTY ONLY ===\n\n";
$stmt = $pdo->prepare("SELECT id, name, email, role, faculty, ec_number FROM users WHERE LOWER(faculty) = LOWER('Geography') AND role IN ('lecturer', 'hod') ORDER BY role");
$stmt->execute();
$geoUsers = $stmt->fetchAll(PDO::FETCH_ASSOC);

if (empty($geoUsers)) {
    echo "❌ No staff registered in Geography faculty.\n";
    echo "\nTo see lecturers in Geography:\n";
    echo "1. Register HOD at /register/staff with Faculty: Geography\n";
    echo "2. Register Lecturer at /register/staff with Faculty: Geography\n";
} else {
    foreach ($geoUsers as $user) {
        echo "Name: {$user['name']}\n";
        echo "Role: " . strtoupper($user['role']) . "\n";
        echo "Faculty: {$user['faculty']}\n";
        echo "EC Number: {$user['ec_number']}\n";
        echo "---\n";
    }
}
?>
