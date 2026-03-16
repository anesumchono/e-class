<?php
// FULL DATABASE RESET - Clears ALL data for clean testing
// Run: http://localhost/e-classroom/reset-database.php

try {
    $pdo = new PDO('mysql:host=127.0.0.1;dbname=e_classroom_db', 'root', '');
    $pdo->setAttribute(PDO::ATTR_ERRMODE, PDO::ERRMODE_EXCEPTION);

    $pdo->exec("SET FOREIGN_KEY_CHECKS = 0");

    $tables = [
        'assignment_submissions',
        'assignments',
        'class_enrollments',
        'classes',
        'modules',
        'subjects',
        'test_submissions',
        'test_questions',
        'tests',
        'notes',
        'library_resources',
        'users',
    ];

    $results = [];
    foreach ($tables as $table) {
        try {
            $pdo->exec("TRUNCATE TABLE `$table`");
            $results[] = "✅ Cleared: $table";
        } catch (PDOException $e) {
            $results[] = "⚠️ Skipped $table: " . $e->getMessage();
        }
    }

    $pdo->exec("SET FOREIGN_KEY_CHECKS = 1");

    echo "<h2>Database Reset Complete</h2><pre>";
    echo implode("\n", $results);
    echo "\n\n✅ All data cleared. System is ready for fresh testing.";
    echo "</pre>";

} catch (PDOException $e) {
    echo "<h2>Error</h2><pre>" . $e->getMessage() . "</pre>";
}
?>
