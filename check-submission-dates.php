<?php
// Check submission dates and late status

try {
    $pdo = new PDO('mysql:host=127.0.0.1;dbname=e_classroom_db', 'root', '');
    $pdo->setAttribute(PDO::ATTR_ERRMODE, PDO::ERRMODE_EXCEPTION);
    
    echo "<h2>Checking Submission Dates and Late Status</h2>";
    
    // Get assignment and submission details
    $stmt = $pdo->query("
        SELECT 
            a.id as assignment_id,
            a.title,
            a.due_date,
            s.id as submission_id,
            s.submitted_at,
            s.is_late,
            u.name as student_name,
            CASE 
                WHEN s.submitted_at > a.due_date THEN 'Should be Late'
                ELSE 'Should be On Time'
            END as correct_status
        FROM assignments a
        LEFT JOIN assignment_submissions s ON a.id = s.assignment_id
        LEFT JOIN users u ON s.student_id = u.id
        ORDER BY a.id, s.submitted_at
    ");
    $results = $stmt->fetchAll(PDO::FETCH_ASSOC);
    
    echo "<table border='1' cellpadding='5'>";
    echo "<tr><th>Assignment</th><th>Due Date</th><th>Student</th><th>Submitted At</th><th>Current Status</th><th>Correct Status</th><th>Issue?</th></tr>";
    
    foreach ($results as $row) {
        $isIssue = '';
        if ($row['submission_id']) {
            $currentStatus = $row['is_late'] ? 'Late' : 'On Time';
            $isIssue = ($currentStatus !== $row['correct_status']) ? '❌ WRONG' : '✅ Correct';
        } else {
            $currentStatus = 'No Submission';
            $isIssue = '';
        }
        
        echo "<tr>";
        echo "<td>{$row['title']}</td>";
        echo "<td>{$row['due_date']}</td>";
        echo "<td>" . ($row['student_name'] ?: 'No submissions') . "</td>";
        echo "<td>" . ($row['submitted_at'] ?: 'N/A') . "</td>";
        echo "<td>$currentStatus</td>";
        echo "<td>" . ($row['correct_status'] ?: 'N/A') . "</td>";
        echo "<td>$isIssue</td>";
        echo "</tr>";
    }
    echo "</table>";
    
    echo "<hr>";
    echo "<h3>Fix Late Status</h3>";
    echo "<p>If there are issues above, click the button below to fix them:</p>";
    echo "<form method='POST'>";
    echo "<button type='submit' name='fix_late_status' style='padding: 10px 20px; background: #007cba; color: white; border: none; border-radius: 5px;'>Fix Late Status</button>";
    echo "</form>";
    
    // Handle fix request
    if (isset($_POST['fix_late_status'])) {
        echo "<h4>Fixing Late Status...</h4>";
        
        $stmt = $pdo->prepare("
            UPDATE assignment_submissions s
            INNER JOIN assignments a ON s.assignment_id = a.id
            SET s.is_late = CASE 
                WHEN s.submitted_at > a.due_date THEN 1
                ELSE 0
            END
        ");
        $stmt->execute();
        
        echo "<p style='color: green;'>✓ Fixed " . $stmt->rowCount() . " submission(s)</p>";
        echo "<p><a href='" . $_SERVER['PHP_SELF'] . "'>Refresh to see changes</a></p>";
    }
    
} catch (PDOException $e) {
    echo "<p style='color: red;'>Error: " . $e->getMessage() . "</p>";
}
?>