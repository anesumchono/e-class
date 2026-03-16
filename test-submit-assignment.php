<?php
// Test assignment submission process

header('Content-Type: text/html; charset=utf-8');

try {
    $pdo = new PDO('mysql:host=127.0.0.1;dbname=e_classroom_db', 'root', '');
    $pdo->setAttribute(PDO::ATTR_ERRMODE, PDO::ERRMODE_EXCEPTION);
    
    echo "<h2>Test Assignment Submission</h2>";
    
    // Check if David can submit to assignment ID 3
    echo "<h3>1. Assignment Details (ID 3 - CONTINENTAL PLATES):</h3>";
    $stmt = $pdo->prepare("
        SELECT a.*, c.name as class_name
        FROM assignments a
        LEFT JOIN classes c ON a.class_id = c.id
        WHERE a.id = 3
    ");
    $stmt->execute();
    $assignment = $stmt->fetch(PDO::FETCH_ASSOC);
    
    if ($assignment) {
        echo "<table border='1' cellpadding='5'>";
        echo "<tr><th>Field</th><th>Value</th></tr>";
        foreach ($assignment as $key => $value) {
            echo "<tr><td>$key</td><td>$value</td></tr>";
        }
        echo "</table>";
    } else {
        echo "<p style='color: red;'>Assignment ID 3 not found</p>";
    }
    
    // Check if David is enrolled in the class
    echo "<h3>2. David's Enrollment Status:</h3>";
    $stmt = $pdo->prepare("
        SELECT e.*, c.name as class_name
        FROM class_enrollments e
        LEFT JOIN classes c ON e.class_id = c.id
        WHERE e.student_id = 7 AND e.class_id = ?
    ");
    $stmt->execute([$assignment['class_id']]);
    $enrollment = $stmt->fetch(PDO::FETCH_ASSOC);
    
    if ($enrollment) {
        echo "<p style='color: green;'>✓ David is enrolled in class: {$enrollment['class_name']}</p>";
    } else {
        echo "<p style='color: red;'>✗ David is NOT enrolled in the assignment's class</p>";
    }
    
    // Create a test submission
    echo "<h3>3. Creating Test Submission:</h3>";
    
    // Check if submission already exists
    $stmt = $pdo->prepare("
        SELECT * FROM assignment_submissions 
        WHERE assignment_id = 3 AND student_id = 7
    ");
    $stmt->execute();
    $existingSubmission = $stmt->fetch(PDO::FETCH_ASSOC);
    
    if ($existingSubmission) {
        echo "<p style='color: orange;'>Submission already exists:</p>";
        echo "<pre>" . print_r($existingSubmission, true) . "</pre>";
    } else {
        // Create test submission
        $stmt = $pdo->prepare("
            INSERT INTO assignment_submissions (assignment_id, student_id, file_path, submitted_at)
            VALUES (3, 7, 'test_submission.pdf', NOW())
        ");
        
        if ($stmt->execute()) {
            echo "<p style='color: green;'>✓ Test submission created successfully</p>";
            
            // Get the created submission
            $submissionId = $pdo->lastInsertId();
            $stmt = $pdo->prepare("SELECT * FROM assignment_submissions WHERE id = ?");
            $stmt->execute([$submissionId]);
            $newSubmission = $stmt->fetch(PDO::FETCH_ASSOC);
            
            echo "<p><strong>Created submission:</strong></p>";
            echo "<pre>" . print_r($newSubmission, true) . "</pre>";
        } else {
            echo "<p style='color: red;'>✗ Failed to create test submission</p>";
        }
    }
    
    // Test the submissions API
    echo "<h3>4. Testing Submissions API:</h3>";
    $apiUrl = 'http://localhost/e-classroom/api/index.php?action=submissions&assignment_id=3';
    
    $context = stream_context_create([
        'http' => [
            'method' => 'GET',
            'header' => 'Content-Type: application/json'
        ]
    ]);
    
    $response = file_get_contents($apiUrl, false, $context);
    
    if ($response) {
        $data = json_decode($response, true);
        echo "<p style='color: green;'>✓ API Response:</p>";
        echo "<pre>" . print_r($data, true) . "</pre>";
    } else {
        echo "<p style='color: red;'>✗ API call failed</p>";
    }
    
} catch (PDOException $e) {
    echo "<p style='color: red;'>Database Error: " . $e->getMessage() . "</p>";
}
?>