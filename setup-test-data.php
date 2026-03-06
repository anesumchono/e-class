<?php
$pdo = new PDO('mysql:host=127.0.0.1;dbname=e_classroom_db', 'root', '');

echo "Setting up test data for assignment system...\n";

try {
    // Update modules to have Geography faculty and assign to Mr Ndarupei
    $pdo->exec("UPDATE modules SET faculty = 'Geography', lecturer_id = 8 WHERE id IN (1, 2)");
    echo "✅ Updated modules 1 & 2 to Geography faculty, assigned to Mr Ndarupei\n";
    
    // Create a test class for Mr Ndarupei
    $classCode = strtoupper(substr(md5(uniqid()), 0, 6));
    $stmt = $pdo->prepare("
        INSERT INTO classes (module_id, lecturer_id, name, description, schedule, room, max_students, class_code, is_active, created_at, updated_at)
        VALUES (1, 8, 'Programming Fundamentals - Morning', 'Introduction to programming concepts', 'Mon/Wed/Fri 9:00-11:00', 'Lab 101', 30, ?, 1, NOW(), NOW())
    ");
    $stmt->execute([$classCode]);
    $classId = $pdo->lastInsertId();
    echo "✅ Created test class: Programming Fundamentals - Morning (Code: {$classCode})\n";
    
    // Enroll David Murinye in the class
    $stmt = $pdo->prepare("
        INSERT INTO class_enrollments (class_id, student_id, enrolled_at, created_at, updated_at)
        VALUES (?, 7, NOW(), NOW(), NOW())
    ");
    $stmt->execute([$classId]);
    echo "✅ Enrolled David Murinye in the class\n";
    
    // Create a test assignment
    $dueDate = date('Y-m-d H:i:s', strtotime('+3 days'));
    $stmt = $pdo->prepare("
        INSERT INTO assignments (class_id, lecturer_id, title, description, due_date, max_score, is_active, created_at, updated_at)
        VALUES (?, 8, 'Hello World Program', 'Create a simple Hello World program in your preferred programming language. Submit the source code file.', ?, 50, 1, NOW(), NOW())
    ");
    $stmt->execute([$classId, $dueDate]);
    $assignmentId = $pdo->lastInsertId();
    echo "✅ Created test assignment: Hello World Program (Due: {$dueDate})\n";
    
    // Create another assignment with shorter deadline for testing countdown
    $shortDueDate = date('Y-m-d H:i:s', strtotime('+3 hours'));
    $stmt = $pdo->prepare("
        INSERT INTO assignments (class_id, lecturer_id, title, description, due_date, max_score, is_active, created_at, updated_at)
        VALUES (?, 8, 'Quick Quiz', 'Answer the programming quiz questions. This is a timed assignment.', ?, 25, 1, NOW(), NOW())
    ");
    $stmt->execute([$classId, $shortDueDate]);
    echo "✅ Created urgent assignment: Quick Quiz (Due: {$shortDueDate}) - for testing red countdown\n";
    
    echo "\n=== Test Data Summary ===\n";
    echo "Class Code: {$classCode}\n";
    echo "Student can join with this code: {$classCode}\n";
    echo "Lecturer: Mr Ndarupei (ID: 8, EC: 7895)\n";
    echo "Student: David Murinye (ID: 7, Student ID: 25001)\n";
    echo "Password for David: 12345678\n";
    
    echo "\n✅ Test data setup complete!\n";
    
} catch (PDOException $e) {
    echo "❌ Error: " . $e->getMessage() . "\n";
}
?>