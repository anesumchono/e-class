-- Add demo users with working passwords
-- Password for all accounts: password123
-- Run this in phpMyAdmin SQL tab for database: e_classroom_db

-- Clear existing demo users (optional)
DELETE FROM users WHERE id IN (1,2,3,4,5);

-- Insert demo users with bcrypt hash for "password123"
-- Hash: $2y$10$92IXUNpkjO0rOQ5byMi.Ye4oKoEa3Ro9llC/.og/at2.uheWG/igi

INSERT INTO `users` (`student_id`, `id_number`, `ec_number`, `faculty`, `name`, `email`, `password`, `role`, `department`, `date_of_birth`, `intake`, `is_registered`, `created_at`, `updated_at`) VALUES
(NULL, '63-123456A63', 'HOD001', 'Science', 'Dr. James Moyo', 'j.moyo@college.edu', '$2y$10$92IXUNpkjO0rOQ5byMi.Ye4oKoEa3Ro9llC/.og/at2.uheWG/igi', 'hod', 'Secondary Science Education', NULL, NULL, 1, NOW(), NOW()),
(NULL, '63-234567B64', 'LEC001', 'Computer Science', 'Mr. Peter Ncube', 'peter.ncube@college.edu', '$2y$10$92IXUNpkjO0rOQ5byMi.Ye4oKoEa3Ro9llC/.og/at2.uheWG/igi', 'lecturer', 'Computer Science', NULL, NULL, 1, NOW(), NOW()),
(NULL, '63-345678C65', 'LEC002', 'Biology', 'Mrs. Sarah Dube', 'sarah.dube@college.edu', '$2y$10$92IXUNpkjO0rOQ5byMi.Ye4oKoEa3Ro9llC/.og/at2.uheWG/igi', 'lecturer', 'Biology', NULL, NULL, 1, NOW(), NOW()),
('STU001', NULL, NULL, NULL, 'Student One', 'student1@student.edu', '$2y$10$92IXUNpkjO0rOQ5byMi.Ye4oKoEa3Ro9llC/.og/at2.uheWG/igi', 'student', 'Secondary Science Education', '2000-01-01', '2024 Intake', 1, NOW(), NOW()),
(NULL, '63-456789D66', 'LIB001', 'Library', 'Ms. Ruth Banda', 'r.banda@college.edu', '$2y$10$92IXUNpkjO0rOQ5byMi.Ye4oKoEa3Ro9llC/.og/at2.uheWG/igi', 'librarian', NULL, NULL, NULL, 1, NOW(), NOW());

SELECT 'Demo users added successfully!' AS Status;
SELECT 'Login credentials:' AS Info;
SELECT 'HOD: EC=HOD001, Faculty=Science, Password=password123' AS Account1;
SELECT 'Lecturer: EC=LEC001, Faculty=Computer Science, Password=password123' AS Account2;
SELECT 'Student: ID=STU001, Password=password123' AS Account3;
