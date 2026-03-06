-- Fix Faculty Constraint to Allow Duplicates
-- Run this in phpMyAdmin SQL tab for database: e_classroom_db

-- Drop the unique constraint on ec_number and faculty combination
ALTER TABLE `users` DROP INDEX `ec_faculty_unique`;

-- Add unique constraint only on ec_number (not faculty)
ALTER TABLE `users` ADD UNIQUE KEY `users_ec_number_unique` (`ec_number`);

-- Update existing demo users to have same faculty for testing
UPDATE `users` SET `faculty` = 'Science' WHERE `ec_number` IN ('LEC001', 'LEC002');

-- Add more demo users with same faculty
INSERT INTO `users` (`student_id`, `id_number`, `ec_number`, `faculty`, `name`, `email`, `password`, `role`, `department`, `is_registered`, `created_at`, `updated_at`) VALUES
(NULL, '63-567890E67', 'LEC003', 'Arts', 'Mr. John Sibanda', 'john.sibanda@college.edu', '$2y$12$92IXUNpkjO0rOQ5byMi.Ye4oKoEa3Ro9llC/.og/at2.uheWG/igi', 'lecturer', 'English', 1, NOW(), NOW()),
(NULL, '63-678901F68', 'HOD002', 'Arts', 'Dr. Mary Chikwanha', 'mary.chikwanha@college.edu', '$2y$12$92IXUNpkjO0rOQ5byMi.Ye4oKoEa3Ro9llC/.og/at2.uheWG/igi', 'hod', 'Arts Education', 1, NOW(), NOW())
ON DUPLICATE KEY UPDATE `faculty` = VALUES(`faculty`);

SELECT 'Faculty constraint fixed! Multiple staff can now have the same faculty.' AS Status;
SELECT 'HOD001 (Science) can now see LEC001 and LEC002 (both Science faculty)' AS Info;
