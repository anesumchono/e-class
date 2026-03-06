<?php
$pdo = new PDO('mysql:host=127.0.0.1;dbname=e_classroom_db', 'root', '');

echo "Creating assignment management tables...\n\n";

try {
    // Create assignments table
    $pdo->exec("
        CREATE TABLE IF NOT EXISTS assignments (
            id INT PRIMARY KEY AUTO_INCREMENT,
            class_id INT NOT NULL,
            lecturer_id INT NOT NULL,
            title VARCHAR(255) NOT NULL,
            description TEXT,
            file_path VARCHAR(500),
            due_date DATETIME NOT NULL,
            max_score INT DEFAULT 100,
            is_active BOOLEAN DEFAULT 1,
            created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
            updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
            FOREIGN KEY (class_id) REFERENCES classes(id),
            FOREIGN KEY (lecturer_id) REFERENCES users(id)
        )
    ");
    echo "✅ Created assignments table\n";

    // Create assignment submissions table
    $pdo->exec("
        CREATE TABLE IF NOT EXISTS assignment_submissions (
            id INT PRIMARY KEY AUTO_INCREMENT,
            assignment_id INT NOT NULL,
            student_id INT NOT NULL,
            file_path VARCHAR(500),
            submitted_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
            score INT NULL,
            feedback TEXT NULL,
            is_late BOOLEAN DEFAULT 0,
            created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
            updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
            FOREIGN KEY (assignment_id) REFERENCES assignments(id),
            FOREIGN KEY (student_id) REFERENCES users(id),
            UNIQUE KEY unique_submission (assignment_id, student_id)
        )
    ");
    echo "✅ Created assignment_submissions table\n";

    // Create uploads directory structure
    $uploadsDir = 'C:/xampp/htdocs/e-classroom/uploads';
    if (!file_exists($uploadsDir)) {
        mkdir($uploadsDir, 0777, true);
        echo "✅ Created uploads directory\n";
    }
    
    $assignmentsDir = $uploadsDir . '/assignments';
    if (!file_exists($assignmentsDir)) {
        mkdir($assignmentsDir, 0777, true);
        echo "✅ Created assignments directory\n";
    }
    
    $submissionsDir = $uploadsDir . '/submissions';
    if (!file_exists($submissionsDir)) {
        mkdir($submissionsDir, 0777, true);
        echo "✅ Created submissions directory\n";
    }

    echo "\n✅ Assignment system database setup complete!\n";
    
} catch (PDOException $e) {
    echo "❌ Error: " . $e->getMessage() . "\n";
}
?>