<?php
// Test the actual API endpoint with HTTP requests
echo "=== TESTING API ENDPOINT ===\n\n";

// Test 1: Librarian Login (the one that was failing)
echo "TEST 1: Librarian Login via API\n";
echo "--------------------------------\n";

$data = [
    'action' => 'login',
    'identifier' => '9800',
    'password' => 'password123' // Try common password
];

$ch = curl_init('http://localhost:8000/api/index.php');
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
echo "Response: $response\n\n";

if ($httpCode == 200) {
    echo "✓ Librarian login successful!\n";
} elseif ($httpCode == 401) {
    echo "✗ Wrong password - try different passwords\n";
} elseif ($httpCode == 422) {
    echo "✗ Faculty required error - API logic issue\n";
} else {
    echo "✗ Other error\n";
}
echo "\n";

// Test 2: HOD Login with Faculty
echo "TEST 2: HOD Login via API (with faculty)\n";
echo "----------------------------------------\n";

$data = [
    'action' => 'login',
    'identifier' => '6800',
    'password' => 'password', // Try common password
    'faculty' => 'Commerce'
];

$ch = curl_init('http://localhost:8000/api/index.php');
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
echo "Response: $response\n\n";

if ($httpCode == 200) {
    echo "✓ HOD login successful!\n";
} elseif ($httpCode == 401) {
    echo "✗ Wrong password\n";
} else {
    echo "✗ Other error\n";
}
?>
