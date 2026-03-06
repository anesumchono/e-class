<?php
// Test if upload endpoint is accessible

echo "<!DOCTYPE html><html><head><title>Upload Endpoint Test</title>";
echo "<style>
    body { font-family: Arial; padding: 20px; max-width: 800px; margin: 0 auto; }
    .success { color: green; font-weight: bold; }
    .error { color: red; font-weight: bold; }
    .info { color: blue; }
    pre { background: #f5f5f5; padding: 15px; border-radius: 5px; overflow-x: auto; }
</style></head><body>";

echo "<h1>Upload Endpoint Test</h1>";

// Check if upload-file.php exists
$uploadFile = __DIR__ . '/upload-file.php';
echo "<h2>1. File Existence Check</h2>";
if (file_exists($uploadFile)) {
    echo "<p class='success'>✓ upload-file.php exists</p>";
    echo "<p>Location: {$uploadFile}</p>";
} else {
    echo "<p class='error'>✗ upload-file.php NOT FOUND</p>";
    echo "<p>Expected: {$uploadFile}</p>";
}

// Check if it's accessible via HTTP
echo "<h2>2. HTTP Accessibility Test</h2>";
echo "<p>Testing: <a href='http://localhost/e-classroom/upload-file.php' target='_blank'>http://localhost/e-classroom/upload-file.php</a></p>";

$ch = curl_init();
curl_setopt($ch, CURLOPT_URL, 'http://localhost/e-classroom/upload-file.php');
curl_setopt($ch, CURLOPT_RETURNTRANSFER, true);
curl_setopt($ch, CURLOPT_HEADER, true);
curl_setopt($ch, CURLOPT_NOBODY, false);
curl_setopt($ch, CURLOPT_CUSTOMREQUEST, 'GET');

$response = curl_exec($ch);
$httpCode = curl_getinfo($ch, CURLINFO_HTTP_CODE);
$error = curl_error($ch);
curl_close($ch);

if ($error) {
    echo "<p class='error'>✗ cURL Error: {$error}</p>";
    echo "<p>This means Apache might not be running or the URL is wrong</p>";
} else {
    echo "<p class='success'>✓ Endpoint is accessible (HTTP {$httpCode})</p>";
    if ($httpCode == 405) {
        echo "<p class='info'>HTTP 405 is expected for GET request (endpoint only accepts POST)</p>";
    }
}

// Test with POST request
echo "<h2>3. POST Request Test (without file)</h2>";
$ch = curl_init();
curl_setopt($ch, CURLOPT_URL, 'http://localhost/e-classroom/upload-file.php');
curl_setopt($ch, CURLOPT_RETURNTRANSFER, true);
curl_setopt($ch, CURLOPT_POST, true);
curl_setopt($ch, CURLOPT_POSTFIELDS, []);

$response = curl_exec($ch);
$httpCode = curl_getinfo($ch, CURLINFO_HTTP_CODE);
curl_close($ch);

echo "<p>HTTP Status: {$httpCode}</p>";
echo "<p>Response:</p>";
echo "<pre>" . htmlspecialchars($response) . "</pre>";

if ($httpCode == 400) {
    echo "<p class='success'>✓ Endpoint is working (returns 400 for missing file, which is correct)</p>";
}

// Check CORS headers
echo "<h2>4. CORS Headers Test</h2>";
$ch = curl_init();
curl_setopt($ch, CURLOPT_URL, 'http://localhost/e-classroom/upload-file.php');
curl_setopt($ch, CURLOPT_RETURNTRANSFER, true);
curl_setopt($ch, CURLOPT_HEADER, true);
curl_setopt($ch, CURLOPT_NOBODY, true);
curl_setopt($ch, CURLOPT_CUSTOMREQUEST, 'OPTIONS');
curl_setopt($ch, CURLOPT_HTTPHEADER, [
    'Origin: http://localhost:3000',
    'Access-Control-Request-Method: POST',
]);

$response = curl_exec($ch);
curl_close($ch);

echo "<pre>" . htmlspecialchars($response) . "</pre>";

if (strpos($response, 'Access-Control-Allow-Origin') !== false) {
    echo "<p class='success'>✓ CORS headers are present</p>";
} else {
    echo "<p class='error'>✗ CORS headers missing</p>";
}

echo "<h2>5. Test Upload Form</h2>";
echo "<p>Try uploading a file using this form:</p>";
echo "<form action='http://localhost/e-classroom/upload-file.php' method='POST' enctype='multipart/form-data' target='_blank'>";
echo "<input type='file' name='file' accept='.pdf,.doc,.docx,.txt,.epub' required><br><br>";
echo "<button type='submit'>Upload Test File</button>";
echo "</form>";

echo "<h2>6. JavaScript Test</h2>";
echo "<p><a href='http://localhost/e-classroom/test-simple-upload.html' target='_blank'>Open JavaScript Upload Test</a></p>";

echo "</body></html>";
