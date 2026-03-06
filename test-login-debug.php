<?php
// Test Login Debug Script
// Access via: http://localhost/e-classroom/test-login-debug.php

header('Content-Type: text/html; charset=utf-8');

$host = '127.0.0.1';
$dbname = 'e_classroom_db';
$username = 'root';
$password = '';

try {
    $pdo = new PDO("mysql:host=$host;dbname=$dbname;charset=utf8mb4", $username, $password);
    $pdo->setAttribute(PDO::ATTR_ERRMODE, PDO::ERRMODE_EXCEPTION);
    echo "<h2>✓ Database Connected</h2>";
} catch (PDOException $e) {
    die("<h2>✗ Database Connection Failed: " . $e->getMessage() . "</h2>");
}

// Test credentials
$testCredentials = [
    ['ec' => '160766', 'faculty' => 'Science', 'password' => 'password123'],
    ['ec' => 'HOD002', 'faculty' => 'Arts', 'password' => 'password123'],
    ['ec' => '661607', 'faculty' => 'Science', 'password' => 'password123'],
];

echo "<h2>Testing Login Credentials</h2>";
echo "<table border='1' cellpadding='10' style='border-collapse: collapse;'>";
echo "<tr><th>EC Number</th><th>Faculty</th><th>Password</th><th>User Found</th><th>Password Match</th><th>Result</th></tr>";

foreach ($testCredentials as $cred) {
    $ec = $cred['ec'];
    $faculty = $cred['faculty'];
    $testPassword = $cred['password'];
    
    // Try to find user
    $stmt = $pdo->prepare("SELECT * FROM users WHERE LOWER(ec_number) = LOWER(?) AND LOWER(faculty) = LOWER(?)");
    $stmt->execute([$ec, $faculty]);
    $user = $stmt->fetch(PDO::FETCH_ASSOC);
    
    $userFound = $user ? "✓ Yes" : "✗ No";
    $passwordMatch = "N/A";
    $result = "Failed";
    
    if ($user) {
        $passwordMatch = password_verify($testPassword, $user['password']) ? "✓ Match" : "✗ No Match";
        $result = password_verify($testPassword, $user['password']) ? "<span style='color: green;'>✓ SUCCESS</span>" : "<span style='color: red;'>✗ FAILED</span>";
    }
    
    echo "<tr>";
    echo "<td>$ec</td>";
    echo "<td>$faculty</td>";
    echo "<td>$testPassword</td>";
    echo "<td>$userFound</td>";
    echo "<td>$passwordMatch</td>";
    echo "<td>$result</td>";
    echo "</tr>";
}

echo "</table>";

// Show all staff users
echo "<h2>All Staff Users in Database</h2>";
$stmt = $pdo->query("SELECT id, ec_number, name, faculty, role, email FROM users WHERE role IN ('hod', 'lecturer') ORDER BY faculty, role");
$users = $stmt->fetchAll(PDO::FETCH_ASSOC);

echo "<table border='1' cellpadding='10' style='border-collapse: collapse;'>";
echo "<tr><th>ID</th><th>EC Number</th><th>Name</th><th>Faculty</th><th>Role</th><th>Email</th></tr>";
foreach ($users as $user) {
    echo "<tr>";
    echo "<td>{$user['id']}</td>";
    echo "<td>{$user['ec_number']}</td>";
    echo "<td>{$user['name']}</td>";
    echo "<td>{$user['faculty']}</td>";
    echo "<td>{$user['role']}</td>";
    echo "<td>{$user['email']}</td>";
    echo "</tr>";
}
echo "</table>";

// Test password hashing
echo "<h2>Test Password Hashing</h2>";
$testPass = "password123";
$hashed = password_hash($testPass, PASSWORD_BCRYPT);
$verify = password_verify($testPass, $hashed);
echo "<p>Test Password: <code>$testPass</code></p>";
echo "<p>Hashed: <code>$hashed</code></p>";
echo "<p>Verification: " . ($verify ? "✓ Success" : "✗ Failed") . "</p>";
?>
