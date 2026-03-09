<?php
// Direct API test
error_reporting(E_ALL);
ini_set('display_errors', 1);

header('Content-Type: text/html; charset=utf-8');

echo "<h2>Direct API Test</h2>";

// Simulate the API call
$_GET['action'] = 'assignments';
$_GET['student_id'] = '7';
$_SERVER['REQUEST_METHOD'] = 'GET';

echo "<h3>Testing: GET /api/index.php?action=assignments&student_id=7</h3>";

ob_start();
try {
    include 'C:/xampp/htdocs/e-classroom/api/index.php';
    $output = ob_get_clean();
    
    echo "<p style='color: green;'>✓ API executed successfully</p>";
    echo "<h4>Response:</h4>";
    echo "<pre>" . htmlspecialchars($output) . "</pre>";
    
    // Try to decode JSON
    $json = json_decode($output, true);
    if ($json) {
        echo "<h4>Decoded JSON:</h4>";
        echo "<pre>";
        print_r($json);
        echo "</pre>";
    }
} catch (Exception $e) {
    ob_end_clean();
    echo "<p style='color: red;'>✗ Error: " . $e->getMessage() . "</p>";
    echo "<pre>" . $e->getTraceAsString() . "</pre>";
}
?>
