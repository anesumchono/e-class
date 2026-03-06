<?php
// Test if API returns clean JSON without extra output

$url = 'http://localhost/e-classroom/api/index.php';
$data = [
    'action' => 'login',
    'identifier' => '25001',
    'password' => '12345678'
];

$options = [
    'http' => [
        'header'  => "Content-type: application/json\r\n",
        'method'  => 'POST',
        'content' => json_encode($data)
    ]
];

$context  = stream_context_create($options);
$result = file_get_contents($url, false, $context);

echo "=== RAW RESPONSE ===\n";
echo $result;
echo "\n\n=== RESPONSE LENGTH ===\n";
echo strlen($result) . " bytes\n";

echo "\n=== JSON DECODE TEST ===\n";
$decoded = json_decode($result, true);
if ($decoded === null) {
    echo "❌ JSON DECODE FAILED\n";
    echo "Error: " . json_last_error_msg() . "\n";
    echo "\n=== FIRST 500 CHARS ===\n";
    echo substr($result, 0, 500) . "\n";
    echo "\n=== LAST 500 CHARS ===\n";
    echo substr($result, -500) . "\n";
} else {
    echo "✅ JSON DECODE SUCCESS\n";
    echo "User: " . $decoded['user']['name'] . "\n";
    echo "Role: " . $decoded['user']['role'] . "\n";
    echo "Token: " . substr($decoded['token'], 0, 20) . "...\n";
}
?>
