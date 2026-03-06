<?php
// Test the correct API endpoint
echo "=== TESTING CORRECT API ENDPOINT ===\n\n";

$apiUrl = 'http://localhost/e-classroom/api/index.php?action=users';

echo "Testing: $apiUrl\n\n";

$ch = curl_init($apiUrl);
curl_setopt($ch, CURLOPT_RETURNTRANSFER, true);
curl_setopt($ch, CURLOPT_HTTPHEADER, [
    'Content-Type: application/json',
    'Accept: application/json'
]);

$response = curl_exec($ch);
$httpCode = curl_getinfo($ch, CURLINFO_HTTP_CODE);
$error = curl_error($ch);
curl_close($ch);

echo "HTTP Code: $httpCode\n";

if ($error) {
    echo "cURL Error: $error\n\n";
    echo "⚠️ API is not accessible!\n";
    echo "\nPossible issues:\n";
    echo "1. XAMPP Apache is not running\n";
    echo "2. The path 'e-classroom' doesn't exist in htdocs\n";
    echo "3. Apache is running on a different port\n";
} else {
    if ($httpCode == 200) {
        echo "✓ API is accessible!\n\n";
        echo "Response:\n";
        $data = json_decode($response, true);
        if ($data && isset($data['data'])) {
            echo "Total users: " . count($data['data']) . "\n";
            foreach ($data['data'] as $user) {
                echo "  - " . $user['name'] . " (" . $user['role'] . ")\n";
            }
        } else {
            echo $response . "\n";
        }
    } else {
        echo "✗ API returned error code $httpCode\n";
        echo "Response: $response\n";
    }
}

echo "\n=== CHECKING XAMPP SETUP ===\n\n";

// Check if running from correct directory
$currentDir = getcwd();
echo "Current directory: $currentDir\n";

// Check if api/index.php exists
if (file_exists('api/index.php')) {
    echo "✓ api/index.php exists in current directory\n";
} else {
    echo "✗ api/index.php NOT found in current directory\n";
}

// Check expected XAMPP path
$xamppPath = 'C:/xampp/htdocs/e-classroom';
if (is_dir($xamppPath)) {
    echo "✓ XAMPP e-classroom directory exists: $xamppPath\n";
    if (file_exists("$xamppPath/api/index.php")) {
        echo "✓ API file exists in XAMPP directory\n";
    } else {
        echo "✗ API file NOT found in XAMPP directory\n";
    }
} else {
    echo "✗ XAMPP e-classroom directory NOT found: $xamppPath\n";
    echo "\nYou need to:\n";
    echo "1. Copy your project to C:/xampp/htdocs/e-classroom\n";
    echo "   OR\n";
    echo "2. Update .env.local to point to the correct path\n";
}
?>
