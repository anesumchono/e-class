<?php
// Check PHP upload configuration

echo "<!DOCTYPE html><html><head><title>Upload Configuration Check</title>";
echo "<style>
    body { font-family: Arial; padding: 20px; }
    table { border-collapse: collapse; width: 100%; margin: 20px 0; }
    th, td { border: 1px solid #ddd; padding: 12px; text-align: left; }
    th { background: #f0f0f0; }
    .success { color: green; font-weight: bold; }
    .error { color: red; font-weight: bold; }
    .warning { color: orange; font-weight: bold; }
</style>";
echo "</head><body>";

echo "<h1>PHP Upload Configuration Check</h1>";

// Check if upload-file.php exists
echo "<h2>1. Upload Script Check</h2>";
$uploadScript = __DIR__ . '/upload-file.php';
if (file_exists($uploadScript)) {
    echo "<p class='success'>✓ upload-file.php exists</p>";
    echo "<p>Location: {$uploadScript}</p>";
} else {
    echo "<p class='error'>✗ upload-file.php NOT FOUND</p>";
    echo "<p>Expected location: {$uploadScript}</p>";
}

// Check uploads directory
echo "<h2>2. Uploads Directory Check</h2>";
$uploadsDir = __DIR__ . '/uploads';
if (is_dir($uploadsDir)) {
    echo "<p class='success'>✓ Uploads directory exists</p>";
    echo "<p>Location: {$uploadsDir}</p>";
    
    if (is_writable($uploadsDir)) {
        echo "<p class='success'>✓ Directory is writable</p>";
    } else {
        echo "<p class='error'>✗ Directory is NOT writable</p>";
    }
} else {
    echo "<p class='error'>✗ Uploads directory does NOT exist</p>";
    echo "<p>Expected location: {$uploadsDir}</p>";
}

// Check PHP upload settings
echo "<h2>3. PHP Upload Settings</h2>";
echo "<table>";
echo "<tr><th>Setting</th><th>Value</th><th>Status</th></tr>";

$settings = [
    'file_uploads' => ini_get('file_uploads'),
    'upload_max_filesize' => ini_get('upload_max_filesize'),
    'post_max_size' => ini_get('post_max_size'),
    'max_file_uploads' => ini_get('max_file_uploads'),
    'upload_tmp_dir' => ini_get('upload_tmp_dir') ?: sys_get_temp_dir(),
];

foreach ($settings as $key => $value) {
    $status = '';
    if ($key === 'file_uploads') {
        $status = $value ? "<span class='success'>✓ Enabled</span>" : "<span class='error'>✗ Disabled</span>";
    } else {
        $status = "<span class='success'>✓ OK</span>";
    }
    
    echo "<tr>";
    echo "<td>{$key}</td>";
    echo "<td>{$value}</td>";
    echo "<td>{$status}</td>";
    echo "</tr>";
}

echo "</table>";

// Check temp directory
echo "<h2>4. Temporary Upload Directory</h2>";
$tempDir = ini_get('upload_tmp_dir') ?: sys_get_temp_dir();
if (is_dir($tempDir) && is_writable($tempDir)) {
    echo "<p class='success'>✓ Temp directory is writable: {$tempDir}</p>";
} else {
    echo "<p class='error'>✗ Temp directory issue: {$tempDir}</p>";
}

// Test file creation
echo "<h2>5. Write Permission Test</h2>";
$testFile = $uploadsDir . '/test_' . time() . '.txt';
if (is_dir($uploadsDir)) {
    if (@file_put_contents($testFile, 'test')) {
        echo "<p class='success'>✓ Can write to uploads directory</p>";
        @unlink($testFile);
    } else {
        echo "<p class='error'>✗ Cannot write to uploads directory</p>";
    }
} else {
    echo "<p class='warning'>⚠ Uploads directory doesn't exist yet</p>";
}

echo "<h2>6. Test Upload URL</h2>";
echo "<p>Upload endpoint: <a href='http://localhost/e-classroom/upload-file.php' target='_blank'>http://localhost/e-classroom/upload-file.php</a></p>";
echo "<p>Test page: <a href='http://localhost/e-classroom/test-upload.html' target='_blank'>http://localhost/e-classroom/test-upload.html</a></p>";

echo "</body></html>";
