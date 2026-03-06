<?php
echo "Testing login API for David (25001)...\n\n";

$url = 'http://localhost/e-classroom/api/index.php';
$data = json_encode([
    'action' => 'login',
    'identifier' => '25001',
    'password' => '12345678'
]);

$options = [
    'http' => [
        'header'  => "Content-type: application/json\r\n",
        'method'  => 'POST',
        'content' => $data
    ]
];

$context  = stream_context_create($options);
$result = @file_get_contents($url, false, $context);

if ($result === FALSE) {
    echo "Error: Could not connect to API\n";
    if (isset($http_response_header)) {
        echo "Response headers:\n";
        print_r($http_response_header);
    }
} else {
    echo "Response:\n";
    echo $result . "\n\n";
    
    $json = json_decode($result, true);
    if ($json) {
        echo "Parsed JSON:\n";
        print_r($json);
    }
}
