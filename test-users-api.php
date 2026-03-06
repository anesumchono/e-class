<?php
// Test the users API endpoint
echo "=== TESTING USERS API ENDPOINT ===\n\n";

$ch = curl_init('http://localhost:8000/api/index.php?action=users');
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
    echo "cURL Error: $error\n";
    echo "\nMake sure XAMPP Apache is running on port 8000\n";
} else {
    echo "Response:\n";
    echo $response . "\n\n";
    
    if ($httpCode == 200) {
        $data = json_decode($response, true);
        if ($data && isset($data['data'])) {
            echo "✓ API working correctly\n";
            echo "Total users: " . count($data['data']) . "\n";
        }
    } else {
        echo "✗ API returned error code $httpCode\n";
    }
}
?>
