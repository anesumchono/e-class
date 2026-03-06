<?php
// Test the classes API directly

echo "Testing Classes API...\n\n";

// Test 1: Lecturer classes
echo "1. Testing lecturer classes (lecturer_id=8):\n";
$url1 = 'http://localhost/e-classroom/api/index.php?action=classes&lecturer_id=8';
$response1 = file_get_contents($url1);
echo "Response: " . $response1 . "\n\n";

// Test 2: Student classes
echo "2. Testing student classes (student_id=6):\n";
$url2 = 'http://localhost/e-classroom/api/index.php?action=classes&student_id=6';
$response2 = file_get_contents($url2);
echo "Response: " . $response2 . "\n\n";

// Test 3: All classes
echo "3. Testing all classes:\n";
$url3 = 'http://localhost/e-classroom/api/index.php?action=classes';
$response3 = file_get_contents($url3);
echo "Response: " . $response3 . "\n";
