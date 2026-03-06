<?php
// Test actual login through the API
echo "=== TESTING ACTUAL LOGIN API CALL ===\n\n";

$apiUrl = 'http://localhost/e-classroom/api/index.php';

$data = [
    'action' => 'login',
    'identifier' => '25001',
    'password' => '12345678'
];

echo "Sending to API:\n";
echo "URL: $apiUrl\n";
echo "Student ID: 25001\n";
echo "Password: 12345678\n\n";

$ch = curl_init($apiUrl);
curl_setopt($ch, CURLOPT_RETURNTRANSFER, true);
curl_setopt($ch, CURLOPT_POST, true);
curl_setopt($ch, CURLOPT_POSTFIELDS, json_encode($data));
curl_setopt($ch, CURLOPT_HTTPHEADER, [
    'Content-Type: application/json',
    'Accept: application/json'
]);

$response = curl_exec($ch);
$httpCode = curl_getinfo($ch, CURLINFO_HTTP_CODE);
curl_close($ch);

echo "HTTP Code: $httpCode\n";
echo "Response:\n";
echo $response . "\n\n";

if ($httpCode == 200) {
    echo "✓ LOGIN SUCCESSFUL!\n";
    $data = json_decode($response, true);
    if ($data && isset($data['user'])) {
        echo "User: " . $data['user']['name'] . "\n";
        echo "Role: " . $data['user']['role'] . "\n";
    }
} elseif ($httpCode == 401) {
    echo "✗ LOGIN FAILED - Wrong password\n";
    echo "The password in database doesn't match what you're typing\n";
} elseif ($httpCode == 404) {
    echo "✗ LOGIN FAILED - User not found\n";
} else {
    echo "✗ LOGIN FAILED - Other error\n";
}

// Also test password directly from database
echo "\n=== TESTING PASSWORD FROM DATABASE ===\n\n";

$host = '127.0.0.1';
$dbname = 'e_classroom_db';
$username = 'root';
$password = '';

try {
    $pdo = new PDO("mysql:host=$host;dbname=$dbname;charset=utf8mb4", $username, $password);
    $pdo->setAttribute(PDO::ATTR_ERRMODE, PDO::ERRMODE_EXCEPTION);
    
    $stmt = $pdo->prepare("SELECT * FROM users WHERE student_id = ?");
    $stmt->execute(['25001']);
    $user = $stmt->fetch(PDO::FETCH_ASSOC);
    
    if ($user) {
        echo "Student found in database\n";
        echo "Name: " . $user['name'] . "\n";
        
        $testPassword = '12345678';
        if (password_verify($testPassword, $user['password'])) {
            echo "✓ Password '12345678' MATCHES database hash\n";
            echo "\nThis means the API should work!\n";
            echo "If login still fails, there might be an issue with:\n";
            echo "1. Frontend sending wrong data\n";
            echo "2. API not receiving the request correctly\n";
            echo "3. CORS or network issue\n";
        } else {
            echo "✗ Password '12345678' DOES NOT MATCH database hash\n";
            echo "\nLet me try other passwords...\n";
            
            $testPasswords = ['12345678', '1234567', '123456789', 'student123', 'password'];
            foreach ($testPasswords as $pwd) {
                if (password_verify($pwd, $user['password'])) {
                    echo "✓ FOUND! Actual password is: $pwd\n";
                    break;
                }
            }
        }
    } else {
        echo "✗ Student NOT found in database\n";
    }
    
} catch (PDOException $e) {
    echo "Error: " . $e->getMessage();
}
?>
