<?php
// Test what the users API actually returns

$url = 'http://localhost/e-classroom/api/index.php?action=users';

$result = file_get_contents($url);

echo "=== RAW API RESPONSE ===\n";
echo $result;
echo "\n\n";

echo "=== DECODED JSON ===\n";
$decoded = json_decode($result, true);
if ($decoded === null) {
    echo "❌ JSON DECODE FAILED: " . json_last_error_msg() . "\n";
} else {
    echo "✅ JSON DECODE SUCCESS\n";
    echo "Response type: " . gettype($decoded) . "\n";
    echo "Keys: " . implode(', ', array_keys($decoded)) . "\n";
    
    if (isset($decoded['data'])) {
        echo "\nData is an array: " . (is_array($decoded['data']) ? 'YES' : 'NO') . "\n";
        echo "Number of users: " . count($decoded['data']) . "\n";
        
        echo "\n=== USERS ===\n";
        foreach ($decoded['data'] as $user) {
            echo "- {$user['name']} ({$user['role']}) - Faculty: {$user['faculty']}\n";
        }
    }
}
?>
